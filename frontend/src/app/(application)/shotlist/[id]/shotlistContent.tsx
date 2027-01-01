//AI refactored - initial shotlist loading moved into an async server component; query colocated here and errors render ErrorDisplay instead of ErrorPage
import { getServerIdToken, makeServerClient } from "@/wrapper/ApolloServer"
import { ApolloQueryResult } from "@/utility/ApolloTypes"
import { Query } from "../../../../../lib/graphql/generated"
import ErrorDisplay from "@/components/app/feedback/errorDisplay/errorDisplay"
import { ShotlyErrorCode } from "@/utility/Types"
import { uuidRegex } from "@/utility/Utils"
import { SHOTLIST_QUERY } from "./shotlistQuery"
import ShotlistEditor from "./shotlistEditor"

async function fetchShotlistData(id: string): Promise<ApolloQueryResult<Query>> {
    const token = await getServerIdToken()
    const client = makeServerClient(token)

    return client.query({
        query: SHOTLIST_QUERY,
        variables: { id },
        fetchPolicy: "no-cache"
    })
}

export default async function ShotlistContent({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params

    if (!uuidRegex.test(id)) {
        return (
            <main className="shotlist">
                <ErrorDisplay
                    title="404"
                    description="Sorry, we could not find the Shotlist you were looking for. Please check the URL or return to the Dashboard."
                />
            </main>
        )
    }

    const result = await fetchShotlistData(id)

    if (result.errors) {
        switch (result.errors[0]?.extensions?.code as ShotlyErrorCode) {
            case ShotlyErrorCode.NOT_FOUND:
                return (
                    <main className="shotlist">
                        <ErrorDisplay
                            title="404"
                            description="Sorry, we could not find the Shotlist you were looking for. Please check the URL or return to the Dashboard."
                        />
                    </main>
                )
            case ShotlyErrorCode.READ_NOT_ALLOWED:
            case ShotlyErrorCode.WRITE_NOT_ALLOWED:
                return (
                    <main className="shotlist">
                        <ErrorDisplay
                            title="405"
                            description="Sorry, you are not allowed to access this Shotlist. Please check the URL or return to the Dashboard."
                        />
                    </main>
                )
            default:
                return (
                    <main className="shotlist">
                        <ErrorDisplay
                            title="Shotlist could not be loaded"
                            description={result.errors.map(e => e.message).join(", ") || "Unknown error"}
                        />
                    </main>
                )
        }
    }

    if (!result.data?.shotlist) {
        return (
            <main className="shotlist">
                <ErrorDisplay
                    title="404"
                    description="Sorry, we could not find the Shotlist you were looking for. Please check the URL or return to the Dashboard."
                />
            </main>
        )
    }

    return <ShotlistEditor id={id} initialData={result.data}/>
}
