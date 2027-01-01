'use client'

//AI refactored - skeleton rebuilt from the real shotlist editor layout (sidebar, header and sheet loading state) so the fallback matches the page styles
import Skeleton from "react-loading-skeleton"
import {Panel, PanelGroup, PanelResizeHandle} from "react-resizable-panels"
import {useRef} from "react"
import {Query} from "../../../../../lib/graphql/generated"
import {ApolloQueryResult} from "@/utility/ApolloTypes"
import Utils from "@/utility/Utils"
import {SelectedScene} from "@/utility/Types"
import ShotlistSidebar from "@/components/app/shotlist/sidebar/shotlistSidebar/shotlistSidebar"
import {SceneListRef} from "@/components/app/shotlist/sidebar/sceneList/sceneList"
import ShotlistHeader from "@/components/app/shotlist/shotlistHeader/shotlistHeader"
import ScrollArea from "@/components/basic/scrollArea/scrollArea"
import ViewPortSwitcher from "@/components/utility/viewportSwitcher/viewPortSwitcher"
import "@/components/app/shotlist/table/sheetManager/sheetManager.scss"

const loadingQuery: ApolloQueryResult<Query> = {
    ...Utils.defaultQueryResult,
    loading: true
}

export default function ShotlistSkeleton() {
    const headerRef = useRef<HTMLDivElement>(null)
    const sceneListRef = useRef<SceneListRef>(null)

    return (
        <main className="shotlist">
            <PanelGroup
                autoSaveId={"shotly-shotlist-sidebar-width"}
                direction="horizontal"
                className={"PanelGroup"}
            >
                <ShotlistSidebar
                    query={loadingQuery}
                    setQuery={() => {}}
                    openShotlistOptionsDialog={() => {}}
                    isViewOrCommentOnly={false}
                    reloadInProgress={false}
                    sceneCount={0}
                    setSceneCount={() => {}}
                    selectedScene={{id: null, position: null} as SelectedScene}
                    setSelectedScene={() => {}}
                    presentCollaborators={[]}
                    sceneListRef={sceneListRef}
                />

                <PanelResizeHandle className="PanelResizeHandle sidebarResize" hitAreaMargins={{fine: 5, coarse: 10}}/>

                <Panel
                    className={"content"}
                    id={"shotTable"}
                    order={1}
                    defaultSize={80}
                >
                    <ViewPortSwitcher
                        breakpoint={600}
                        under={<Skeleton height={"2rem"} style={{margin: ".3rem", width: "calc(100% - .6rem)"}}/>}
                    />
                    <ShotlistHeader
                        ref={headerRef}
                        query={loadingQuery}
                        openShotlistOptionsDialog={() => {}}
                    />
                    <ScrollArea className={"sheetManager"}>
                        <Skeleton count={5} height="38px"/>
                    </ScrollArea>
                </Panel>
            </PanelGroup>
        </main>
    )
}
