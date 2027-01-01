//AI refactored - render the dashboard shell statically and resolve dashboard data in its own Suspense boundary below the page so page-level fallbacks can show during navigation
import { Suspense } from "react"
import DashboardData from "./dashboardData"
import DashboardContent from "./dashboardContent"

export const instant = true

interface DashboardLayoutProps {
    children: React.ReactNode
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
    return (
        <DashboardContent dataLoader={<Suspense fallback={null}><DashboardData/></Suspense>}>
            {children}
        </DashboardContent>
    )
}
