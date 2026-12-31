import React, {forwardRef, useContext, useEffect, useImperativeHandle, useRef, useState} from "react"
import {SelectOption, ShotAttributeValueCollection} from "@/utility/Types"
import {ShotlistContext} from "@/context/ShotlistContext"
import {ShotMultiSelectAttributeDto} from "../../../../../../../lib/graphql/generated"
import AttributeValueSelect, {
    AttributeValueSelectRef,
    selectShotStyles
} from "@/components/basic/attributeValueSelect/attributeValueSelect"
import {List} from "lucide-react"
import gql from "graphql-tag"
import {useApolloClient} from "@/utility/ApolloClient"
import {CellInputRef} from "@/components/app/shotlist/table/cell/valueCell"
import {
    ShotlistOptionsDialogMainPage,
    ShotlistOptionsDialogSubPage
} from "@/components/app/dialogs/shotlistOptionsDialog/shotlistOptionsDialoge"


interface CellMultiSelectInputProps {
    attribute: ShotMultiSelectAttributeDto
    updateAttribute: (attributeId: number, value: ShotAttributeValueCollection) => void
}

const CellMultiSelectInput = forwardRef<CellInputRef, CellMultiSelectInputProps>(
({
    attribute,
    updateAttribute
 }, ref) =>{
    const [multiSelectValue, setMultiSelectValue] = useState<SelectOption[]>();

    const selectInputRef = useRef<AttributeValueSelectRef>(null);

    const client = useApolloClient()
    const shotlistContext = useContext(ShotlistContext)

    useEffect(() => {
        if(!attribute.multiSelectValue || attribute.multiSelectValue?.length == 0) return

        setMultiSelectValue(attribute.multiSelectValue?.map(
            (option) => {
                return {
                    label: option?.name || "",
                    value: (option?.id as string) || "",
                }
            }
        ))
    }, [])

    useImperativeHandle(ref, () => ({
        setFocus: setFocus,
        openMenu: () => {
            selectInputRef.current?.openMenu()
        },
        closeMenu: () => {
            selectInputRef.current?.closeMenu()
        },
        setValue: value => {
            const options = value as SelectOption[]
            setMultiSelectValue(options)
        }
    }))

    const setFocus = () => {
        selectInputRef.current?.setFocus()
    }

    const updateMultiSelectValue = (value: SelectOption[] | null) => {
        setMultiSelectValue(value || [])
        updateAttribute(attribute.id as number, {multiSelectValue: value})
    }

    const createOption = async (inputValue: string) => {
        shotlistContext.setSaveState("createShotMultiSelectOption", "saving")

        const { errors, data } = await client.mutate({
            mutation: gql`
                mutation createShotOption($definitionId: BigInteger!, $name: String!) {
                    createShotSelectAttributeOption(createDTO:{
                        attributeDefinitionId: $definitionId,
                        name: $name
                    }){
                        id
                        name
                    }
                }
            `,
            variables: { definitionId: attribute.definition?.id, name: inputValue },
        })

        if(errors) {
            shotlistContext.handleError({
                locationKey: "createShotMultiSelectOption",
                message: "Failed to create shot multi select attribute option.",
                cause: errors
            })
            shotlistContext.setSaveState("createShotMultiSelectOption", "error")
            return
        }

        const newOption = {
            label: data.createShotSelectAttributeOption.name,
            value: data.createShotSelectAttributeOption.id as string
        }

        updateMultiSelectValue([
            ...multiSelectValue || [], newOption
        ])

        shotlistContext.addShotSelectOption(attribute.definition?.id as number, newOption)

        shotlistContext.setSaveState("createShotMultiSelectOption", "saved")
    }

    return <div className="cellInput">
        <AttributeValueSelect
            definitionId={attribute.definition?.id as number}
            isMulti={true}
            options={shotlistContext.getShotSelectOption(attribute.definition?.id as number)}
            loadOptions={shotlistContext.loadShotSelectOptions}
            onChange={(newValue) => updateMultiSelectValue(newValue as SelectOption[])}
            onCreate={createOption}
            placeholder={attribute.definition?.name || "Unnamed"}
            value={multiSelectValue}
            shotOrScene={"shot"}
            editAction={() => shotlistContext.openShotlistOptionsDialog({
                main: ShotlistOptionsDialogMainPage.attributes,
                sub: ShotlistOptionsDialogSubPage.shot
            })}
            styles={selectShotStyles}
            ref={selectInputRef}
        ></AttributeValueSelect>
        {!multiSelectValue &&
            <div className="icon">
                <List size={18} strokeWidth={2}/>
            </div>
        }
    </div>
})

export default CellMultiSelectInput