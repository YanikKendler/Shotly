import React, {
    forwardRef,
    RefObject,
    useCallback,
    useContext,
    useDeferredValue,
    useEffect,
    useImperativeHandle,
    useRef,
    useState
} from "react"
import gql from "graphql-tag"
import {ShotlistContext} from "@/context/ShotlistContext";
import {ApolloQueryResult} from "@/utility/ApolloTypes"
import {useApolloClient} from "@/utility/ApolloClient"
import ErrorDisplay from "@/components/app/feedback/errorDisplay/errorDisplay"
import "./sheetManager.scss"
import {
    CollaborationType,
    CommentDto,
    Query,
    ShotAttributeDefinitionBase,
    ShotDto,
    ShotMultiSelectAttributeDto,
    ShotSingleSelectAttributeDto,
    ShotTextAttributeDto
} from "../../../../../../lib/graphql/generated"
import {AnyShotAttribute, ShotAttributeValueCollection, ShotlyErrorCode} from "@/utility/Types"
import Utils from "@/utility/Utils"
import {wuText} from "@yanikkendler/web-utils"
import Skeleton from "react-loading-skeleton"
import Sortable from 'sortablejs';
import {CellRef, ValueCell} from "@/components/app/shotlist/table/cell/valueCell"
import {Row, RowRef} from "../row/row";
import {SelectedScene} from "@/app/(application)/shotlist/[id]/page"
import {
    ShotlistOptionsDialogMainPage,
    ShotlistOptionsDialogSubPage
} from "@/components/app/dialogs/shotlistOptionsDialog/shotlistOptionsDialoge"
import CreatorCell from "@/components/app/shotlist/table/cell/creatorCell"
import LoaderCell from "@/components/app/shotlist/table/cell/loaderCell"
import ScrollArea from "@/components/basic/scrollArea/scrollArea"
import {AppContext} from "@/context/AppContext"

export interface SheetManagerRef {
    getCellRef: (row: number, column: number) => CellRef | null
    findCellRef: (id: number) => CellRef | null
    getRowRef: (row: number) => RowRef | null
    findRowRef: (shotId: string) => RowRef | null
    onMoveShot: (shotId: string, to: number) => void
    onCreateShot: (newShot: ShotDto) => void
    onDeleteShot: (shotId: string) => void
    moveFocusedCell: (e:KeyboardEvent, row:number, column: number) => void
    handleCreateShotKeybind: RefObject<() => void>
    updateShotCacheShotAttributeValue: (value: ShotAttributeValueCollection, attributeId: number, shotId: string, sceneId?: string) => void
    shotCache: RefObject<ShotCache>
    updateShotCache: (shots: ShotDto[], sceneId?: string | null) => void
    showLoader: () => void
    addCommentToCache: (comment: CommentDto) => void
    updateCommentInCache: (comment: CommentDto) => void
}

export interface SheetManagerProps {
    selectedScene: SelectedScene
    queryIsLoading: boolean
    shotAttributeDefinitions: ShotAttributeDefinitionBase[] | null
    isReadOnly: boolean
    shotlistHeaderRef: RefObject<HTMLDivElement | null>
    setAdditionalPadding: (needsPadding: boolean) => void
}

export interface ShotCacheEntry {
    shots: ShotDto[]
    timestamp: number
}

export type ShotCache = Map<string, ShotCacheEntry>

/**
 * Query's shots based on the selected scene and displays them in a spreadsheet, handles all spreadsheet actions
 * @constructor
 */
