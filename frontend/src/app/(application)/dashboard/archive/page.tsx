//AI refactored - converted the archive page to a server component with a Suspense boundary
import "./archive.scss"
import { Suspense } from "react"
import { Info } from "lucide-react"
import SimplePopover from "@/components/basic/popover/simplePopover"
import ArchiveContent from "./archiveContent"
import ArchiveSkeleton from "./archiveSkeleton"
import ArchiveRefresh from "./archiveRefresh"

export default function Archive() {
    return (
        <main className={"archive dashboardContent"}>
            <title>Shotly | Archive</title>
            <div className="top">
                <h2>Archive</h2>
                <SimplePopover
                    content={
                        <p>
                            Archived shotlists can not be edited and are not displayed on the dashboard.
                            <br/>
                            <br/>
                            Shotlists can only be archived and unarchived by the shotlist owner.
                        </p>
                    }
                    fontSize={0.85}
                    className={"noClickFx default round"}
                >
                    <Info size={16}/>
                </SimplePopover>
            </div>
            <ArchiveRefresh/>
            <Suspense fallback={<ArchiveSkeleton/>}>
                <ArchiveContent/>
            </Suspense>
        </main>
    )
}