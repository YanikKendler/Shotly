'use client'

//AI refactored - dashboard refresh handling extracted from the archive page's effect
import { useContext, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { DashboardContext } from "@/context/DashboardContext"
import { successNotification } from "@/service/NotificationService"

export default function ArchiveRefresh() {
    const { refreshSignal } = useContext(DashboardContext)
    const router = useRouter()
    const lastSignal = useRef(refreshSignal)

    useEffect(() => {
        if (refreshSignal === lastSignal.current) return
        lastSignal.current = refreshSignal

        router.refresh()

        successNotification({
            title: "Refreshed archived shotlists"
        })
    }, [refreshSignal, router])

    return null
}