const SheetManager = forwardRef<SheetManagerRef, SheetManagerProps>(({
    selectedScene,
    queryIsLoading,
    shotAttributeDefinitions,
    isReadOnly,
    shotlistHeaderRef,
    setAdditionalPadding
}, ref) => {
    const shotlistContext = useContext(ShotlistContext)
    const client = useApolloClient()
    const appContext = useContext(AppContext)

    //all updates from this value can run in the background to not cause lag or freeze and impact UX
    const deferredSelectedScene = useDeferredValue(selectedScene)

    const scrollAreaRef = useRef<HTMLDivElement | null>(null)
    const isSyncingScroll = useRef(false) //to not detect updating the scroll as a scroll
    const cellRefs = useRef(new Map<number, Map<number, CellRef | null>>) //Map[row = shot][column = attribute]
    const rowRefs = useRef<Map<number, RowRef | null>>(new Map())

    const sortableRef = useRef<Sortable|null>(null)

    const [query, setQuery] = useState<ApolloQueryResult<Query>>(Utils.defaultQueryResult)
    const shotIsBeingCreated = useRef<boolean>(false)
    const creationLoaderRef = useRef<HTMLDivElement>(null)
    const attributePositionToSelect = useRef<number>(-1) //position of attribute to select on next re-render

    const handleCreateShotKeybind = useRef(() => {})

    const shotCache = useRef<ShotCache>(new Map())

    const forceAdditionalPadding = useRef(false)

    const [commentPresentInScene, setCommentPresentInScene] = useState(false)

    useImperativeHandle(ref, () => ({
        getCellRef: getCellRef,
        findCellRef: findCellRef,
        getRowRef: (row: number) => rowRefs.current.get(row) || null,
        findRowRef: (shotId: string) => {
            return [...rowRefs.current.values()].find(r => r?.id == shotId) || null
        },
        onMoveShot: onMoveShot,
        onCreateShot: onCreateShot,
        onDeleteShot: onDeleteShot,
        moveFocusedCell: moveFocusedCell,
        handleCreateShotKeybind: handleCreateShotKeybind,
        updateShotCacheShotAttributeValue: updateShotCacheShotAttributeValue,
        shotCache: shotCache,
        updateShotCache: updateShotCache,
        showLoader: showLoader,
        addCommentToCache: addCommentToCache,
        updateCommentInCache: updateCommentInCache
    }))

    useEffect(() => {
        handleCreateShotKeybind.current = () => {
            let column = 0

            if(shotlistContext.focusedCell.current && shotlistContext.focusedCell.current.column != -1)
                column = shotlistContext.focusedCell.current.column

            createShot(column)
        }
    })

    useEffect(() => {
        //if the scene id exists
        if(!deferredSelectedScene.id) return

        //actually differs from the currently loaded
        if(deferredSelectedScene.id == query.data.shots?.at(0)?.sceneId) return

        isSyncingScroll.current = false
        shotIsBeingCreated.current = false
        attributePositionToSelect.current = -1

        cellRefs.current.clear()
        rowRefs.current.clear()

        setCommentPresentInScene(false)

        showLoader()

        setTimeout(() => {
            if(deferredSelectedScene.id && shotCache.current.has(deferredSelectedScene.id)) {
                const cacheEntry = shotCache.current.get(deferredSelectedScene.id)

                if(cacheEntry)
                    setShots(cacheEntry.shots)
            }
            else {
                loadShots()
            }
        })
    }, [deferredSelectedScene]) //runs in the background to not block other actions like scene selection

    useEffect(() => {
        if(!query.data.shots || query.data.shots.length == 0) return

        // select a attribute (in a newly created shot)
        // specified by attributePositionToSelect.current after the shots are re rendered
        if(attributePositionToSelect.current >= 0){
            const cellRef = getCellRef(cellRefs.current.size-1, attributePositionToSelect.current)
            cellRef?.setFocus()
            cellRef?.openMenu()

            attributePositionToSelect.current = -1
        }

        //set default comment viewTime for all shots so that not all comments are marked as new
        query.data.shots.forEach(shot => {
            if(shot?.id && shotlistContext.commentThreadViewTime[shot.id] == undefined){
                shotlistContext.viewedCommentThread(shot.id)
            }
        })
    }, [query.data.shots])


    useEffect(() => {
        forceAdditionalPadding.current = false
        checkIfCommentIsPresent()
    }, [query.data.shots, shotlistContext.currentCollaborationType]);

    const loadShots = async () => {
        const result = await client.query({
            query : gql`
                query shots($sceneId: String!){
                    shots(sceneId: $sceneId){
                        id
                        position
                        attributes{
                            id
                            definition{
                                id, 
                                name, 
                                position
                            }

                            ... on ShotSingleSelectAttributeDTO{
                                singleSelectValue{id,name}
                            }

                            ... on ShotMultiSelectAttributeDTO{
                                multiSelectValue{id,name}
                            }
                            ... on ShotTextAttributeDTO{
                                textValue
                            }
                        }
                        activeComments {
                            id,
                            owner {
                                id,
                                name
                            },
                            text,
                            edited,
                            shotId,
                            createdAt
                        }
                        sceneId
                    }
                }
            `,
            fetchPolicy: "no-cache",
            variables: { sceneId: deferredSelectedScene.id }
        })

        if(result.errors){
            shotlistContext.handleError({
                locationKey: "loadShots",
                message: "Failed to load shots",
                cause: result.errors
            })
            setQuery(current => ({
                ...current,
                errors: result.errors,
                error: result.error
            }))
        }

        setShots(result.data.shots)
    }

    /**
     * optionally add padding on the right to make space for comment floater button
     * @param override for temporary opening while adding a new comment
     */
    const checkIfCommentIsPresent = (override: boolean = false) => {
        const shots = shotCache.current.get(selectedScene.id || "")?.shots

        if(!shots) return

        const anyShotHasComments = shots.some(shot => (shot?.activeComments?.length ?? -1) > 0)

        if(override){
            setAdditionalPadding(true)
        }
        else if(anyShotHasComments || shotlistContext.currentCollaborationType == CollaborationType.Comment){
            setAdditionalPadding(true)
            setCommentPresentInScene(true)
        }
        else {
            setAdditionalPadding(false)
            setCommentPresentInScene(false)
        }
    }

    const showLoader = () => {
        setQuery(current => ({
            ...current,
            loading: true,
            data: {
                shots: null,
            }
        }))
    }

    const setShots = (shots: ShotDto[]) => {
        shotlistContext.setShotCount(shots.length || 0)

        updateShotCache(shots)

        setQuery(current => ({
            ...current,
            loading: false,
            data: {
                ...current.data,
                shots: shots
            }
        }))
    }

    const updateShotCache = (shots: ShotDto[], sceneId: string | null = deferredSelectedScene.id) => {
        if(!sceneId) {
            console.warn("Could not set shot cache because scene id is null")
            return
        }

        shotCache.current.set(sceneId, {
            shots: shots,
            timestamp: Date.now()
        })
    }

    const setCreationLoaderVisibility = (visible:boolean) => {
        if(!creationLoaderRef.current) return

        shotIsBeingCreated.current = visible

        creationLoaderRef.current.style.display = visible ? "flex" : "none"
    }

    const refocusCell = () =>{
        getCellRef(shotlistContext.focusedCell.current.row, shotlistContext.focusedCell.current.column)?.setFocus()
    }

    const moveFocusedCell = useCallback((e:KeyboardEvent, row:number = 0, column: number = 0) => {
        if(!shotlistContext.focusedCell.current || shotlistContext.focusedCell.current.row < 0 && shotlistContext.focusedCell.current.column < 0) return

        e.stopPropagation()
        e.preventDefault()

        const newRow = wuText.clamp(
            0,
            shotlistContext.focusedCell.current.row + row,
            cellRefs.current.size - 1
        )

        const newColumn = wuText.clamp(
            0,
            shotlistContext.focusedCell.current.column + column,
            (cellRefs.current.get(newRow)?.size || 1) - 1
        )

        shotlistContext.setFocusedCell(newRow, newColumn)

        getCellRef(newRow, newColumn)?.setFocus()
    }, [shotlistContext.focusedCell])

    const setCellRef = useCallback((row: number, column: number, value: CellRef | null) => {
        if (!cellRefs.current.has(row)) {
            cellRefs.current.set(row, new Map())
        }
        cellRefs.current.get(row)!.set(column, value)
    },[cellRefs.current])

    const getCellRef = (row: number, column: number) => {
        return cellRefs.current.get(row)?.get(column) || null
    }

    const findCellRef = (id: number) => {
        for (let [row, columns] of cellRefs.current) {
            for (let [column, cellRef] of columns) {
                if (cellRef && cellRef.id === id) {
                    return cellRef
                }
            }
        }

        return null
    }

    const createShot = async (attributePosition: number) => {
        if(shotIsBeingCreated.current == true) {
            return
        }

        shotlistContext.setSaveState("createShot", "saving")

        setCreationLoaderVisibility(true)
        attributePositionToSelect.current = attributePosition

        const { data, errors } = await client.mutate({
            mutation: gql`
                mutation createShot($sceneId: String!) {
                    createShot(sceneId: $sceneId){
                        id
                        position
                        attributes{
                            id
                            definition{
                                id, 
                                name, 
                                position,
                            }

                            ... on ShotSingleSelectAttributeDTO{
                                singleSelectValue{id,name}
                            }

                            ... on ShotMultiSelectAttributeDTO{
                                multiSelectValue{id,name}
                            }
                            ... on ShotTextAttributeDTO{
                                textValue
                            }
                        }
                    }
                }
            `,
            variables: { sceneId: deferredSelectedScene.id },
        })

        if (errors) {
            shotlistContext.handleError({
                locationKey: "createShot",
                message: "Failed to create shot",
                cause: errors
            })
            shotlistContext.setSaveState("createShot", "error")
            return
        }

        onCreateShot(data.createShot)

        setCreationLoaderVisibility(false)

        shotlistContext.setSaveState("createShot", "saved")
    }

    const onCreateShot = useCallback((newShot: ShotDto) => {
        const currentShots = query.data.shots as ShotDto[] || []
        const newShots = [...currentShots, newShot]

        setShots(newShots)
    }, [shotlistContext])

    const onDeleteShot = useCallback((shotId: string) => {
        const currentShots = query.data.shots as ShotDto[] || []
        const newShots = currentShots.filter((shot) => shot.id != shotId)

        setShots(newShots)
    }, [shotlistContext])

    const moveShot = useCallback((shotId: string, to: number) => {
        shotlistContext.setSaveState("moveShot", "saving")

        client.mutate({
            mutation : gql`
            mutation updateShot($id: String!, $position: Int!) {
                updateShot(editDTO:{
                    id: $id,
                    position: $position
                }){
                    id
                    position
                }
            }
        `,
            variables: {id: shotId, position: to},
        }).then(({errors}) => {
            if(errors) {
                shotlistContext.handleError({
                    locationKey: "moveShot",
                    message: "Failed to move shot.",
                    cause: errors
                })
                shotlistContext.setSaveState("moveShot", "error")
                return
            }
            shotlistContext.setSaveState("moveShot", "saved")
        })

        onMoveShot(shotId, to)
    }, [query])

    const onMoveShot = useCallback((shotId: string, to: number) => {
        const from = query.data.shots?.findIndex((shot) => shot?.id == shotId)

        if(from == undefined || from < 0) return

        const currentShots = query.data.shots as ShotDto[] || []
        const newShots= Utils.reorderArray(currentShots, from, to)

        setShots(newShots)
    }, [query.data.shots])

    const handleScroll = () => {
        const table = scrollAreaRef.current
        const header = shotlistHeaderRef.current

        if (!table || !header) return

        if (isSyncingScroll.current) return
        isSyncingScroll.current = true

        requestAnimationFrame(() => {
            header.scrollLeft = table.scrollLeft
            isSyncingScroll.current = false
        })
    }

    const addCommentToCache = (newComment: CommentDto) => {
        const currentShots = shotCache.current.get(newComment.sceneId || "")?.shots

        if(!currentShots) return

        const newShots = currentShots.map(shot => {
            if(shot.id == newComment.shotId){
                return {
                    ...shot,
                    activeComments: [...shot.activeComments || [], newComment]
                }
            }
            return shot
        })

        updateShotCache(newShots, newComment.sceneId)

        checkIfCommentIsPresent()
    }

    const updateCommentInCache = (updatedComment: CommentDto) => {
        const currentShots = shotCache.current.get(updatedComment.sceneId || "")?.shots

        if(!currentShots) return

        const newShots = currentShots.map(shot => {
            if(shot.id == updatedComment.shotId){
                let newComments = shot.activeComments || []

                if(updatedComment.archived == true)
                    newComments = newComments.filter(c => c?.id != updatedComment.id)
                else
                    newComments = newComments.map(c => {
                        if(c?.id == updatedComment?.id) return updatedComment

                        return c
                    })

                return {
                    ...shot,
                    activeComments: newComments
                }
            }
            return shot
        })

        updateShotCache(newShots)
    }

    const updateShotCacheShotAttributeValue = (
        inputValue: ShotAttributeValueCollection,
        attributeId: number,
        shotId: string,
        sceneId: string | null = deferredSelectedScene.id
    ) => {
        if(!sceneId) return

        const currentShots = shotCache.current.get(sceneId)?.shots

        if(!currentShots) return

        const newShots = currentShots.map(s => {
            if(s.id != shotId){
                return s
            }

            const currentAttributes = s.attributes as AnyShotAttribute[] || []
            const newAttributes = currentAttributes.map(a => {
                if(a.id != attributeId)
                    return a

                switch (a.__typename) {
                    case "ShotTextAttributeDTO":
                        const textAttribute = a as ShotTextAttributeDto
                        return {
                            ...textAttribute,
                            textValue: inputValue.textValue
                        }
                    case "ShotSingleSelectAttributeDTO":
                        const singleSelectAttribute = a as ShotSingleSelectAttributeDto
                        if(!inputValue.singleSelectValue){
                            return {
                                ...singleSelectAttribute,
                                singleSelectValue: null
                            }
                        }

                        return {
                            ...singleSelectAttribute,
                            singleSelectValue: {
                                id: inputValue.singleSelectValue.value,
                                name: inputValue.singleSelectValue.label
                            }
                        }
                    case "ShotMultiSelectAttributeDTO":
                        const multiSelectAttribute = a as ShotMultiSelectAttributeDto
                        if(!inputValue.multiSelectValue){
                            return {
                                ...multiSelectAttribute,
                                multiSelectValue: null
                            }
                        }

                        return {
                            ...multiSelectAttribute,
                            multiSelectValue: inputValue.multiSelectValue.map(msv => ({
                                id: msv.value,
                                name: msv.label
                            }))
                        }
                }
                return a
            })
            return {
                ...s,
                attributes: newAttributes
            }
        })
        updateShotCache(newShots, sceneId)
    }

    const shotContainerRef = useCallback((node: HTMLDivElement | null) => {
        if (sortableRef.current) {
            sortableRef.current.destroy()
            sortableRef.current = null
        }

        if (node) {
            sortableRef.current = Sortable.create(node, {
                handle: '.grip',
                animation: 150,
                forceFallback: true,
                fallbackTolerance: 5,
                onStart: (event) => {
                    if (event.oldIndex === undefined) return

                    appContext.setElementIsBeingDragged(true)
                    rowRefs.current.get(event.oldIndex)?.closeContextOptions()
                },
                onEnd: (event) => {
                    appContext.setElementIsBeingDragged(false)

                    //so that the drag ghost is hidden before re-rendering otherwise it hangs in the air for half a second
                    requestAnimationFrame(() => {
                        if(!event.item || event.oldIndex === undefined || event.newIndex === undefined) return

                        moveShot(
                            event.item.dataset.shotId as string,
                            event.newIndex
                        )
                    })
                }
            })
        }
    }, [moveShot, shotlistContext])

    let content = <p>error</p>

    if(query.errors && query.errors.length > 0){
        const errorCode = query.errors[0]?.extensions?.code as ShotlyErrorCode

        if(errorCode == ShotlyErrorCode.NOT_FOUND)
            content = <ErrorDisplay
                title="Scene was not found"
                description="The selected scene was not found, please select one from the Sidebar."
            />
        else
            content = <ErrorDisplay
                title="Scene could not be loaded"
                description="The selected scene could not be loaded, please select one from the Sidebar."
            />
    }
    else if(query.error) {
        content = <ErrorDisplay title={query.error.message}/>
    }
    else if(!queryIsLoading && (!shotAttributeDefinitions || (!isReadOnly && shotAttributeDefinitions.length == 0))) {
        content = (
            <p className={"empty"}>
                {"Create a "}
                <button
                    className="inline noPadding accent noShotAttributes"
                    onClick={() => shotlistContext.openShotlistOptionsDialog({
                        main: ShotlistOptionsDialogMainPage.attributes,
                        sub: ShotlistOptionsDialogSubPage.shot
                    })}
                >
                    shot attribute
                </button>
                {" to get started"}
            </p>
        )
    }
    else if(queryIsLoading || query.loading) {
        content = <Skeleton count={5} height="38px"/>
    }
    else if(deferredSelectedScene.id == null) {
        content = <p className="empty">Please select a scene from the sidebar</p>
    }
    else if(isReadOnly && query.data.shots && query.data.shots.length <= 0) {
        content = (
            <p className={"empty"}>
                No Shots here yet ¯\(o_o)/¯
            </p>
        )
    }
    else {
        content = <>
            <div ref={shotContainerRef}>
                {(query.data.shots as ShotDto[])?.map((shot: ShotDto, row: number) => (
                    <Row
                        key={shot.id}
                        ref={(node) => {
                            rowRefs.current.set(row, node)

                            return () => {
                                rowRefs.current.delete(row)
                            }
                        }}
                        shot={shot}
                        position={row}
                        scenePosition={deferredSelectedScene.position || 0}
                        onDelete={onDeleteShot}
                        moveShot={moveShot}
                        isReadOnly={isReadOnly}
                        setTemporaryPaddingVisible={(visible) => checkIfCommentIsPresent(visible)}
                        addCommentToCache={addCommentToCache}
                        updateCommentInCache={updateCommentInCache}
                        commentPresentInScene={commentPresentInScene}
                    >
                        {(shot.attributes as AnyShotAttribute[]).map((attribute: AnyShotAttribute, column: number) => (
                            <ValueCell
                                key={attribute.id as number}
                                attribute={attribute}
                                row={row}
                                column={column}
                                ref={(node) => {
                                    setCellRef(row, column, node)

                                    return () => {
                                        setCellRef(row, column, null)
                                    }
                                }}
                                isReadOnly={isReadOnly}
                                onValueChange={(value) => updateShotCacheShotAttributeValue(value, attribute.id as number, shot.id || "")}
                            />
                        ))}
                    </Row>
                ))}
            </div>

            <div ref={creationLoaderRef} style={{display: "none"}} className={"sheetRow"}>
                <LoaderCell isNumber/>

                {shotAttributeDefinitions?.map((definition) => {
                    return (
                        <LoaderCell key={definition.id as number}/>
                    )
                })}
            </div>

            {
                !isReadOnly &&
                <div className={"sheetRow"}>
                    <CreatorCell isNumber createShot={() => createShot(-1)}/>

                    {shotAttributeDefinitions?.map((definition, index) => {
                        return (
                            <CreatorCell
                                shotAttributeDefinition={definition}
                                createShot={() => createShot(index)}
                                key={definition.id as number}
                            />
                        )
                    })}
                </div>
            }
        </>
    }

    return (
        <ScrollArea
            className={"sheetManager"}
            onScroll={handleScroll}
            onScrollEnd={handleScroll}
            viewportRef={scrollAreaRef}
        >
            {content}
        </ScrollArea>
    )
})

export default SheetManager