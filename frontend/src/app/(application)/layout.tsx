import React, {ReactNode} from "react"
import {ApolloWrapper} from "@/wrapper/ApolloWrapper"
import AuthWrapper from "@/wrapper/AuthWrapper"
import Ralph from "@/components/app/ralph/ralph"
import {AppContextProvider} from "@/context/AppContext"

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export default function AppLayout({
    children
}:{
    children: ReactNode
}){
    return (
       <AuthWrapper> {/*should be the outermost*/}
            <ApolloWrapper> {/*should also be out*/}
                <AppContextProvider>
                    {children}
                    <Ralph/>
                </AppContextProvider>
            </ApolloWrapper>
        </AuthWrapper>
    )
}