# Suspense / Server Component Refactor — Notes for the Next Agent

This document records the process, learnings, and user preferences from the first phase of
converting Shotly's route-level data loading from imperative Apollo `client.query` + `useEffect`
loading flags to server-fetched data behind `<Suspense>` boundaries.

Current status: **Archive is the completed pilot**. Dashboard, template, and shotlist pages (and
other read-only route-level screens) remain to be migrated using the same pattern.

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
- **Next 16 configuration:** `cacheComponents: true` and `partialPrefetching: true`. Read
  `node_modules/next/dist/docs/` (loading, error, instant, blocking-prerender-current-time) before
  changing conventions. `AGENTS.md` is written/updated by `next dev` — keep those blocks intact.
- **Apollo setup:** client-side `src/utility/ApolloClient.ts` normalizes Apollo Client 4 results
  and the app uses `errorPolicy: "all"`; server queries use the wrapper in
  `src/wrapper/ApolloServer.ts`. Existing imperative calls frequently use `fetchPolicy: "no-cache"`.
- **Validation:** `npx tsc --noEmit`, a request to the running dev server (HTTP 200), and checking
  the SSR HTML contains the expected skeleton/content headings are quick sanity checks. Final
  behavior still needs the user's browser test.

## Checklist for migrating the next page (template, shotlist, etc.)

1. Identify the read-only route-level page and its imperative `client.query` / loading state.
2. Convert the page to a server component; keep static header/markup and wrap the data-rendering
   async component in `<Suspense fallback={<ExistingSkeleton/>}>`.
3. Move the query into a colocated `fetch...Data` function in the content file using
   `getServerIdToken` + `makeServerClient`; keep the existing skeleton component as fallback.
4. Add a route `error.tsx` using `ErrorDisplay`; use `ErrorBoundary` around narrower subtrees if
   needed. Do not use `ErrorPage` for partial query failures.
5. Keep mutations, dialogs, pagination, subscriptions, and refresh interactions imperative. For
   refresh, reuse `router.refresh()` or a renderless client bridge as appropriate.
6. Mark shared components that need hooks/browser APIs with `'use client'` so the server page can
   render them.
7. Run `npx tsc --noEmit`, check the route against the running dev server if useful, then ask the
   user to test and stop without starting servers.

## References

- `AGENTS.md` — project guidelines, AI notice policy, testing workflow.
- `node_modules/next/dist/docs/app/api-reference/file-conventions/loading.md`
- `node_modules/next/dist/docs/app/api-reference/file-conventions/error.md`
- `node_modules/next/dist/docs/app/api-reference/file-conventions/route-segment-config/instant.md`
- `.agents/skills/apollo-client/references/suspense-hooks.md` and `integration-nextjs.md`
