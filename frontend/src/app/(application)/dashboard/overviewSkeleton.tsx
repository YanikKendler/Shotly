'use client'

//AI refactored - skeleton fallback extracted from the dashboard overview's loading state
import Skeleton from "react-loading-skeleton"
import DashboardGrid from "@/components/app/dashboard/grid/dashboardGrid/dashboardGrid"

export default function OverviewSkeleton() {
    return (
        <>
            <h2>Shotlists</h2>
            <DashboardGrid>
                <Skeleton height={125}/>
                <Skeleton height={125}/>
            </DashboardGrid>
            <h2>Templates</h2>
            <DashboardGrid>
                <Skeleton height={125}/>
                <Skeleton height={125}/>
            </DashboardGrid>
        </>
    )
}
