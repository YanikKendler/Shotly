//AI refactored - archive rendering extracted from the page into an async server component; data loading and error handling moved server-side and the query colocated here
import gql from "graphql-tag"
import { Query, ShotlistDto } from "../../../../../lib/graphql/generated"
import { ApolloQueryResult } from "@/utility/ApolloTypes"
import { getServerIdToken, makeServerClient } from "@/wrapper/ApolloServer"
import DashboardGrid from "@/components/app/dashboard/grid/dashboardGrid/dashboardGrid"
import DashboardGridShotlist from "@/components/app/dashboard/grid/dashboardGridItem/dashboardGridShotlist"
import ErrorDisplay from "@/components/app/feedback/errorDisplay/errorDisplay"

async function fetchArchiveData(): Promise<ApolloQueryResult<Query>> {
    const token = await getServerIdToken()
    const client = makeServerClient(token)

    return client.query({
        query: gql`
            query archive{
                archivedShotlists {
                    personal {
                        id
                        name
                        sceneCount
                        shotCount
                        editedAt
                        owner {
                            name
                            email
                        }
                    }
                    shared {
                        id
                        name
                        sceneCount
                        shotCount
                        editedAt
                        owner {
                            name
                            email
                        }
                    }
                }
            }`,
        fetchPolicy: "no-cache"
    })
}

export default async function ArchiveContent() {
    const result = await fetchArchiveData()
    const archivedShotlists = result.data?.archivedShotlists

    if (result.errors || !archivedShotlists) {
        console.error(result.errors)

        return (
            <ErrorDisplay
                title="Data could not be loaded"
                description={result.errors?.map(e => e.message).join(", ") || "Unknown error"}
            />
        )
    }

    const personal = (archivedShotlists.personal ?? []) as ShotlistDto[]
    const shared = (archivedShotlists.shared ?? []) as ShotlistDto[]

    if (personal.length === 0 && shared.length === 0) {
        return (
            <p className="empty">
                Nothing here yet. <br/>
                You can archive shotlists via the Shotlist settings.
            </p>
        )
    }

    return (
        <>
            {
                personal.length > 0 &&
                <>
                    <h3>My Shotlists</h3>
                    <DashboardGrid>
                        {personal.map((shotlist: ShotlistDto) => (
                            <DashboardGridShotlist shotlist={shotlist} key={shotlist.id}/>
                        ))}
                    </DashboardGrid>
                </>
            }
            {
                shared.length > 0 &&
                <>
                    <h3>Shared</h3>
                    <DashboardGrid>
                        {shared.map((shotlist: ShotlistDto) => (
                            <DashboardGridShotlist shotlist={shotlist} key={shotlist.id}/>
                        ))}
                    </DashboardGrid>
                </>
            }
        </>
    )
}
