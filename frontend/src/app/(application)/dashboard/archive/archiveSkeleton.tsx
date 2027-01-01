'use client'

//AI refactored - skeleton fallback extracted from the archive page's loading state
import Skeleton from "react-loading-skeleton"
import DashboardGrid from "@/components/app/dashboard/grid/dashboardGrid/dashboardGrid"

export default function ArchiveSkeleton() {
    return (
        <>
            <h3>My Shotlists</h3>
            <DashboardGrid>
                <Skeleton height={125}/>
                <Skeleton height={125}/>
            </DashboardGrid>
            <h3>Shared</h3>
            <DashboardGrid>
                <Skeleton height={125}/>
                <Skeleton height={125}/>
            </DashboardGrid>
        </>
    )
}
