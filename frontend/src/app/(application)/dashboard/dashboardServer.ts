'use server'

//AI generated

import gql from "graphql-tag"
import { Query } from "../../../../lib/graphql/generated"
import { ApolloQueryResult } from "@/utility/ApolloTypes"
import { getServerIdToken, makeServerClient } from "@/wrapper/ApolloServer"

export interface DashboardQueryConf {
    loadShotlists: boolean
    loadTemplates: boolean
    loadUser: boolean
}


/**
 * Server-side data fetching for dashboard
 * This can be cached with 'use cache' directive in Next.js
 */
export async function fetchDashboardData(
    conf: DashboardQueryConf = { loadShotlists: true, loadTemplates: true, loadUser: true }
): Promise<ApolloQueryResult<Query>> {
    const token = await getServerIdToken()
    const client = makeServerClient(token)

    const result = await client.query({
        query: gql`
            query home($loadShotlists: Boolean!, $loadTemplates: Boolean!){
                shotlists @include(if: $loadShotlists){
                    personal {
                        id
                        name
                        sceneCount
                        shotCount
                        editedAt
                        owner {
                            name
                            email
                        }
                    }
                    shared {
                        id
                        name
                        sceneCount
                        shotCount
                        editedAt
                        owner {
                            name
                            email
                        }
                    }
                }
                templates @include(if: $loadTemplates){
                    id
                    name
                    shotAttributeCount
                    sceneAttributeCount
                    owner {
                        name
                        email
                    }
                }
            }`,
        variables: conf,
        fetchPolicy: "no-cache"
    })

    if(result.errors){
        console.error('Dashboard data fetch errors:', result.errors)
    }

    //AI generated - ensure data is always an object so consumers can safely read partial data
    return {
        ...result,
        data: result.data ?? ({} as Query),
    }
}
