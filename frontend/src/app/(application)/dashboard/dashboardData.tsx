//AI generated
import { unstable_rethrow } from "next/navigation"
import { ApolloQueryResult } from "@/utility/ApolloTypes"
import { Query } from "../../../../lib/graphql/generated"
import Utils from "@/utility/Utils"
import { fetchDashboardData } from "./dashboardServer"
import DashboardContentWrapper from "./dashboardContentWrapper"

interface DashboardDataProps {
    children: React.ReactNode
}

export default async function DashboardData({ children }: DashboardDataProps) {
    let initialQuery: ApolloQueryResult<Query> = Utils.defaultQueryResult

    try {
        initialQuery = await fetchDashboardData({
            loadShotlists: true,
            loadTemplates: true,
            loadUser: true
        })

        if (initialQuery.errors) {
            console.error('Dashboard layout fetch errors:', initialQuery.errors)
        }
    } catch (error) {
        // Let Next.js handle prerender interruptions (e.g. cookies() rejecting during prerendering)
        unstable_rethrow(error)
        console.error('Failed to fetch dashboard data:', error)
        // On error, return loading state to trigger the fallback UI
        initialQuery = Utils.defaultQueryResult
    }

    return (
        <DashboardContentWrapper initialQuery={initialQuery}>
            {children}
        </DashboardContentWrapper>
    )
}
