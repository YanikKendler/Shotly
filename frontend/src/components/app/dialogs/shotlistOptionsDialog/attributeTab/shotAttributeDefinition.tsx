'use client'

import {
    AnyShotAttributeDefinition,
    ShotSingleOrMultiSelectAttributeDefinition
} from "@/utility/Types"
import './attributeDefinition.scss'
import {GripVertical, ListCollapse, Plus, Trash} from "lucide-react"
import {useSortable} from "@dnd-kit/sortable"
import {CSS} from '@dnd-kit/utilities';
import {ShotAttributeDefinitionParser} from "@/utility/AttributeParser"
import gql from "graphql-tag"
import {useConfirmDialog} from "@/components/app/dialogs/confirmDialog/confirmDialog"
import {useApolloClient} from "@/utility/ApolloClient"
import {
    ShotSelectAttributeOptionDefinition,
    ShotSingleSelectAttributeDefinitionDto,
} from "../../../../../../lib/graphql/generated"
import { Popover } from "radix-ui"
import {useEffect, useRef, useState} from "react"
import {wuGeneral} from "@yanikkendler/web-utils/dist"
import Skeleton from "react-loading-skeleton"
import {errorNotification, successNotification} from "@/service/NotificationService"

export default function ShotAttributeDefinition({attributeDefinition, onDelete, dataChanged}: {attributeDefinition: AnyShotAttributeDefinition, onDelete: (id: number) => void, dataChanged: () => void}) {

    const [definition, setDefinition] = useState<AnyShotAttributeDefinition>({} as AnyShotAttributeDefinition)

    // @ts-ignore
    const {attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition} = useSortable({id: attributeDefinition.id});

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    };

    const Icon = ShotAttributeDefinitionParser.toIcon(definition);

    const { confirm, ConfirmDialog } = useConfirmDialog();
    const client = useApolloClient()

    const [markAsDeleted, setMarkAsDeleted] = useState(false)
    const [deletingOptionIds, setDeletingOptionIds] = useState<number[]>([])

    const creationLoaderRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setDefinition(attributeDefinition)
    }, [attributeDefinition])

    const setCreationLoaderVisibility = (visible:boolean) => {
        if(!creationLoaderRef.current) return

        creationLoaderRef.current.style.display = visible ? "flex" : "none"
    }

    async function updateDefinition(newName: string) {
        dataChanged()

        const {data, errors} = await client.mutate({
            mutation: gql`
                mutation updateShotAttributeDefinition($id: BigInteger!, $name: String!) {
                    updateShotAttributeDefinition(editDTO: {
                        id: $id
                        name: $name
                    }){ id }
                }
            `,
            variables: {id: definition.id, name: newName},
        });
        if (errors) {
            errorNotification({
                title: "Could not update attribute definition",
                tryAgainLater: true
            })
            console.error(errors)
            return
        }

        setDefinition(current => ({
            ...current,
            name: newName
        }))
    }

    const debouncedUpdateDefinition = wuGeneral.debounce(updateDefinition)

    const deleteDefinition = async () => {
        if(!await confirm({
            message: `The attribute definition "${definition.name || 'unnamed'}" will be deleted. All scenes in this shotlist will lose the column "${definition.name || 'unnamed'}" and with that: all the values in that column.`,
            buttons: {confirm: {className: "bad"}}}
        )) return

        setMarkAsDeleted(true)

        const { errors } = await client.mutate({
            mutation: gql`
                mutation deleteShotAttributeDefinition($definitionId: BigInteger!) {
                    deleteShotAttributeDefinition(id: $definitionId) {
                        id
                    }
                }
            `,
            variables: { definitionId: definition.id },
        });

        if(errors) {
            errorNotification({
                title: "Could not delete attribute definition",
                tryAgainLater: true
            })
            setMarkAsDeleted(false)
            console.error(errors)
            return
        }

        successNotification({title: "Attribute definition deleted successfully"})
        onDelete(definition.id as number)
    }

    const createSelectOption = async () => {
        dataChanged()

        setCreationLoaderVisibility(true)

        const { data, errors } = await client.mutate({
            mutation: gql`
                mutation createShotSelectAttributeOption($definitionId: BigInteger!) {
                    createShotSelectAttributeOption(createDTO: {
                        attributeDefinitionId: $definitionId
                    }) {
                        id
                        name
                    }
                }
            `,
            variables: { definitionId: definition.id },
        });

        if (errors) {
            errorNotification({
                title: "Failed to create select option",
                tryAgainLater: true
            })
            console.error(errors);
            setCreationLoaderVisibility(false)
            return;
        }

        setDefinition(current => {
            let currentOptions = (current as ShotSingleOrMultiSelectAttributeDefinition).options as ShotSelectAttributeOptionDefinition[]
            let newOptions: ShotSelectAttributeOptionDefinition[] = []
            if(currentOptions) newOptions = [...currentOptions]
            newOptions.push(data.createShotSelectAttributeOption)
            return {
                ...current,
                options: newOptions
            }
        })

        setCreationLoaderVisibility(false)
    }

    const deleteSelectOption = async (optionId: number) => {
        dataChanged()

        setDeletingOptionIds(v => [...v, optionId])

        const { errors } = await client.mutate({
            mutation: gql`
                mutation deleteShotSelectAttributeOption($optionId: BigInteger!) {
                    deleteShotSelectAttributeOption(id: $optionId) {
                        id
                    }
                }
            `,
            variables: { optionId: optionId },
        });

        if(errors) {
            errorNotification({
                title: "Failed to delete select option",
                tryAgainLater: true
            })
            console.error(errors)
            setDeletingOptionIds(v => v.filter(id => id !== optionId))
            return
        }

        setDefinition(current => {
            let newOptions: ShotSelectAttributeOptionDefinition[] = (current as ShotSingleOrMultiSelectAttributeDefinition)?.options?.filter(option => option?.id != optionId) as ShotSelectAttributeOptionDefinition[] || []
            return {
                ...definition,
                options: newOptions
            }
        })
    }

    const updateOptionName = async (optionId: number, newName: string) => {
        dataChanged()

        const {data, errors} = await client.mutate({
            mutation : gql`
                mutation updateShotSelectAttributeOption($id: BigInteger!, $name: String!) {
                    updateShotSelectAttributeOption(editDTO: {
                        id: $id
                        name: $name
                    }){ id }
                }
            `,
            variables: {id: optionId, name: newName},
        });
        if(errors) {
            errorNotification({
                title: "Could not update select option",
                tryAgainLater: true
            })
            console.error(errors)
            return
        }

        setDefinition(current => {
            let currentOptions = (current as ShotSingleOrMultiSelectAttributeDefinition).options as ShotSelectAttributeOptionDefinition[]
            let newOptions: ShotSelectAttributeOptionDefinition[] = currentOptions.map(option => {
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

    if(!definition || !definition.id) return (<p>Loading...</p>)

    return (
        <div className={`attributeDefinition ${markAsDeleted && "deleting"}`} ref={setNodeRef} style={style}>
            <div
                className="grip"
                ref={setActivatorNodeRef}
                {...listeners}
                {...attributes}
            >
                <GripVertical/>
            </div>
            <Icon size={20} strokeWidth={3}/>
            <input
                type="text"
                defaultValue={definition.name || ""}
                placeholder={"Attribute name"}
                onInput={(e) => debouncedUpdateDefinition(e.currentTarget.value)}
            />
            {(definition.__typename == "ShotMultiSelectAttributeDefinitionDTO" || definition.__typename == "ShotSingleSelectAttributeDefinitionDTO") && (
                <Popover.Root modal={true}>
                    <Popover.Trigger>
                        <ListCollapse size={18}/>
                        <span>
                            Options <span className="gray">({(definition as ShotSingleOrMultiSelectAttributeDefinition).options?.length || 0})</span>
                        </span>
                    </Popover.Trigger>
                    <Popover.Portal>
                        <Popover.Content className="popoverContent editAttributeOptionsPopup" sideOffset={5} align={"start"}>
                            {((definition as ShotSingleSelectAttributeDefinitionDto).options as ShotSelectAttributeOptionDefinition[])?.map((option, index) => (
                                <div className={`option ${deletingOptionIds.includes(option.id as number) && "deleting"}`} key={option.id as number}>
                                    <p>{index + 1}</p>
                                    <input
                                        type="text"
                                        defaultValue={option.name || ""}
                                        placeholder="Option name"
                                        onInput={(event) => debouncedUpdateOptionName(option.id, event.currentTarget.value)}
                                    />
                                    <button className="bad" onClick={() => deleteSelectOption(option.id as number)}><Trash size={18}/></button>
                                </div>
                            ))}
                            <div className={"option"} ref={creationLoaderRef} style={{display: "none"}}>
                                <p>#</p>
                                <Skeleton height={"2rem"} width={"25ch"}/>
                            </div>
                            <button
                                className={"new"}
                                onClick={createSelectOption}
                            ><Plus size={18}/>New option</button>
                        </Popover.Content>
                    </Popover.Portal>
                </Popover.Root>
            )}
            <button className="delete bad" onClick={deleteDefinition}><Trash size={18}/></button>
            {ConfirmDialog}
        </div>
    );
}
