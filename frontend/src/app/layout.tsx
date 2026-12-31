import "./globals.scss"
import 'react-loading-skeleton/dist/skeleton.css'
import React, {Suspense} from "react"
import {Inter} from 'next/font/google'
import {Tooltip} from "radix-ui"
import Config from "@/Config"
import {Metadata, Viewport} from "next"
import {SkeletonTheme} from "react-loading-skeleton"
import {Toaster} from "react-hot-toast"
import {CircleAlert, CircleCheck} from "lucide-react"
import Link from "next/link"
import "driver.js/dist/driver.css";
import Banner from "@/components/basic/banner/banner"
import LoadingPage from "@/components/app/feedback/loadingPage/loadingPage"

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export const metadata: Metadata = {
    description:
        "A clean and simple shotlist creation tool for filmmakers. Freemium, source available, no AI.",
    keywords: [
        "shotlist",
        "shotlist creation",
        "film shotlist",
        "video shotlist",
        "film production",
        "video production",
        "pre-production",
        "production planning",
        "film planning",
        "shoot planning",
        "storyboarding",
        "cinematography",
        "cinematographer tools",
        "director tools",
        "filmmaking tools",
        "production tools",
        "film crew collaboration",
        "no AI filmmaking",
        "film production software",
        "video production software",
        "film production planning",
        "script breakdown",
        "film project management",
        "digital shotlist",
        "freemium filmmaking software",
        "clean shotlist app",
        "simple shotlist app",
        "shotlist template",
        "camera shot planning"
    ],

    metadataBase: new URL("https://shotly.at"),
    openGraph: {
        title: "Shotly | Shotlist creation made easy",
        description:
            "A clean and simple shotlist creation tool for filmmakers. Freemium, source available, no AI.",
        url: "https://shotly.at",
        siteName: "Shotly",
        images: [
            {
                url: "https://shotly.at/og-image.jpg",
                width: 1200,
                height: 630,
                alt: "Shotly - Shotlist Creation Tool"
            }
        ],
        locale: "en_US",
        type: "website"
    },
    twitter: {
        card: "summary_large_image",
        title: "Shotly | Shotlist creation made easy",
        description:
            "A clean and simple shotlist creation tool for filmmakers. Freemium, source available, no AI.",
        images: ["https://shotly.at/og-image.jpg"],
    },
    authors: [{ name: "Yanik Kendler", url: "https://yanik.kendler.me" }],
    creator: "Yanik Kendler",
    publisher: "Shotly",
    icons: {
        icon: "/favicon.ico",
        shortcut: "/favicon.ico",
        apple: "/apple-touch-icon.png"
    }
}

export const viewport: Viewport = {
    themeColor: "#F04800"
}

const inter = Inter({
    subsets: ['latin']
})

export default function RootLayout({
   children,
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <html lang="en" className={inter.className} suppressHydrationWarning>
        <head>
            {/*has to be native "head" not nextJS "Head" or the darkmode query won't be run*/}
            {/*set the theme attribute (dark or light) based on the user preference (dark light or system)*/}
            <script dangerouslySetInnerHTML={{__html: `(() => {
                let userPreference = localStorage.getItem('shotly-theme') || 'system';
                if (userPreference === 'system') {
                    const systemPref = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
                    document.documentElement.setAttribute('data-theme', systemPref);
                } else {
                    document.documentElement.setAttribute('data-theme', userPreference);
                }
            })()`}}/>
            {/*<script>
                {`window.sa_event=window.sa_event||function(){var a=[].slice.call(arguments);window.sa_event.q?window.sa_event.q.push(a):window.sa_event.q=[a]};`}
            </script>*/}
            <title>Shotly</title>
        </head>
        <body>
            <div className="root">
                {
                    Config.mode == "dev-deployment" &&
                    <Banner vibrant>
                        <p>You are currently viewing a development deployment. Please go to <Link className={"inline noPadding"} href={"https://shotly.at"}>Shotly.at</Link> instead.</p>
                    </Banner>
                }

                <Tooltip.Provider skipDelayDuration={0}> {/*deactivate instant open of tooltips... kinda: https://github.com/radix-ui/primitives/issues/3873*/}
                    <SkeletonTheme baseColor="var(--skelleton-base-color)" highlightColor="var(--skelleton-highlight-color)">
                        <Suspense fallback={<LoadingPage/>}>
                            {children}
                        </Suspense>
                    </SkeletonTheme>
                </Tooltip.Provider>
            </div>
            <Toaster
                position={"bottom-center"}
                containerStyle={{fontSize: ".9rem"}}
                toastOptions={{
                    className: "toast",
                    error: {
                        className: "toast error",
                        icon: <CircleAlert/>,
                        duration: 10000
                    },
                    success: {
                        className: "toast success",
                        icon: <CircleCheck />
                    },
                }}
            />
        </body>
        </html>
    )
}
