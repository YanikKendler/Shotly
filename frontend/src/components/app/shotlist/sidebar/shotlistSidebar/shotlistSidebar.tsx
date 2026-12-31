import NavigationItem from "@/components/app/navigation/navigationItem";
import {Columns3Cog, Download, List, NotepadText, Settings, Users} from "lucide-react";
import SceneList, {SceneListRef} from "../sceneList/sceneList";
import Skeleton from "react-loading-skeleton"
import {ApolloQueryResult} from "@/utility/ApolloTypes"
import {useApolloClient} from "@/utility/ApolloClient"
import {Query, UserMinimalDto} from "../../../../../../lib/graphql/generated"
import {
    ShotlistOptionsDialogMainPage,
    ShotlistOptionsDialogPages
} from "@/components/app/dialogs/shotlistOptionsDialog/shotlistOptionsDialoge"
import React, {
    Dispatch, forwardRef, RefObject, SetStateAction, useContext, useEffect,
    useImperativeHandle, useRef, useState
} from "react"
import {ShotlistContext} from "@/context/ShotlistContext"
import gql from "graphql-tag"
import {wuGeneral} from "@yanikkendler/web-utils"
import {SelectedScene} from "@/app/(application)/shotlist/[id]/page"
import "./shotlistSidebar.scss"
import SimplePopover from "@/components/basic/popover/simplePopover"
import Sidebar from "@/components/app/sidebar/sidebar"
import ViewPortSwitcher from "@/components/utility/viewportSwitcher/viewPortSwitcher"
import {useScreenWidth} from "@/utility/useScreenWidth"

export interface ShotlistSidebarRef {
    openSceneList: () => void,
    closeSceneList: () => void
}

export interface ShotlistSidebarProps {
    query: ApolloQueryResult<Query>
    setQuery: Dispatch<SetStateAction<ApolloQueryResult<Query>>>
    openShotlistOptionsDialog: (pages?: ShotlistOptionsDialogPages) => void
    isViewOrCommentOnly: boolean
    reloadInProgress: boolean
    sceneCount: number
    setSceneCount: Dispatch<SetStateAction<number>>
    selectedScene: SelectedScene
    setSelectedScene: Dispatch<SetStateAction<SelectedScene>>
    presentCollaborators: UserMinimalDto[]
    sceneListRef: RefObject<SceneListRef | null>
}

