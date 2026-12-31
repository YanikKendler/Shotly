'use client'

//AI generated
import React, { ReactNode } from "react"
import { ApolloQueryResult } from "@/utility/ApolloTypes"
import { Query } from "../../../../lib/graphql/generated"
import DashboardContent from "./dashboardContent"
import { DashboardQueryConf } from "./dashboardContent"
import { fetchDashboardData } from "./dashboardServer"

interface DashboardContentWrapperProps {
    initialQuery: ApolloQueryResult<Query>
    children: ReactNode
}

export default function DashboardContentWrapper({
    initialQuery,
    children
}: DashboardContentWrapperProps) {
    const handleReloadData = async (conf: DashboardQueryConf) => {
        try {
            const result = await fetchDashboardData(conf)
            return result
        } catch (error) {
            console.error('Failed to reload dashboard data:', error)
            throw error
        }
    }

    return (
        <DashboardContent
            initialQuery={initialQuery}
            onReloadData={handleReloadData}
        >
            {children}
        </DashboardContent>
    )
}
