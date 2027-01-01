'use client'

//AI refactored - skeleton fallback extracted from the template page's loading state
import Skeleton from "react-loading-skeleton"
import { Info, Trash } from "lucide-react"
import SimplePopover from "@/components/basic/popover/simplePopover"
import Link from "next/link"

export default function TemplateSkeleton() {
    return (
        <>
            <div className="top">
                <h2>
                    <Skeleton height="2rem"/>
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
                >
                    <span>More on templates</span>
                    <Info size={18}/>
                </SimplePopover>

                <button className="delete bad">
                    <span>Delete template</span>
                    <Trash size={18}/>
                </button>
            </div>

            <h3>Scene attributes</h3>

            <div style={{display: 'flex', flexDirection: 'column'}}>
                <Skeleton height="2rem" count={2}/>
            </div>

            <Skeleton height="2rem" count={2}/>

            <br/>

            <h3>Shot attributes</h3>

            <div style={{display: 'flex', flexDirection: 'column'}}>
                <Skeleton height="2rem" count={2}/>
            </div>

            <Skeleton height="2rem" count={2}/>
        </>
    )
}
