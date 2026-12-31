"use client";

import React, {createContext, Dispatch, ReactNode, RefObject, SetStateAction, useEffect, useRef, useState} from "react"
import {ApolloQueryResult} from "@/utility/ApolloTypes"
import {useApolloClient} from "@/utility/ApolloClient"
import {Query, UserDto, UserTier} from "../../lib/graphql/generated"
import {usePathname} from "next/navigation"
import gql from "graphql-tag"
import {errorNotification, infoNotification} from "@/service/NotificationService"
import auth from "@/Auth"
import LoadingPage from "@/components/app/feedback/loadingPage/loadingPage"
import ErrorPage from "@/components/app/feedback/errorPage/errorPage"
import Banner from "@/components/basic/banner/banner"
import PaymentService from "@/service/PaymentService"
import useAuthReady from "@/service/useAuthReady"

export interface VisibleOverlay{
    close: () => void,
    usingKeybinds?: string[]
}

export const AppContext = createContext<{
    page: string
    currentUser: UserDto | null
    currentUserReloading: boolean
    reloadCurrentUser: () => Promise<ApolloQueryResult<Query>>
    setCurrentUser: Dispatch<SetStateAction<UserDto | null>>
    visibleOverlays: RefObject<Map<string, VisibleOverlay>>
    isKeybindBlocked: (keybind: string) => boolean,
    closeOverlays: () => void,
    elementIsBeingDragged: RefObject<boolean>,
    setElementIsBeingDragged: (isDragged: boolean) => void
}>({
    page: "",
    currentUser: null,
    currentUserReloading: true,
    reloadCurrentUser: () => new Promise(() => {}),
    setCurrentUser: () => {},
    visibleOverlays: {current: new Map()},
    isKeybindBlocked: () => false,
    closeOverlays: () => {},
    elementIsBeingDragged: {current: false},
    setElementIsBeingDragged: () => {}
})

export const AppContextProvider = ({
    children
}:{
    children: ReactNode
}) => {
    const pathname = usePathname()
    const client = useApolloClient()
    const authReady = useAuthReady()

    const [page, setPage] = useState("")
    const [currentUser, setCurrentUser] = useState<UserDto | null>(null)
    const visibleOverlays = useRef(new Map<string, VisibleOverlay>())
    const elementIsBeingDragged = useRef(false);

    const [initialLoadComplete, setInitialLoadComplete] = useState(false)
    const [reloading, setReloading] = useState(false)
    const [loadError, setLoadError] = useState(false)

    useEffect(() => {
        if(!auth.isAuthenticated()){
            auth.login(pathname)
            return
        }

        //AI generated - wait for silent auth to populate the in-memory session before loading data
        if(authReady && auth.getUser())
            loadData()
    }, [authReady]);

    useEffect(() => {
        const cleanPath = pathname.replace(/^\//, '');
        const splitPath = cleanPath.split('?')[0].split("/")

        if(splitPath[0] == "dashboard"){
            if(splitPath.length > 1)
                setPage(splitPath[1])
            else
                setPage(splitPath[0])
        }
        else {
            setPage(splitPath[0])
        }
    }, [pathname])

    useEffect(() => {
        visibleOverlays.current.clear()
    }, [page]);

    const loadData = async () => {
        setReloading(true)

        const result: ApolloQueryResult<Query> = await client.query({
            query: gql`
                query app{
                    currentUser {
                        id
                        name
                        email
                        howDidYouHearReason
                        createdAt
                        tier
                        hasCancelled
                        revokeProAfter
                        shotlists {
                            id
                            name
                        }
                        templates {
                            id
                            name
                        }
                        revokeProAfter
                        blockedUsers {
                            id
                            name
                            email
                        }
                    }
                }
            `,
        })

        if(result.errors) {
            errorNotification({
                message: "Failed to application data.",
                tryAgainLater: true,
            })
            setLoadError(true)
            return result
        }

        setCurrentUser(result.data.currentUser ?? null)
        setReloading(false)
        setInitialLoadComplete(true)

        return result
    }

    const isKeybindBlocked = (keybind: string) => {
        const anyOverlayOpen = visibleOverlays.current.size > 0

        //Check if the pressed keybind is being overwritten by the overlay, if not - show a notification
        const currentKeyBindInUse = visibleOverlays.current.values().some(b => b.usingKeybinds?.includes(keybind))
        if(anyOverlayOpen && !currentKeyBindInUse) {
            infoNotification({
                title: "This keybind is paused",
                message: "Close the current overlay to use it [Esc]"
            })
        }

        return anyOverlayOpen
    }

    const closeOverlays = () => {
        visibleOverlays.current.forEach(overlay => overlay.close())
    }

    const setElementIsBeingDragged = (visible: boolean) => {
        elementIsBeingDragged.current = visible

        if(visible)
            document.body.classList.add("grabCursor")
        else
            document.body.classList.remove("grabCursor")
    }

    //AI generated - render route content unconditionally so instant-navigation validation sees the full segment tree
    return (
        <AppContext.Provider value={{
            page: page,
            currentUser: currentUser,
            currentUserReloading: reloading,
            reloadCurrentUser: loadData,
            setCurrentUser: setCurrentUser,
            visibleOverlays: visibleOverlays,
            isKeybindBlocked: isKeybindBlocked,
            closeOverlays: closeOverlays,
            elementIsBeingDragged: elementIsBeingDragged,
            setElementIsBeingDragged: setElementIsBeingDragged,
        }}>
            {/*AI generated - always render children so route segments are not dropped from rendering during instant-navigation validation*/}
            {loadError ? (
                <ErrorPage title={"Failed to load"} description={"Could not load application data"} />
            ) : !initialLoadComplete ? (
                //AI generated - give the loader a full-height container so it is centered
                <div style={{height: "100vh", width: "100vw"}}>
                    <LoadingPage />
                </div>
            ) : (
                <>
                    {currentUser?.tier === UserTier.ProSuspended && (
                        <Banner vibrant>
                            <p>
                                Your <span className="bold">Shotly Pro subscription is suspended</span> due to a billing issue. Update your payment details to restore access.
                            </p>
                            <button className="text" onClick={PaymentService.manageSubscription}>
                                Manage Subscription
                            </button>
                        </Banner>
                    )}
                </>
            )}
            <div style={{display: initialLoadComplete && !loadError ? "contents" : "none"}}>
                {children}
            </div>
        </AppContext.Provider>
    )
}