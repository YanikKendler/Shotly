"use client";

import {from, HttpLink, split} from "@apollo/client";
import {CombinedGraphQLErrors} from "@apollo/client/errors";
import {ApolloClient, ApolloNextAppProvider, InMemoryCache,} from "@apollo/client-integration-nextjs";
import auth from "@/Auth"
import {SetContextLink} from "@apollo/client/link/context"
import {ErrorLink} from "@apollo/client/link/error"
import Config from "@/Config"
import {ShotlyErrorCode} from "@/utility/Types"
import React from "react"
import {errorNotification} from "@/service/NotificationService"
import {GraphQLWsLink} from "@apollo/client/link/subscriptions"
import {createClient} from "graphql-ws"
import {getMainDefinition} from "@apollo/client/utilities"
import {possibleTypes} from "../../lib/graphql/possibleTypes"

export function makeClient() {
    const httpLink = new HttpLink({
        uri: Config.backendURL + "/graphql",
    })

    const wsLink = typeof window === "undefined" ? null : new GraphQLWsLink(
        createClient({
            url: async () => {
                //AI generated - wait for an in-flight silent auth refresh before opening the socket
                await auth.waitForAuth()
                const token = auth.getIdToken() ?? ""
                return `${Config.websocketURL}/graphql?access_token=${token}`;
            },
        })
    );

    const authLink = new SetContextLink(async (prevContext) => {
        //AI generated - wait for an in-flight silent auth refresh so authenticated requests always carry a token
        await auth.waitForAuth()
        // return the headers to the context so httpLink can read them
        return {
            headers: {
                ...prevContext.headers,
                authorization: auth.getAuthorizationHeader() ?? "",
            }
        }
    })

    //AI generated - Apollo Client 4 exposes errors through a single error value instead of graphQLErrors/networkError
    const errorLink = new ErrorLink(({ error }) => {
        if (CombinedGraphQLErrors.is(error)) {
            const graphQLError = error.errors[0];

            if (graphQLError?.extensions?.type != 'SHOTLY_EXCEPTION') {
                console.error("unknown exception", graphQLError)
                /*errorNotification({
                    title: "unknown exception",
                    message: graphQLError.message,
                })*/
                //redirectToServerError()
            } else {
                switch (graphQLError?.extensions?.code as ShotlyErrorCode) {
                    case ShotlyErrorCode.ACCOUNT_DEACTIVATED:
                        if (window) {
                            window.location.href = '/userDeactivated'
                        }
                        break
                    case ShotlyErrorCode.TOO_MANY_REQUESTS:
                        errorNotification({
                            title: "You have been doing that a lot!",
                            tryAgainLater: true,
                            autoClose: true
                        })
                        break
                }
            }
        } else {
            if (error.name === 'AbortError') {
                redirectToServerError()
            }

            if (error.message.includes("Failed to fetch") || (error as any).code === 'ECONNREFUSED') {
                redirectToServerError()
            }
        }
    })

    const httpChain = from([authLink, errorLink, httpLink]);

    let splitLink = httpChain

    //Redirect subscriptions to websocket link and other stuff to http chain
    if(typeof window !== "undefined" && wsLink)
        splitLink = split(
            ({ query }) => {
                const definition = getMainDefinition(query);
                return (
                    definition.kind === 'OperationDefinition' &&
                    definition.operation === 'subscription'
                )
            },
            wsLink,
            httpChain
        )

    return new ApolloClient({
        link: splitLink,
        //AI generated - provide possibleTypes so the cache can match inline fragments on interfaces and unions
        cache: new InMemoryCache({possibleTypes}),
        defaultOptions: {
            watchQuery: { errorPolicy: "all" },
            query: { errorPolicy: "all" },
            mutate: { errorPolicy: "all" },
        },
    })
}

function redirectToServerError() {
    if (typeof window !== 'undefined') {
        window.location.replace('/serverError');
    }
}

export const apolloClient = makeClient();

// you need to create a component to wrap your app in
export function ApolloWrapper({ children }: React.PropsWithChildren) {
    return (
        <ApolloNextAppProvider makeClient={makeClient}>
            {children}
        </ApolloNextAppProvider>
    );
}