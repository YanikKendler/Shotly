import React from "react"
import SimplePage from "@/components/app/simplePage/simplePage"

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export default function Legal({children}: Readonly<{children: React.ReactNode}>) {
    return (
        <SimplePage>
            <title>Shotly | Legal</title>
            {children}
        </SimplePage>
    )
}