import Link from "next/link"

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export default function LegalNotice() {
    return (
        <>
            <h1>Legal Notice</h1>
            <p><strong>Media owner and operator of the website:</strong></p>
            <p>
                Yanik Kendler<br/>
                Pfennigmayrstraße 8<br/>
                4641 Steinhaus<br/>
                Austria
            </p>
            <p>Email: <Link className={"inline"} href="mailto:yanik@shotly.at">yanik@shotly.at</Link></p>
            <p>
                <strong>Activity:</strong>
                Provision of the "Shotly" web application for creating and managing shotlists
                for film and video productions.
            </p>
            <p>
                <strong>Note:</strong>
                This website is operated by a private individual without a registered business.
            </p>
            <p>
                <strong>EU Commission platform for online dispute resolution: </strong>
                <Link className={"inline"} href="https://ec.europa.eu/odr" target="_blank" rel="noopener noreferrer">https://ec.europa.eu/odr</Link>
            </p>
            <p><strong>Responsible for content:</strong> Yanik Kendler</p>
        </>
    )
}