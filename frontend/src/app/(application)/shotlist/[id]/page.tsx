//AI refactored - shotlist page converted to a server page; the loading.tsx convention provides the Suspense boundary
import "./shotlist.scss"
import ShotlistContent from "./shotlistContent"

export default function ShotlistPage({ params }: { params: Promise<{ id: string }> }) {
    return <ShotlistContent params={params}/>
}
