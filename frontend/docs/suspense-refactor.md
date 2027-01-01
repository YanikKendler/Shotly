# Suspense / Server Component Refactor — Notes for the Next Agent

This document records the process, learnings, and user preferences from the first phase of
converting Shotly's route-level data loading from imperative Apollo `client.query` + `useEffect`
loading flags to server-fetched data behind `<Suspense>` boundaries.

Current status: **Archive (pilot), Template, and Shotlist are migrated**. The Dashboard overview
reads from the server-fetched dashboard context, and `/pro` is tied to the app-wide client auth
flow; see the notes in the template/dashboard history before deciding whether either is worth
converting further.

Template notes: `template/[id]/page.tsx` is a server page that passes the `params` promise to
`templateContent.tsx` inside `<Suspense fallback={<TemplateSkeleton/>}>`; `templateContent.tsx`
awaits `params` itself (async server component with the colocated template query and
`ErrorDisplay` for invalid-id / query errors), keeping the URL data read behind the boundary.
The interactive editor lives in `templateEditor.tsx` (`'use client'`) and receives
`initialTemplate` as a prop to seed its local state; mutations and drag-and-drop stay
client-side. Invalid UUIDs are rejected before fetching, and the old `ErrorPage` 404/405 states
now render `ErrorDisplay`.

## Process used

1. Audited the existing loading patterns (client `client.query` calls, `loading` flags, skeleton
   ternaries, only two `loading.tsx` files and two `<Suspense>` boundaries) and the Apollo/Next 16
   setup before proposing options.
2. Confirm scope and approach with the user via focused questions (scope, data layer, error
   handling, rollout).
3. Built the Archive pilot: server page + Suspense skeleton fallback + colocated server query +
   route `error.tsx` + refresh bridge, keeping existing UI and skeletons.
4. Iterated on user feedback: switched error UI from full-page `ErrorPage` to inline
   `ErrorDisplay`, updated AI notice wording, inlined the archive query back into its display
   component, and fixed the dashboard navigation flash by moving dashboard data resolution into a
   sibling Suspense subtree below the static shell.
5. Flattened the dashboard wiring per user preference: Suspense moved to the layout's data slot,
   and the renderless injector inlined into `dashboardContent.tsx`.
6. Validated with `npx tsc --noEmit` and by requesting the running dev server route, then asked the
   user to verify in the browser.
7. Applied the pattern to the Template page, then fixed the `instant-shell-url-data` warning by
   moving the `params` await into the suspended server content component.

## User preferences (follow these)

- **Scope:** route-level, read-only screens only. Do **not** convert dialogs/popups, table-cell
  loaders, pagination / load-more, subscriptions, mutation buttons, or refresh flows. Those should
  stay imperative (refetches can use `useTransition` / `router.refresh()` instead).
- **Data layer:** prefer **more server components**. Fetch data server-side with the server Apollo
  client instead of switching client pages to `useSuspenseQuery`.
- **Error handling:** add a route-level `error.tsx` plus the reusable client `ErrorBoundary`. A
  failed query is a partial page failure, not a full-page failure, so render `ErrorDisplay`, **not**
  `ErrorPage`.
- **Rollout:** ship one page at a time; Archive was the pilot. Use the same pattern for the
  remaining pages, preserving existing skeleton visuals as the Suspense fallbacks.
- **File organization:** keep data-fetching queries **colocated** with the component that displays
  them, unless there is a real reason to split (e.g. reuse across entry points or an established
  pattern). Prefer inlining a query over adding a separate `*Data.ts` module.
- **Prefer shallow wiring:** avoid unnecessary layers of wrappers/props. Renderless client
  components that return `null` are acceptable only as minimal client bridges that need hooks
  (e.g. refresh signal, context setter). Keep the Suspense boundary in the caller / slot rather
  than hiding it inside a shell component.
- **AI notices:** follow the policy in `AGENTS.md`. Use `//AI refactored - ...` for code
  extracted/restructured from existing code, `//AI generated` for genuinely new files/logic. Do not
  add notices to mostly unchanged code (e.g. only adding `'use client'`).
- **Testing workflow:** do not start the dev server yourself. The user runs it in WebStorm on
  port 3000. After changes, run `npx tsc --noEmit`, optionally verify a page request against
  `http://localhost:3000`, then pause and ask the user to log in and test in the browser.

