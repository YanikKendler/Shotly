//AI generated
import {useSyncExternalStore} from "react"
import auth from "@/Auth"

/**
 * Returns whether a real ID token is available in memory.
 * Reactive counterpart to `auth.isAuthReady()` for components that need to wait
 * for silent auth before firing authenticated requests.
 */
export default function useAuthReady(): boolean {
    return useSyncExternalStore(
        auth.subscribe,
        () => auth.isAuthReady(),
        () => false
    )
}
