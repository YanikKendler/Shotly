import "../pro.scss"
import SimplePage from "@/components/app/simplePage/simplePage"
import {Home} from "lucide-react"
import Link from "next/link"

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

/**
 * Users are sent here when they cancel a purchase from the stripe checkout session
 * @constructor
 */
export default function ProPurchaseCancel(){
    return (
        <SimplePage>
            <h1>Unsure if Shotly is right for you?</h1>
            <p>Test it with the basic tier - free forever.</p>

            <div className="buttons">
                <Link href="/pro" className={"outlined"}>Subscribe to Shotly Pro</Link>
                <Link href="/dashboard" className={"filled"}>Continue with Basic</Link>
            </div>
        </SimplePage>
    );
}