## Established pattern (Archive pilot)

Files:

- `src/app/(application)/dashboard/archive/page.tsx`
  - Server component that renders the static page header and a `<Suspense>` boundary with
    `fallback={<ArchiveSkeleton/>}`.
  - Mounts `<ArchiveRefresh/>` **outside** the Suspense boundary so the refresh bridge hydrates
    immediately and is not re-suspended.
- `src/app/(application)/dashboard/archive/archiveContent.tsx`
  - Async server component that awaits a **colocated** `fetchArchiveData()` and renders the
    result / empty state / inline `ErrorDisplay`.
  - `fetchArchiveData` uses `getServerIdToken()` + `makeServerClient(token)` from
    `@/wrapper/ApolloServer`, then runs `client.query` with a `gql` document and
    `fetchPolicy: "no-cache"`.
- `src/app/(application)/dashboard/archive/archiveSkeleton.tsx`
  - The existing skeleton moved out of the old page's loading branch; used as the Suspense
    fallback (it is a client component because it renders `react-loading-skeleton`).
- `src/app/(application)/dashboard/archive/archiveRefresh.tsx`
  - Small renderless `'use client'` component that watches `DashboardContext.refreshSignal`,
    ignores the mount-time signal with a ref, and calls `router.refresh()`.
- `src/app/(application)/dashboard/archive/error.tsx`
  - Route error boundary (`'use client'`) that logs the error and renders `ErrorDisplay`.
- `src/components/app/feedback/errorBoundary/errorBoundary.tsx`
  - Reusable client class error boundary that renders `ErrorDisplay` (optional `title` prop);
    use it around Suspense / query subtrees where a route-level boundary is too broad.

Dashboard shell wiring (after flattening, as preferred by the user):

- `src/app/(application)/dashboard/layout.tsx`
  - Exports `instant = true`, renders the client shell statically and passes the data subtree as a
    Suspense-wrapped slot:
    `<DashboardContent dataLoader={<Suspense fallback={null}><DashboardData/></Suspense>}>`.
  - The layout Suspense must **not** wrap `children`; otherwise navigating between dashboard
    routes shows the layout spinner/`LoadingPage` instead of the destination page's skeleton.
- `src/app/(application)/dashboard/dashboardContent.tsx`
  - `'use client'` shell owning `DashboardContext` state. Initializes from
    `Utils.defaultQueryResult`, so the shell and page children render immediately while only the
    data subtree suspends.
  - Contains the exported renderless `DashboardDataInjector` client leaf that calls `setQuery`
    from context in an effect once the server-fetched query arrives.
  - Refetches call `fetchDashboardData` from `dashboardServer.ts` directly.
- `src/app/(application)/dashboard/dashboardData.tsx`
  - Async server component that fetches `fetchDashboardData()`, handles
    `unstable_rethrow` / errors, and renders `<DashboardDataInjector initialQuery={...}/>`.
- Shared presentational children rendered by the server archive page (`SimplePopover`,
  `DashboardGridShotlist`, etc.) may need an explicit `'use client'` directive if they use hooks
  or client-only libraries.

Template pattern (`src/app/(application)/dashboard/template/[id]/`):

- `page.tsx` — non-async server page; renders the static `<main>` shell and
  `<Suspense fallback={<TemplateSkeleton/>}>` around `<TemplateContent params={params}/>`. It does
  **not** await `params` (see the URL-data gotcha below).
- `templateContent.tsx` — async server component that awaits `params`, validates the UUID, runs
  the colocated `fetchTemplateData(id)` with `getServerIdToken` + `makeServerClient`
  (`fetchPolicy: "no-cache"`), maps not-found/forbidden/errors to `ErrorDisplay`, and otherwise
  renders `<TemplateEditor id={id} initialTemplate={template}/>`.
- `templateSkeleton.tsx` — existing skeleton/header reused as the Suspense fallback.
- `templateEditor.tsx` — `'use client'` interactive editor seeded from `initialTemplate` and then
  the owner of its local `query` state; mutations/popups/intro tour stay imperative client-side.
- `error.tsx` — route error boundary rendering `ErrorDisplay`.

Shotlist pattern (`src/app/(application)/shotlist/[id]/`):

