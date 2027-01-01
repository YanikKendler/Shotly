'use client'

//AI refactored - interactive template editing extracted from the old client page; the template query now arrives as a server-fetched prop and the loading/error branches moved to the Suspense boundary and server content
import {useRouter} from "next/navigation"
import {ApolloQueryResult} from "@/utility/ApolloTypes"
import {useApolloClient} from "@/utility/ApolloClient"
import React, {useContext, useEffect, useState} from "react"
import {
    Query,
    SceneAttributeTemplateBase,
    ShotAttributeTemplateBase,
} from "../../../../../../lib/graphql/generated"
import gql from "graphql-tag"
import {wuGeneral} from "@yanikkendler/web-utils"
import { Info, Pencil, Trash } from "lucide-react"
import TextField from "@/components/basic/textField/textField"
import {
    closestCenter,
    DndContext,
    KeyboardSensor,
    PointerSensor,
    TouchSensor,
    useSensor,
    useSensors
} from "@dnd-kit/core"
import {arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy} from "@dnd-kit/sortable"
import ShotAttributeTemplate from "@/components/app/template/shotAttributeTemplate/shotAttributeTemplate"
import {AnyShotAttributeTemplate} from "@/utility/Types"
import Utils from "@/utility/Utils"
import Config from "@/Config"
import Link from "next/link"
import SceneAttributeTemplate from "@/components/app/template/sceneAttributeTemplate/sceneAttributeTemplate"
import {useConfirmDialog} from "@/components/app/dialogs/confirmDialog/confirmDialog"
import SimplePopover from "@/components/basic/popover/simplePopover"
import {errorNotification, successNotification} from "@/service/NotificationService"
import Analytics from "@/service/Analytics"
import CreateShotAttributeTemplatePopup
    from "@/components/app/template/createShotAttributeTemplatePopup/createShotAttributeTemplatePopup"
import CreateSceneAttributeTemplatePopup
    from "@/components/app/template/createSceneAttributeTemplatePopup/createSceneAttributeTemplatePopup"
import useIntro from "@/service/useIntro"
import {AppContext} from "@/context/AppContext"

interface TemplateEditorProps {
    id: string
    initialTemplate: Query["template"]
}

