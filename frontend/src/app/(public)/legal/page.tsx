import Link from "next/link"

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export default function Legal(){
    return (
        <>
            <Link href={"/src/app/(public)/legal/cookies"}>cookies</Link>
            <Link href={"/src/app/(public)/legal/privacy"}>privacy</Link>
            <Link href={"/src/app/(public)/legal/legalNotice"}>legal notice</Link>
            <Link href={"/src/app/(public)/legal/termsOfUse"}>terms of use</Link>
        </>
    )
}