- `page.tsx` — non-async server page importing `shotlist.scss`; renders
  `<ShotlistContent params={params}/>` directly without awaiting `params`.
- `shotlistContent.tsx` — async server component awaiting `params`, validating the UUID, running
  the colocated `fetchShotlistData(id)` with `getServerIdToken` + `makeServerClient`
  (`fetchPolicy: "no-cache"`), mapping errors to `ErrorDisplay`, and otherwise rendering
  `<ShotlistEditor id={id} initialData={result.data}/>`.
- `shotlistQuery.ts` — plain shared `gql` document imported by both the server content and the
  client editor's refresh path (justified reuse; it contains no fetching logic).
- `shotlistSkeleton.tsx` — `'use client'` fallback reusing the real `ShotlistSidebar` and
  `ShotlistHeader` in their loading state, with the sheet area showing the same
  `<Skeleton count={5} height="38px"/>` loader as `SheetManager` (no fake `.sheetRow` cells).
- `shotlistEditor.tsx` — `'use client'` collaborative editor moved from the old page. It seeds
  `query` (loading `false`), `selectedScene`, `sceneCount`, and `isArchived` from `initialData`;
  after mount the client owns all live state (subscription sync, SheetManager, mutations,
  dialogs, refresh, keybinds, options cache).
- `error.tsx` — route error boundary rendering `ErrorDisplay`.
- `loading.tsx` — route-level loading convention that provides the Suspense boundary around the
  page and renders `<ShotlistSkeleton/>` (equivalent to the explicit `<Suspense>` wrapper used by
  Archive/Template, but without a boundary in `page.tsx`).

Shared `SelectedScene`, `ReadOnlyReason`, and `SaveState` types live in `src/utility/Types.ts`
(not exported from the route page) so components can import them without pulling in a route
module.

## Learnings / gotchas

- **`<Suspense>` only reacts to thrown promises.** Wrapping a component that fetches inside
  `useEffect` and toggles a `loading` boolean does nothing. Data must suspend via an async server
  component, `use(promise)`, `useSuspenseQuery`, or `React.lazy`.
- **Auth is cookie-based on the server.** Server fetches read the Auth0 cookie through
  `getServerIdToken()` and create a per-request Apollo client with `makeServerClient(token)`.
  `cookies()` / server-only APIs cannot be used in client components.
- **Server value → client context needs a bridge.** Props flow down only. When the shell has
  already rendered and owns state, the server result reaches it via a renderless client child
  (`DashboardDataInjector`) or React 19 `use(promise)`; the injector runs in `useEffect`, so one
  frame may show default/skeleton data before the server value applies.
- **Layout Suspense placement matters.** Resolving dashboard data in a sibling Suspense subtree
  lets `instant` / static shell navigation show page-level skeletons immediately. This fixed the
  "brief `LoadingPage` flash before archive content" issue.
- **Refresh flow.** Server-rendered pages refresh through `router.refresh()` triggered by a
  client bridge. `ArchiveRefresh` currently notifies immediately (fire-and-forget) rather than
  awaiting reload completion, and does not show an error toast.
- **URL data (`params` / `searchParams`) must stay behind Suspense.** With
  `partialPrefetching: true`, awaiting `params` at the top of `page.tsx` outside `<Suspense>`
  triggers the `instant-shell-url-data` insight (the App Shell can no longer be shared across
  links). Pass the params promise to the suspended content component and await it there instead
  of using `export const instant = false`.
- **Server data → interactive client component is a one-way seed.** Passing the resolved query as
  an `initial...` prop and copying it into `useState` on mount is the simplest handoff for a
  client editor, but the prop is only read on first mount: a later `router.refresh()` or server
  re-render with newer data will **not** update that state (React keeps the existing client
  component instance). The client's local `setQuery` updates are optimistic, and because the
  template query uses `fetchPolicy: "no-cache"`, a reload/renavigation picks up the real server
  state. Props crossing the server → client boundary must be serializable (plain query result
  objects are fine; no functions/class instances).
- **Interactive editors make the page effectively hybrid.** The initial read is server-fetched
  (cookie-auth, Suspense boundary), while updates remain client-side mutations; keep error
  mapping for the initial fetch in the server component and leave mutation errors to the client.