const ShotlistSidebar = forwardRef<ShotlistSidebarRef, ShotlistSidebarProps>(({
    query,
    setQuery,
    openShotlistOptionsDialog,
    isViewOrCommentOnly,
    reloadInProgress,
    sceneCount,
    setSceneCount,
    selectedScene,
    setSelectedScene,
    presentCollaborators,
    sceneListRef
}, ref) =>{
    const shotlistContext = useContext(ShotlistContext)
    const client = useApolloClient()

    const screenWidth = useScreenWidth()

    const nameInputRef = useRef<HTMLInputElement>(null)

    const [contentVisible, setContentVisible] = useState(false)

    useEffect(() => {
        if(nameInputRef.current && query.data.shotlist?.name)
            nameInputRef.current.value = query.data.shotlist.name
    }, [query.data.shotlist?.name])

    useImperativeHandle(ref, () => ({
        openSceneList: () => setContentVisible(true),
        closeSceneList: () => setContentVisible(false),
    }))

    const updateShotlistName = async (name: string) => {
        shotlistContext.setSaveState("updateShotlistName", "saving")

        const { data, errors } = await client.mutate({
            mutation: gql`
                mutation updateShotlist($shotlistId: String!, $name: String!) {
                    updateShotlist(editDTO: {
                        id: $shotlistId
                        name: $name
                    }){
                        id
                        name
                    }
                }
            `,
            variables: { shotlistId: query.data.shotlist?.id, name: name },
        });

        if (errors) {
            shotlistContext.handleError({
                locationKey: "updateShotlistName",
                message: "Failed to update shotlist name",
                cause: errors
            })
            shotlistContext.setSaveState("updateShotlistName", "error")
            return
        }

        setQuery(current => ({
            ...current,
            data: {
                ...current.data,
                shotlist: {
                    ...current.data.shotlist,
                    name: data.updateShotlist.name
                }
            }
        }))

        shotlistContext.setSaveState("updateShotlistName", "saved")
    }

    const debounceUpdateShotlistName = wuGeneral.debounce(updateShotlistName)

    const collaboratorsArePresent = presentCollaborators && presentCollaborators.length > 0

    return (
        <Sidebar
            className="shotlistSidebar"
            contentVisible={contentVisible}
            setContentVisible={setContentVisible}
            canShowCloseArea
            additionalPageItems={<NavigationItem
                Icon={NotepadText}
                description={"Shotlist"}
                selected={true}
            />}
            additionalToolItems={
                <ViewPortSwitcher
                    breakpoint={600}
                    over={
                        <>
                            <NavigationItem
                                Icon={Settings}
                                action={() => openShotlistOptionsDialog({main: ShotlistOptionsDialogMainPage.general})}
                                description={<>Shotlist Settings <span className="key">Alt</span> <span className="gray">+</span> <span className="key">O</span></>}
                            />
                            <NavigationItem
                                Icon={Columns3Cog}
                                action={() => openShotlistOptionsDialog({main: ShotlistOptionsDialogMainPage.attributes})}
                                description={<>Attributes <span className="key">Alt</span> <span className="gray">+</span> <span className="key">O</span></>}
                            />
                            <NavigationItem
                                Icon={Users}
                                action={() => openShotlistOptionsDialog({main: ShotlistOptionsDialogMainPage.collaborators})}
                                description={<>Collaborators <span className="key">Alt</span> <span className="gray">+</span> <span className="key">O</span></>}
                            />
                            <NavigationItem
                                Icon={Download}
                                action={() => openShotlistOptionsDialog({main: ShotlistOptionsDialogMainPage.export})}
                                description={<>Export <span className="key">Alt</span> <span className="gray">+</span> <span className="key">O</span></>}
                            />
                        </>
                    }
                    under={
                        <>
                            <NavigationItem
                                Icon={Settings}
                                action={() => openShotlistOptionsDialog()}
                                description={<>Shotlist Settings <span className="key">Alt</span> <span className="gray">+</span> <span className="key">O</span></>}
                            />
                            <NavigationItem
                                Icon={List}
                                action={() => setContentVisible(current => !current)}
                                description={<>Scenes</>}
                                selected={contentVisible}
                            />
                        </>
                    }
                />
            }
            heading={
                <ViewPortSwitcher
                    breakpoint={600}
                    under={
                        <h2>Scenes</h2>
                    }
                    over={
                        <input
                            type="text"
                            defaultValue={query.data.shotlist?.name || ""}
                            placeholder={"shotlist name"}
                            className={"name"}
                            onInput={e => debounceUpdateShotlistName(e.currentTarget.value)}
                            role={"heading"}
                            disabled={isViewOrCommentOnly}
                            ref={nameInputRef}
                        />
                    }
                />
            }
            list={
                <SceneList
                    query={query}
                    setQuery={setQuery}
                    sceneCount={sceneCount}
                    setSceneCount={setSceneCount}
                    selectedScene={selectedScene}
                    setSelectedScene={setSelectedScene}

                    isReadOnly={isViewOrCommentOnly}
                    reloadInProgress={reloadInProgress}

                    ref={sceneListRef}
                />
            }
            bottom={
                !collaboratorsArePresent || screenWidth < 600 ? undefined :
                <SimplePopover
                    content={
                        Array.from(presentCollaborators).map(user => (
                            <p key={user.id}>{user.name}</p>
                        ))
                    }
                    contentClassName={"presentCollaborators"}
                    className={"presentCollaborators"}
                >
                    {/*TODO add animations to new collaborators appearing and disappearing*/}
                    <>
                        {presentCollaborators.map(user => (
                            <div key={user.id} className={"collaborator"}>
                                <span>
                                    {user.name ? user.name.at(0)?.toUpperCase() : "?"}
                                </span>
                            </div>
                        ))}
                    </>
                </SimplePopover>
            }
            isLoading={query.loading}
        />
    )
})

export default ShotlistSidebar