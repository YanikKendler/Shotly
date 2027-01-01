'use client'

//AI generated
import { Component, ErrorInfo, ReactNode } from "react"
import ErrorDisplay from "@/components/app/feedback/errorDisplay/errorDisplay"

export default class ErrorBoundary extends Component<
    {
        children: ReactNode
        title?: string
    },
    { error: Error | null }
> {
    state = {
        error: null as Error | null
    }

    static getDerivedStateFromError(error: Error) {
        return { error }
    }

    componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error("ErrorBoundary caught an error:", error, errorInfo)
    }

    render() {
        if (this.state.error) {
            return (
                <ErrorDisplay
                    title={this.props.title ?? "Something went wrong"}
                    description={this.state.error.message || "An unexpected error occurred."}
                />
            )
        }

        return this.props.children
    }
}
