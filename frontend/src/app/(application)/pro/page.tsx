"use client";

import "./pro.scss";
import {useContext} from "react"
import LoadingPage from "@/components/app/feedback/loadingPage/loadingPage"
import PaymentService from "@/service/PaymentService"
import SimplePage from "@/components/app/simplePage/simplePage"
import Link from "next/link"
import {UserTier} from "../../../../lib/graphql/generated"
import ErrorPage from "@/components/app/feedback/errorPage/errorPage"
import Separator from "@/components/basic/separator/separator"
import {wuTime} from "@yanikkendler/web-utils"
import {AppContext} from "@/context/AppContext"

export default function Pro(){
    const appContext = useContext(AppContext)

    let content;

    if(!appContext.currentUser) return (
        <ErrorPage
            title={"User could not be loaded"}
            description={"Please try again later."}
            reload
            noLink
        />
    )

    if(appContext.currentUser.tier == UserTier.Pro)
        content = (
            <>
                <h1>You already own Shotly Pro!</h1>
                <p>
                    I hope you are enjoying Shotly, if you run into any issues or have a feature request, feel free to reach out to <Link className={"noPadding inline"} href={"mailto:yanik@shotly.at"}>yanik@shotly.at</Link> or <Link className={"noPadding inline"} href={"https://github.com/YanikKendler/shotly/issues/new/choose"}>create a new Issue on GitHub</Link>.
                </p>
                <p>Thank you for supporting my work :D</p>

                <div className="buttons">
                    <button className={"text"} onClick={PaymentService.manageSubscription}>Manage Subscription</button>
                    <Link className={"filled"} href={"/dashboard"}>My Dashboard</Link>
                </div>
            </>
        )
    else if(appContext.currentUser.tier == UserTier.ProStudent)
        content = (
            <>
                <h1>You already own Shotly Pro for Free!</h1>
                <p>Since you are a student living off student money and stuff :D</p>
                <p>Lets hope you are not american.. then you would be living off student debt :(</p>
                <br/>
                <p>Your pro subscription will be revoked after {wuTime.toDateString(appContext.currentUser.revokeProAfter as string) || "unknown"}.</p>

                <div className="buttons">
                    <Link className={"filled"} href={"/dashboard"}>My Dashboard</Link>
                </div>
            </>
        )
    else if(appContext.currentUser.tier == UserTier.ProFree)
        content = (
            <>
                <h1>You already own Shotly Pro for Free!</h1>
                <p>Since you are a friend.. or you hacked the server and decided to give yourself pro. In that case I will take that as a compliment but please do send me an email.</p>
                <p>Aaaanyways, if you are in fact a friend - have fun mate!</p>
                <br/>
                {
                    appContext.currentUser.revokeProAfter &&
                    <p>Your pro subscription will be revoked after {wuTime.toDateString(appContext.currentUser.revokeProAfter as string) || "unknown"}.</p>
                }

                <div className="buttons">
                    <Link className={"filled"} href={"/dashboard"}>My Dashboard</Link>
                </div>
            </>
        )
    else {
        if (appContext.currentUser.hasCancelled == true)
            content = (
                <>
                    <h1>Thank you for choosing Shotly Pro!</h1>
                    <p>You will regain access to <span>unlimited Shotlists</span> and <span>unlimited Collaborators</span>.
                    </p>
                    <p>All of your existing shotlists will no longer be read-only!</p>
                    <div className="buttons">
                        <Link className={"text"} href={"/dashboard"}>Cancel</Link>
                        <button className={"filled"} onClick={PaymentService.subscribeToPro}>Continue to Checkout
                        </button>
                    </div>
                    <Separator/>
                    <p className={"small"}>
                        By proceeding, you agree to our <Link href={"/src/app/(public)/legal/termsOfUse"} className={"inline"}>Terms of
                        Use</Link> and <Link href={"/src/app/(public)/legal/privacy"} className={"inline"}>Privacy Policy</Link>.
                        <br/>
                        Subscriptions renew automatically every month until canceled. You can cancel anytime in your
                        account settings.
                        We reserve the right to suspend or cancel subscriptions at our discretion, including for misuse
                        or violation of our Terms of Use.
                        <br/>
                        Payments are securely processed by Stripe; we do not store credit card details.
                        No refunds are provided for monthly plans. All prices shown include applicable taxes.
                    </p>
                </>
            )
        else
            content = (
                <>
                    <h1>Thank you for choosing Shotly Pro!</h1>
                    <p>You will get access to <span>unlimited Shotlists</span> and <span>unlimited Collaborators</span> for <span>2.99€</span>/month.
                    </p>
                    <p>And thanks for supporting my work :D</p>
                    <div className="buttons">
                        <Link className={"text"} href={"/dashboard"}>Cancel</Link>
                        <button className={"filled"} onClick={PaymentService.subscribeToPro}>Continue to Checkout</button>
                    </div>
                    <Separator/>
                    <p className={"small"}>
                        By proceeding, you agree to our <Link href={"/src/app/(public)/legal/termsOfUse"} className={"inline"}>Terms of
                        Use</Link> and <Link href={"/src/app/(public)/legal/privacy"} className={"inline"}>Privacy Policy</Link>.
                        <br/>
                        Subscriptions renew automatically every month until canceled. You can cancel anytime in your
                        account settings.
                        We reserve the right to suspend or cancel subscriptions at our discretion, including for misuse
                        or violation of our Terms of Use.
                        <br/>
                        Payments are securely processed by Stripe; we do not store credit card details.
                        No refunds are provided for monthly plans. All prices shown include applicable taxes.
                    </p>
                </>
            )
    }

    return (
        <SimplePage className={"pro"}>
            <title>Shotly | Pro</title>
            {content}
        </SimplePage>
    )
}