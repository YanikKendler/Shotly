import ErrorPage from "@/components/app/feedback/errorPage/errorPage"

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export default function NotAllowed() {
    return (
        <ErrorPage
            title="Server Error"
            description="Shotly is experiencing technical difficulties. I am working to resolve the issue, please try again later."
            link={[
                {
                    href: "/dashboard",
                    text: "Dashboard",
                },
                {
                    href: "/",
                    text: "Landing Page",
                }
            ]}
        />
    )
}