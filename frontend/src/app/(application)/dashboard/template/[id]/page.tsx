//AI refactored - converted the template page to a server component with a Suspense boundary
import "./template.scss"
import { Suspense } from "react"
import TemplateContent from "./templateContent"
import TemplateSkeleton from "./templateSkeleton"

export default function TemplatePage({ params }: { params: Promise<{ id: string }> }) {
    return (
        <main className={"template dashboardContent"}>
            <title>Shotly | Template</title>
            <Suspense fallback={<TemplateSkeleton/>}>
                <TemplateContent params={params}/>
            </Suspense>
        </main>
    )
}