- **Do not use `router.replace` for URL-only state on a server page.** On the shotlist page,
  changing `sid` (scene selection) or dialog params (`oo`, `mp`, `sp`) via a soft navigation can
  re-run the server page, re-suspend on the cookie fetch and flash the skeleton. Use
  `window.history.replaceState(null, "", url)` for those URL writes; keep `useSearchParams` in
  the client editor under Suspense for initial reads. The client-side refresh path
  (`refreshShotlist` / `loadData`) currently stays imperative on the client with the shared
  `SHOTLIST_QUERY` document; moving it to a server action is an optional follow-up.
- **Seed all derived initial state from the server snapshot.** For the shotlist editor, initializing
  `selectedScene` from `initialData` + the URL `sid` synchronously avoids an empty table frame
  before scene selection triggers the shots query. Keep only the localStorage reads (tour flags,
  comment thread view time) in mount effects.
- **`loading.tsx` is just a segment-level `<Suspense>` boundary.** Next wraps the page (and child
  segments) in a boundary using the `loading.tsx` fallback, so `page.tsx` can render its async
  content directly. Only use it when the whole page segment should show that fallback: any
  `loading.tsx` that renders `LoadingPage` will mask a page's own skeleton, so replace it with the
  page skeleton rather than leaving it in place.
- **Next 16 configuration:** `cacheComponents: true` and `partialPrefetching: true`. Read
  `node_modules/next/dist/docs/` (loading, error, instant, blocking-prerender-current-time) before
  changing conventions. `AGENTS.md` is written/updated by `next dev` — keep those blocks intact.
- **Apollo setup:** client-side `src/utility/ApolloClient.ts` normalizes Apollo Client 4 results
  and the app uses `errorPolicy: "all"`; server queries use the wrapper in
  `src/wrapper/ApolloServer.ts`. Existing imperative calls frequently use `fetchPolicy: "no-cache"`.
- **Validation:** `npx tsc --noEmit`, a request to the running dev server (HTTP 200), and checking
  the SSR HTML contains the expected skeleton/content headings are quick sanity checks. Final
  behavior still needs the user's browser test.

## Checklist for migrating the next page (shotlist, dashboard, etc.)

1. Identify the read-only route-level page and its imperative `client.query` / loading state.
2. Convert the page to a server component; keep static header/markup and wrap the data-rendering
   async component in `<Suspense fallback={<ExistingSkeleton/>}>`. If the route has dynamic URL
   segments, pass the `params` promise down and await it inside the suspended component.
3. Move the query into a colocated `fetch...Data` function in the content file using
   `getServerIdToken` + `makeServerClient`; keep the existing skeleton component as fallback.
4. Add a route `error.tsx` using `ErrorDisplay`; use `ErrorBoundary` around narrower subtrees if
   needed. Do not use `ErrorPage` for partial query failures.
5. If the page has an interactive client editor, pass the server-fetched data as an `initial...`
   prop (serializable) and let the client component own state after mount; note that later server
   refreshes will not sync into that state.
6. Keep mutations, dialogs, pagination, subscriptions, and refresh interactions imperative. For
   refresh, reuse `router.refresh()` or a renderless client bridge as appropriate.
7. Mark shared components that need hooks/browser APIs with `'use client'` so the server page can
   render them. Move shared route-page types to `@/utility/Types` instead of importing them from a
   route `page.tsx`.
8. Replace `router.replace` URL-state writes inside the migrated client page with
   `window.history.replaceState` so they do not re-run the server page. Either wrap the content in
   an explicit `<Suspense>` in `page.tsx` (Archive/Template) or provide a route `loading.tsx`
   returning the same skeleton (Shotlist); never leave a `loading.tsx` that renders `LoadingPage`.
9. Run `npx tsc --noEmit`, check the route against the running dev server if useful, then ask the
   user to test and stop without starting servers.

## References

- `AGENTS.md` — project guidelines, AI notice policy, testing workflow.
- `node_modules/next/dist/docs/app/api-reference/file-conventions/loading.md`
- `node_modules/next/dist/docs/app/api-reference/file-conventions/error.md`
- `node_modules/next/dist/docs/app/api-reference/file-conventions/route-segment-config/instant.md`
- `.agents/skills/apollo-client/references/suspense-hooks.md` and `integration-nextjs.md`
