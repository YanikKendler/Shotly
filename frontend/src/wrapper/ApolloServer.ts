//AI generated
import { ApolloClient, InMemoryCache } from "@apollo/client-integration-nextjs"
import { from, HttpLink } from "@apollo/client"
import { SetContextLink } from "@apollo/client/link/context"
import { cookies, headers } from "next/headers"
import Config from "@/Config"
import { wrapApolloClient } from "@/utility/ApolloClient"
import { possibleTypes } from "../../lib/graphql/possibleTypes"

/**
 * Reads the current user's ID token on the server from the auth cookie.
 * Falls back to the incoming request's Authorization header if present.
 */
export async function getServerIdToken(): Promise<string | undefined> {
    const cookieStore = await cookies()
    const cookieToken = cookieStore.get(Config.cookieKey.idToken)?.value

    if (cookieToken) {
        return cookieToken
    }

    const headersList = await headers()
    const authHeader = headersList.get("authorization")

    if (authHeader?.startsWith("Bearer ")) {
        return authHeader.substring("Bearer ".length)
    }

    return undefined
}

/**
 * Creates an Apollo client for server-side requests.
 */
export function makeServerClient(token?: string) {
    const httpLink = new HttpLink({
        uri: Config.backendURL + "/graphql",
    })

    const authLink = new SetContextLink((prevContext) => ({
        headers: {
            ...prevContext.headers,
            ...(token ? { authorization: `Bearer ${token}` } : {}),
        },
    }))

    return wrapApolloClient(new ApolloClient({
        link: from([authLink, httpLink]),
        //AI generated - provide possibleTypes so the cache can match inline fragments on interfaces and unions
        cache: new InMemoryCache({ possibleTypes }),
        defaultOptions: {
            watchQuery: { errorPolicy: "all" },
            query: { errorPolicy: "all" },
            mutate: { errorPolicy: "all" },
        },
    }))
}
