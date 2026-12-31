'use client'

//AI generated
import React, { useContext, useEffect, useState } from "react"
import { ApolloQueryResult } from "@/utility/ApolloTypes"
import { Query } from "../../../../lib/graphql/generated"
import { usePathname } from "next/navigation"
import { Panel, PanelGroup, PanelResizeHandle } from "react-resizable-panels"
import { wuConstants } from "@yanikkendler/web-utils/dist"
import Config from "@/Config"
import Utils from "@/utility/Utils"
import { CHANGELOG } from "@/data/changelog"
import { DashboardContext, DialogStep } from "@/context/DashboardContext"
import { AppContext } from "@/context/AppContext"
import DashboardSidebar from "@/components/app/dashboard/sidebar/dashboardSidebar/dashboardSidebar"
import DashboardHeader from "@/components/app/dashboard/dashboardHeader/dashboardHeader"
import DashboardFloater from "@/components/app/dashboard/dashboardFloater/dashboardFloater"
import EnterNameFloater from "@/components/app/dashboard/floaterDialogs/enterNameFloater"
import HowDidYouHearFloater from "@/components/app/dashboard/floaterDialogs/howDidYouHearFloater"
import ChangeLogFloater from "@/components/app/dashboard/floaterDialogs/changeLogFloater"
import DashboardDialogFloater from "@/components/app/dashboard/dashboardDialogFloater/dashboardDialogFloater"
import JustBoughtProDialog from "@/components/app/dialogs/justBoughtProDialog/justBoughtProDialog"
import { useCreateShotlistDialog } from "@/components/app/dialogs/createShotlistDialog/createShotlistDialog"
import { useCreateTemplateDialog } from "@/components/app/dialogs/createTemplateDialog/createTemplateDialog"
import useDashboardKeybinds from "@/service/useDashboardKeybinds"
import useTitle from "@/service/useTitle"
import "./layout.scss"

export interface DashboardQueryConf {
    loadShotlists: boolean
    loadTemplates: boolean
    loadUser: boolean
}

interface DashboardContentProps {
    children: React.ReactNode
    initialQuery: ApolloQueryResult<Query>
    onReloadData: (conf: DashboardQueryConf) => Promise<ApolloQueryResult<Query>>
}

