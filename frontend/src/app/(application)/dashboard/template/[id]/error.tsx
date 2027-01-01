'use client'

//AI generated
import { useEffect } from "react"
import ErrorDisplay from "@/components/app/feedback/errorDisplay/errorDisplay"

export default function TemplateError(
    {
        error
    }:
    {
        error: Error & { digest?: string }
    }
) {
    useEffect(() => {
        console.error(error)
    }, [error])

    return (
        <ErrorDisplay
            title="Data could not be loaded"
            description={error.message || "Unknown error"}
        />
    )
}
