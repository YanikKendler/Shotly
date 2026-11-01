import ErrorPage from "@/components/app/feedback/errorPage/errorPage"

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export default function UserDeactivated() {
    return (
        <ErrorPage
            title="Acount Deactivated"
            description="Your account has been purposefully deactivated by an administrator."
            noLink
        />
    )
}