export default function DashboardContent({
    children,
    initialQuery,
    onReloadData
}: DashboardContentProps) {
    const pathname = usePathname()
    const appContext = useContext(AppContext)

    const createShotlistDialog = useCreateShotlistDialog()
    const createTemplateDialog = useCreateTemplateDialog()

    const [query, setQuery] = useState<ApolloQueryResult<Query>>(initialQuery)
    const [dialogStep, setDialogStep] = useState(DialogStep.LOADING)

    const [enterNameFloaterVisible, setEnterNameFloaterVisible] = useState(false)
    const [howDidYouHearFloaterVisible, setHowDidYouHearFloaterVisible] = useState(false)
    const [changelogFloaterVisible, setChangelogFloaterVisible] = useState(false)

    const [refreshSignal, setRefreshSignal] = useState(0)

    useDashboardKeybinds({
        openCreateShotlistDialog: createShotlistDialog.open,
        openCreateTemplateDialog: createTemplateDialog.open,
    })

    useTitle("Shotly | Dashboard")

    // Initialize with fetched data
    useEffect(() => {
        setQuery(initialQuery)
        // Check if we need to refetch templates for new accounts
        if(!initialQuery.data?.currentUser?.howDidYouHearReason && initialQuery.data?.templates?.length == 0){
            setTimeout(() => {
                onReloadData({
                    loadShotlists: false,
                    loadTemplates: true,
                    loadUser: false
                }).then(result => {
                    setQuery(current => ({
                        ...result,
                        data: {
                            ...current.data,
                            templates: result.data.templates
                        }
                    }))
                })
            }, 1000)
        }
    }, [])

    // Initialize dialogs
    useEffect(() => {
        if(!query.loading && dialogStep == DialogStep.LOADING) {
            setDialogStep(DialogStep.PRO)
        }
    }, [query.loading])

    // Show floater dialogs
    useEffect(() => {
        if(!appContext.currentUser) return

        if(dialogStep != DialogStep.QUESTIONS) return

        const howDidYouHearReason = appContext.currentUser?.howDidYouHearReason

        if(!howDidYouHearReason || wuConstants.Regex.empty.test(howDidYouHearReason) || Config.OVERRIDE_INTRO_CHECKS){
            setHowDidYouHearFloaterVisible(true)
        }

        const email = appContext.currentUser?.email
        const name = appContext.currentUser?.name

        if((name && email && name == email) || Config.OVERRIDE_INTRO_CHECKS){
            setEnterNameFloaterVisible(true)
        }

        const latestVersionUsed = localStorage.getItem(Config.localStorageKey.latestVersionUsed)

        if(
            (
                !latestVersionUsed &&
                new Date(appContext.currentUser.createdAt as string).getTime() < Date.now() - wuConstants.Time.msPerHour
            ) ||
            Utils.isNewerVersion(latestVersionUsed, CHANGELOG[0].version) ||
            Config.OVERRIDE_INTRO_CHECKS
        ){
            setChangelogFloaterVisible(true)
        }
    }, [dialogStep, appContext.currentUser])

    const incrementDialogStep = (currentStep: DialogStep) => {
        if(dialogStep !== currentStep) return

        setDialogStep(currentStep + 1)
    }

    const handleReloadData = async (conf: DashboardQueryConf) => {
        const result = await onReloadData(conf)
        setQuery(current => ({
            ...result,
            data: {
                ...current.data,
                shotlists: conf.loadShotlists ? result.data.shotlists : current.data.shotlists,
                templates: conf.loadTemplates ? result.data.templates : current.data.templates
            },
        }))
        return result
    }

    // Yeah i know this is ugly
    const isTemplatePage = pathname.includes("template")

    return (
        <DashboardContext.Provider value={{
            query: query,
            setQuery: setQuery,
            dialogStep: dialogStep,
            incrementDialogStep: incrementDialogStep,
            refreshSignal: refreshSignal
        }}>
            <main className="home">
                <PanelGroup autoSaveId={"shotly-dashboard-sidebar-width"} direction="horizontal" className={"PanelGroup"}>
                    <DashboardSidebar
                        query={query}
                        openCreateShotlistDialog={createShotlistDialog.open}
                        reloadShotlists={() => handleReloadData({ loadShotlists: true, loadTemplates: false, loadUser: false })}
                    />
                    <PanelResizeHandle className="PanelResizeHandle sidebarResize"/>
                    <Panel className={`headerContainer ${isTemplatePage && "template"}`} order={1}>
                        <DashboardHeader
                            openCreateShotlistDialog={createShotlistDialog.open}
                            openCreateTemplateDialog={createTemplateDialog.open}
                        />
                        {children}
                    </Panel>
                </PanelGroup>

                <DashboardFloater
                    reloadDashboardData={() => handleReloadData({ loadShotlists: true, loadTemplates: true, loadUser: false })}
                    setRefreshSignal={setRefreshSignal}
                />

                {createShotlistDialog.Element}
                {createTemplateDialog.Element}

                <JustBoughtProDialog/>

                <DashboardDialogFloater
                    visible={enterNameFloaterVisible || howDidYouHearFloaterVisible || changelogFloaterVisible}
                >
                    {
                        enterNameFloaterVisible &&
                        <EnterNameFloater hideFloater={() => setEnterNameFloaterVisible(false)}/>
                    }
                    {
                        howDidYouHearFloaterVisible &&
                        <HowDidYouHearFloater hideFloater={() => setHowDidYouHearFloaterVisible(false)}/>
                    }
                    {
                        changelogFloaterVisible &&
                        <ChangeLogFloater hideFloater={() => {
                            setChangelogFloaterVisible(false)
                            localStorage.setItem(Config.localStorageKey.latestVersionUsed, CHANGELOG[0].version)
                        }}/>
                    }
                </DashboardDialogFloater>
            </main>
        </DashboardContext.Provider>
    )
}
