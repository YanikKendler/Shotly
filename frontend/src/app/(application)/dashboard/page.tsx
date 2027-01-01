'use client'

import Link from "next/link"
import "./dashboard.scss"
import React, {useContext, useEffect, useMemo} from "react"
import ErrorDisplay from "@/components/app/feedback/errorDisplay/errorDisplay"
import {ArrowRight, ChevronLeft, ChevronRight, Plus,} from "lucide-react"
import {ShotlistDto, TemplateDto} from "../../../../lib/graphql/generated"
import {useCreateShotlistDialog} from "@/components/app/dialogs/createShotlistDialog/createShotlistDialog"
import Utils from "@/utility/Utils"
import Config from "@/Config"
import {useCreateTemplateDialog} from "@/components/app/dialogs/createTemplateDialog/createTemplateDialog"
import {DashboardContext, DialogStep} from "@/context/DashboardContext"
import OverviewSkeleton from "./overviewSkeleton"
import DashboardGridShotlist from "@/components/app/dashboard/grid/dashboardGridItem/dashboardGridShotlist"
import DashboardGridTemplate from "@/components/app/dashboard/grid/dashboardGridItem/dashboardGridTemplate"
import DashboardGrid from "@/components/app/dashboard/grid/dashboardGrid/dashboardGrid"
import useIntro from "@/service/useIntro"
import ViewPortSwitcher from "@/components/utility/viewportSwitcher/viewPortSwitcher"

export default function Overview() {
    const dashboardContext = useContext(DashboardContext)

    //AI refactored - derive shotlists and templates from the dashboard context instead of syncing local state
    const shotlists = useMemo(() => {
        const data = dashboardContext.query.data?.shotlists
        if(!data) return []

        return [...(data.personal ?? []), ...(data.shared ?? [])]
            .filter((shotlist): shotlist is ShotlistDto => !!shotlist)
            .sort(Utils.oderShotlistsByChangeDate)
    }, [dashboardContext.query.data?.shotlists])

    const templates = useMemo(
        () => [...(dashboardContext.query.data?.templates ?? [])]
            .filter((template): template is TemplateDto => !!template)
            .sort(Utils.orderShotlistsOrTemplatesByName)
            .slice(0, 8),
        [dashboardContext.query.data?.templates]
    )

    const createShotlistDialog = useCreateShotlistDialog()
    const createTemplateDialog = useCreateTemplateDialog()

    const intro = useIntro({
        steps: [
            {
                popover: {
                    title: 'Welcome to Shotly',
                    description: 'You will now get a quick tour of the Dashboard.'
                }
            },
            {
                element: '.sidebar',
                popover: {
                    title: 'The Sidebar',
                    description: 'Here you see all your Shotlists and Templates, you can also navigate to the account settings, the archive and the see collaboration requests.',
                    side: "right",
                    align: 'center'
                }
            },
            {
                //AI generated - guard window access during server rendering
                element: (typeof window !== "undefined" && window.innerWidth < 500) ? '.sidebar .content .list .bottom .new.shotlist' : '.dashboardGridItem.add.shotlist',
                popover: {
                    title: "Your next step",
                    description: 'Click here to create a new Shotlist.',
                    side: "bottom",
                    align: 'center'
                }
            },
        ],
        telemetryLocation: "Dashboard",
        onDestroy: () => dashboardContext.incrementDialogStep(DialogStep.TOUR)
    })

    //dashboard tour
    useEffect(() => {
        if(dashboardContext.dialogStep !== DialogStep.TOUR) return

        if(localStorage.getItem(Config.localStorageKey.dashboardTourCompleted) != "true" || Config.OVERRIDE_INTRO_CHECKS){
            localStorage.setItem(Config.localStorageKey.dashboardTourCompleted, "true")
            intro.show()
        }
        else{
            dashboardContext.incrementDialogStep(DialogStep.TOUR)
        }
    }, [dashboardContext.dialogStep])

    //AI refactored - show an inline error display instead of the full-page error
    const queryError = dashboardContext.query.error
        ?? (dashboardContext.query.errors?.length
            ? new Error(dashboardContext.query.errors.map(e => e.message).join(", "))
            : null)

    if(queryError) return (
        <main className="overview dashboardContent">
            <ErrorDisplay
                title="Shotlists and templates could not be loaded"
                description={queryError.message}
            />
        </main>
    )

    if(dashboardContext.query.loading) return (
        <main className="overview dashboardContent">
            <OverviewSkeleton/>
        </main>
    )

    return (
        <main className="overview dashboardContent">
            <h2>Shotlists</h2>
            <DashboardGrid>
                {shotlists.slice(0, 8).map((shotlist: ShotlistDto) => (
                    <DashboardGridShotlist shotlist={shotlist} key={shotlist.id}/>
                ))}
                <button className={`dashboardGridItem add shotlist ${shotlists.length == 0 && "first"}`} onClick={() => {
                    intro.cancel()
                    createShotlistDialog.open()
                }}>
                    <span><Plus size={22}/>New Shotlist</span>
                </button>
            </DashboardGrid>
            <h2>Templates</h2>
            <DashboardGrid>
                {templates.map((template: TemplateDto) => (
                    <DashboardGridTemplate template={template} key={template.id}/>
                ))}
                <button className={"dashboardGridItem add template"} onClick={createTemplateDialog.open}>
                    <span><Plus size={22}/>New Template</span>
                </button>
            </DashboardGrid>
            <ViewPortSwitcher breakpoint={600} over={
                <Link href={"/dashboard/archive"} className={"archive default"}>Archive <ArrowRight size={16} strokeWidth={2}/></Link>
            }/>

            {createShotlistDialog.Element}
            {createTemplateDialog.Element}
        </main>
    );
}
