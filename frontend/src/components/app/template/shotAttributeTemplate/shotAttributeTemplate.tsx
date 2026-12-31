import {
    ShotAttributeTemplateBaseDto,
    ShotSelectAttributeOptionTemplate
} from "../../../../../lib/graphql/generated"
import {Grip, GripVertical, Pencil, Plus, Trash} from "lucide-react"
import {useEffect, useState} from "react"
import {
    AnyShotAttributeTemplate,
    ShotSingleOrMultiSelectAttributeTemplate
} from "@/utility/Types"
import {useSortable} from "@dnd-kit/sortable"
import {CSS} from "@dnd-kit/utilities"
import {ShotAttributeTemplateParser} from "@/utility/AttributeParser"
import {useConfirmDialog} from "@/components/app/dialogs/confirmDialog/confirmDialog"
import {useApolloClient} from "@/utility/ApolloClient"
import gql from "graphql-tag"
import {wuGeneral} from "@yanikkendler/web-utils/dist"
import {Popover} from "radix-ui"
import "./shotAttributeTemplate.scss"
import TextField from "@/components/basic/textField/textField"
import {errorNotification, successNotification} from "@/service/NotificationService"

export default function ShotAttributeTemplate({attributeTemplate, onDelete}: { attributeTemplate: ShotAttributeTemplateBaseDto, onDelete: (id: number) => void }) {
    const [attribute, setAttribute] = useState<AnyShotAttributeTemplate>({} as AnyShotAttributeTemplate)

    // @ts-ignore
    const {attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition} = useSortable({id: attributeTemplate.id});

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    };

    const Icon = ShotAttributeTemplateParser.toIcon(attribute);

    const { confirm, ConfirmDialog } = useConfirmDialog();
    const client = useApolloClient()

    useEffect(() => {
        setAttribute(attributeTemplate)
    }, [attributeTemplate])

    async function updateAttributeDefinition(newName: string) {
        const {data, errors} = await client.mutate({
            mutation: gql`
                mutation updateShotAttributeTemplateName($id: BigInteger!, $name: String!) {
                    updateShotAttributeTemplate(editDTO: {
                        id: $id
                        name: $name
                    }){ id }
                }
            `,
            variables: {id: attribute.id, name: newName},
        });
        if (errors) {
            errorNotification({
                title: "Failed to update attribute definition template",
                tryAgainLater: true
            })
            console.error(errors)
            return
        }

        setAttribute(current => ({
            ...current,
            name: newName
        }))
    }

    const debouncedUpdateDefinition = wuGeneral.debounce(updateAttributeDefinition)

    const deleteAttributeTemplate = async () => {
        if(!await confirm({
            message: `The attribute definition "${attribute.name || 'unnamed'}" will be deleted. This will not affect any existing shotlists or their shots.`,
            buttons: {confirm: {className: "bad"}}}
        )) return

        const { errors } = await client.mutate({
            mutation: gql`
                mutation deleteShotAttributeTemplate($definitionId: BigInteger!) {
                    deleteShotAttributeTemplate(id: $definitionId) {
                        id
                    }
                }
            `,
            variables: { definitionId: attribute.id },
        });

        if(errors) {
            errorNotification({
                title: "Failed to delete attribute template.",
                tryAgainLater: true
            })
            console.error(errors)
            return
        }

        successNotification({
            title: "Successfully deleted attribute template.",
        })

        onDelete(attribute.id as number)
    }

    const createSelectOption = async () => {
        const { data, errors } = await client.mutate({
            mutation: gql`
                mutation createShotSelectAttributeOptionTemplate($templateId: BigInteger!) {
                    createShotSelectAttributeOptionTemplate(attributeTemplateId: $templateId) {
                        id
                        name
                    }
                }
            `,
            variables: { templateId: attribute.id },
        })

        if (errors) {
            console.error(errors)
            errorNotification({
                title: "Failed to create select option template",
                tryAgainLater: true
            })
            return;
        }

        setAttribute(current => {
            let currentOptions = (current as ShotSingleOrMultiSelectAttributeTemplate).options as ShotSelectAttributeOptionTemplate[]
            let newOptions: ShotSelectAttributeOptionTemplate[] = []
            if(currentOptions) newOptions = [...currentOptions]
            newOptions.push(data.createShotSelectAttributeOptionTemplate)

            return {
                ...current,
                options: newOptions
            }
        })
    }

    const deleteSelectOption = async (optionId: number) => {
        const { errors } = await client.mutate({
            mutation: gql`
                mutation deleteShotSelectAttributeOptionTemplate($optionId: BigInteger!) {
                    deleteShotSelectAttributeOptionTemplate(id: $optionId) {
                        id
                    }
                }
            `,
            variables: { optionId: optionId },
        });

        if(errors) {
            console.error(errors)
            errorNotification({
                title: "Failed to delete select option template",
                tryAgainLater: true
            })
            return
        }

        setAttribute(current => {
            let newOptions: ShotSelectAttributeOptionTemplate[] =
                (current as ShotSingleOrMultiSelectAttributeTemplate)
                    ?.options
                    ?.filter(option => option?.id != optionId) as ShotSelectAttributeOptionTemplate[]
                || []

            return {
                ...current,
                options: newOptions
            }
        })
    }

    const updateOptionName = async (optionId: number, newName: string) => {
        const {data, errors} = await client.mutate({
            mutation : gql`
                mutation updateShotSelectAttributeOptionTemplate($id: BigInteger!, $name: String!) {
                    updateShotSelectAttributeOptionTemplate(editDTO: {
                        id: $id
                        name: $name
                    }){ id }
                }
            `,
            variables: {id: optionId, name: newName},
        });
        if(errors) {
            errorNotification({
                title: "Failed to update select option template",
                tryAgainLater: true
            })
            console.error(errors)
            return
        }

        setAttribute(current => {
            let currentOptions = (current as ShotSingleOrMultiSelectAttributeTemplate).options as ShotSelectAttributeOptionTemplate[]
            let newOptions: ShotSelectAttributeOptionTemplate[] = currentOptions.map(option => {
                if(option.id == optionId) {
                    return {
                        ...option,
                        name: newName
                    }
                }
                return option
            })

            return {
                ...current,
                options: newOptions
            }
        })
    }

    const debouncedUpdateOptionName = wuGeneral.debounce(updateOptionName)

    return (
        <div className={"shotAttributeTemplate"} ref={setNodeRef} style={style}>
            <div
                className="grip"
                ref={setActivatorNodeRef}
                {...listeners}
                {...attributes}
            >
                <GripVertical size={22}/>
            </div>
            <Icon size={18} strokeWidth={3}/>
            <TextField
                defaultValue={attribute.name || ""}
                valueChange={debouncedUpdateDefinition}
                placeholder={"Attribute name"}
                inputClass={"nameInput"}
            />
            {(attribute.__typename == "ShotMultiSelectAttributeTemplateDTO" || attribute.__typename == "ShotSingleSelectAttributeTemplateDTO") && (
                <Popover.Root>
                    <Popover.Trigger className={"editOptions"}>Edit options <Pencil size={14}/></Popover.Trigger>
                    <Popover.Portal>
                        <Popover.Content className="popoverContent editAttributeOptionTemplatesPopup" sideOffset={5}
                                         align={"start"}>
                            {((attribute as ShotSingleOrMultiSelectAttributeTemplate).options as ShotSelectAttributeOptionTemplate[])?.map((option, index) => (
                                <div className="option" key={option?.id as number}>
                                    <p>{index + 1}</p>
                                    <TextField
                                        defaultValue={option?.name || ""}
                                        placeholder="Option name"
                                        valueChange={(value) => debouncedUpdateOptionName(option.id, value)}
                                        debounceValueChange={true}
                                    />
                                    <button className="bad" onClick={() => deleteSelectOption(option.id as number)}>
                                        <Trash size={16}/>
                                    </button>
                                </div>
                            ))}
                            <button
                                onClick={createSelectOption}
                                className={"add"}
                            >
                                <Plus size={16}/>New option
                            </button>
                        </Popover.Content>
                    </Popover.Portal>
                </Popover.Root>
            )}
            <button className="delete bad" onClick={deleteAttributeTemplate}><Trash size={18}/></button>
            {ConfirmDialog}
        </div>
    );
}