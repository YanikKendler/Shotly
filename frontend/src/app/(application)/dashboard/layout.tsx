//AI generated
import { Suspense } from "react"
import LoadingPage from "@/components/app/feedback/loadingPage/loadingPage"
import DashboardData from "./dashboardData"

export const instant = true

interface DashboardLayoutProps {
    children: React.ReactNode
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
    return (
        <Suspense fallback={
            //AI generated - match the dashboard layout so the loader is centered at full height
            <main className="home">
                <div className="headerContainer">
                    <main className="overview dashboardContent">
                        <LoadingPage/>
                    </main>
                </div>
            </main>
        }>
            <DashboardData>{children}</DashboardData>
        </Suspense>
    )
}