export default function TemplateEditor({id, initialTemplate}: TemplateEditorProps) {
    const client = useApolloClient()
    const router = useRouter()
    const { confirm, ConfirmDialog } = useConfirmDialog()
    const appContext = useContext(AppContext)

    const [query, setQuery] = useState<ApolloQueryResult<Query>>({
        ...Utils.defaultQueryResult,
        data: { template: initialTemplate },
        loading: false
    })

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        }),
        useSensor(TouchSensor)
    )

    const intro = useIntro({
        steps: [
            { popover: {
                title: 'Templates',
                description: 'Templates store any number of attributes for scenes and shotlists. A template can be selected when creating a new shotlist.'
            } },
            {
                element: '.attributeTemplates',
                popover: {
                    title: 'Shot Attributes',
                    description: `Every shotlist that is created based on this template will automatically have all the attributes that are defined here.`,
                    side: "left",
                    align: 'center'
                }
            },
            {
                element: '.infoTrigger',
                popover: {
                    title: 'More info',
                    description: 'You can always click here to read up on templates.',
                    side: "bottom",
                    align: 'center'
                }
            },
            {
                element: 'button.add',
                popover: {
                    description: 'Click here to add a new shot attribute to this template.',
                    side: "bottom",
                    align: 'center'
                }
            },
        ],
        telemetryLocation: "Template"
    })

    useEffect(() => {
        if(localStorage.getItem(Config.localStorageKey.templateTourCompleted) != "true") {
            localStorage.setItem(Config.localStorageKey.templateTourCompleted,"true")
            intro.show()
        }
    }, []);

    const updateTemplateName = async (name: string) => {
        const { data, errors } = await client.mutate({
            mutation: gql`
                mutation updateTemplate($templateId: String!, $name: String!) {
                    updateTemplate(editDTO: {
                        id: $templateId
                        name: $name
                    }){
                        id
                        name
                    }
                }
            `,
            variables: { templateId: id, name: name },
        });

        if (errors) {
            errorNotification({
                title: "Failed to update template name",
                tryAgainLater: true
            })
            console.error(errors);
            return;
        }
    }

    const handleTemplateNameChange = (name: string) => {
        setQuery(current => ({
            ...current,
            data: {
                ...current.data,
                template: {
                    ...current.data.template,
                    name: name
                }
            }
        }))

        debounceUpdateTemplateName(name)
    }

    const debounceUpdateTemplateName = wuGeneral.debounce(updateTemplateName)

    const deleteTemplate = async () => {
        let decision = await confirm({
            title: 'Are you sure?',
            message: `Do you want to delete the template "${query.data.template?.name || "Unknown"}". No Shotlists will be affected by this action. This action cannot be undone.`,
            buttons: {
                confirm: {
                    text: 'Delete template',
                    className: 'bad'
                }
            }
        })

        if(!decision) return

        const { data, errors } = await client.mutate({
            mutation: gql`
                mutation deleteTemplate($templateId: String!) {
                    deleteTemplate(id: $templateId){
                        id
                    }
                }
            `,
            variables: { templateId: id },
        });

        if (errors) {
            errorNotification({
                title: "Failed to delete template",
                tryAgainLater: true
            })
            console.error(errors);
            return;
        }

        successNotification({
            title: "Successfully deleted template",
            message: "Returning to the dashboard"
        })

        router.push("/dashboard");
    }

    function handleShotDefinitionDragEnd(event: any) {
        appContext.setElementIsBeingDragged(false)

        const {active, over} = event;

        if (active.id !== over.id && query.data.template && query.data.template.shotAttributes) {
            const oldIndex = query.data.template.shotAttributes.findIndex((definition) => definition!.id === active.id);
            const newIndex = query.data.template.shotAttributes.findIndex((definition) => definition!.id === over.id);

            client.mutate({
                mutation: gql`
                    mutation updateShotAttributeTemplatePosition($id: BigInteger!, $position: Int!) {
                        updateShotAttributeTemplate(editDTO:{
                            id: $id,
                            position: $position
                        }){
                            id
                            position
                        }
                    }
                `,
                variables: {id: active.id, position: newIndex},
            }).then((result) => {
                if(result.errors){
                    errorNotification({
                        title: "Failed to move shot attribute definition",
                        tryAgainLater: true
                    })
                    console.error(result.errors)
                }
            })

            setQuery(current => ({
                ...current,
                data: {
                    ...current.data,
                    template:{
                        ...current.data.template,
                        shotAttributes: arrayMove(current.data.template?.shotAttributes || [], oldIndex, newIndex)
                    }
                }
            }))
        }
    }

    function onRemoveShotAttributeTemplate(id: number) {
        if(!query.data.template || !query.data.template.shotAttributes || query.data.template.shotAttributes.length == 0) return

        setQuery(current => {
            let newShotAttributes: AnyShotAttributeTemplate[] = []
            if(current.data.template?.shotAttributes){
                newShotAttributes = (current.data.template.shotAttributes as AnyShotAttributeTemplate[])
                    .filter((shotTemplate) => shotTemplate.id != id)
            }

            return {
                ...current,
                data: {
                    ...current.data,
                    template:{
                        ...current.data.template,
                        shotAttributes: newShotAttributes
                    }
                }
            }
        })
    }

    function handleSceneAttributeDragEnd(event: any) {
        appContext.setElementIsBeingDragged(false)

        const {active, over} = event;

        if (active.id !== over.id && query.data.template && query.data.template.sceneAttributes) {
            const oldIndex = query.data.template.sceneAttributes.findIndex((definition) => definition!.id === active.id);
            const newIndex = query.data.template.sceneAttributes.findIndex((definition) => definition!.id === over.id);

            client.mutate({
                mutation: gql`
                    mutation updateSceneAttributeTemplatePosition($id: BigInteger!, $position: Int!) {
                        updateSceneAttributeTemplate(editDTO:{
                            id: $id,
                            position: $position
                        }){
                            id
                            position
                        }
                    }
                `,
                variables: {id: active.id, position: newIndex},
            }).then((result) => {
                if(result.errors){
                    errorNotification({
                        title: "Failed to move scene attribute definition",
                        tryAgainLater: true
                    })
                    console.error(result.errors)
                }
            })

            setQuery(current => ({
                ...current,
                data: {
                    ...current.data,
                    template:{
                        ...current.data.template,
                        sceneAttributes: arrayMove(current.data.template?.sceneAttributes || [], oldIndex, newIndex)
                    }
                }
            }))
        }
    }

    function onRemoveSceneAttributeTemplate(id: number) {
        if(!query.data.template || !query.data.template.sceneAttributes || query.data.template.sceneAttributes.length == 0) return

        setQuery(current => {
            let newSceneTemplates: AnyShotAttributeTemplate[] = []
            if(current.data.template?.sceneAttributes){
                newSceneTemplates = (current.data.template.sceneAttributes as AnyShotAttributeTemplate[])
                    .filter((sceneTemplate) => sceneTemplate.id != id)
            }

            return {
                ...current,
                data: {
                    ...current.data,
                    template:{
                        ...current.data.template,
                        sceneAttributes: newSceneTemplates
                    }
                }
            }
        })
    }

    return (
        <>
            <div className="top">
                <h2>
                    <TextField
                        value={query.data.template?.name || ""}
                        placeholder={"template name"}
                        valueChange={handleTemplateNameChange}
                        inputClass={"templateName"}
                        maxLength={80}
                        maxWidth={"90ch"}
                        showLengthError={false}
                    />
                    <div className="spacerContainer">
                        <p className="spacer">{query.data.template?.name}</p>
                        <Pencil
                            size={16}
                            style={{display: query.data.template?.name == "" ? "none" : "block"}}
                        />
                    </div>
                </h2>

                <SimplePopover
                    content={
                        <p>
                            <span className="dark">Templates can be selected when creating a shotlist so that you don't have to create the same attributes over and over again.</span>
                            <br/>
                            <br/>
                            None of the changes made to this templated will be reflected in existing shotlists.
                            Every shotlist manages its own attributes, only those that are created based on this
                            template <i>after</i> it has been edited will use the updated attributes.
                            <br/>
                            <br/>
                            <Link href={"https://docs.shotly.at/templates"} target={"_blank"} className={"inline noPadding"}>Template Documentation</Link>
                        </p>
                    }
                    className={"noClickFx default infoTrigger"}
                    contentClassName={"popoverContent templateInfo"}
                    onOpen={() => Analytics.signal("Template.InfoPopover") }
                >
                    <span>More on templates</span>
                    <Info size={18}/>
                </SimplePopover>

                <button className="delete bad" onClick={deleteTemplate}>
                    <span>Delete template</span>
                    <Trash size={18}/>
                </button>
            </div>

            <h3>Scene attributes</h3>

            <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragStart={() => appContext.setElementIsBeingDragged(true)}
                onDragEnd={handleSceneAttributeDragEnd}
            >
                <SortableContext
                    items={query.data.template?.sceneAttributes?.map(def => def!.id as number) || []}
                    strategy={verticalListSortingStrategy}
                >
                    {
                        query.data.template && query.data.template.sceneAttributes && query.data.template.sceneAttributes.length > 0 &&
                        (<div className="attributeTemplates">
                            {(query.data.template.sceneAttributes as SceneAttributeTemplateBase[]).map(attr =>
                                <SceneAttributeTemplate
                                    attributeTemplate={attr}
                                    onDelete={onRemoveSceneAttributeTemplate}
                                    key={attr.id as number}
                                />
                            )}
                        </div>)
                    }
                </SortableContext>
            </DndContext>

            <CreateSceneAttributeTemplatePopup
                setQuery={setQuery}
                templateId={id}
                isLoading={query.loading}
            />

            <br/>

            <h3>Shot attributes</h3>

            <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragStart={() => appContext.setElementIsBeingDragged(true)}
                onDragEnd={handleShotDefinitionDragEnd}
            >
                <SortableContext
                    items={query.data.template?.shotAttributes?.map(def => def!.id as number) || []}
                    strategy={verticalListSortingStrategy}
                >
                    {
                        query.data.template && query.data.template.shotAttributes && query.data.template.shotAttributes.length > 0 &&
                        (<div className="attributeTemplates">
                            {(query.data.template.shotAttributes as ShotAttributeTemplateBase[]).map(attr =>
                                <ShotAttributeTemplate attributeTemplate={attr} onDelete={onRemoveShotAttributeTemplate}
                                                       key={attr.id as number}/>
                            )}
                        </div>)
                    }
                </SortableContext>
            </DndContext>

            <CreateShotAttributeTemplatePopup
                setQuery={setQuery}
                templateId={id}
                isLoading={query.loading}
            />

            {ConfirmDialog}
        </>
    )
}
