//AI refactored - template data loading moved into an async server component with the query colocated here; errors now render ErrorDisplay instead of ErrorPage
import gql from "graphql-tag"
import { Query } from "../../../../../../lib/graphql/generated"
import { ApolloQueryResult } from "@/utility/ApolloTypes"
import { getServerIdToken, makeServerClient } from "@/wrapper/ApolloServer"
import ErrorDisplay from "@/components/app/feedback/errorDisplay/errorDisplay"
import { ShotlyErrorCode } from "@/utility/Types"
import { uuidRegex } from "@/utility/Utils"
import TemplateEditor from "./templateEditor"

async function fetchTemplateData(id: string): Promise<ApolloQueryResult<Query>> {
    const token = await getServerIdToken()
    const client = makeServerClient(token)

    return client.query({
        query: gql`
            query template($id: String!){
                template(id: $id) {
                    id
                    name
                    shotAttributes {
                        id
                        name
                        position

                        ... on ShotSingleSelectAttributeTemplateDTO {
                            options {
                                id
                                name
                            }
                        }

                        ... on ShotMultiSelectAttributeTemplateDTO {
                            options {
                                id
                                name
                            }
                        }
                    }
                    sceneAttributes {
                        id
                        name
                        position

                        ... on SceneSingleSelectAttributeTemplateDTO {
                            options {
                                id
                                name
                            }
                        }

                        ... on SceneMultiSelectAttributeTemplateDTO {
                            options {
                                id
                                name
                            }
                        }
                    }
                }
            }`,
        variables: { id },
        fetchPolicy: "no-cache"
    })
}

export default async function TemplateContent({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params

    if (!uuidRegex.test(id)) {
        return (
            <ErrorDisplay
                title="404"
                description="Sorry, we could not find the Template you were looking for. Please check the URL or return to the Dashboard."
            />
        )
    }

    const result = await fetchTemplateData(id)
    const template = result.data?.template

    if (result.errors) {
        console.error(result.errors)

        switch (result.errors[0]?.extensions?.code as ShotlyErrorCode) {
            case ShotlyErrorCode.NOT_FOUND:
                return (
                    <ErrorDisplay
                        title="404"
                        description="Sorry, we could not find the Template you were looking for. Please check the URL or return to the Dashboard."
                    />
                )
            case ShotlyErrorCode.WRITE_NOT_ALLOWED:
            case ShotlyErrorCode.READ_NOT_ALLOWED:
                return (
                    <ErrorDisplay
                        title="405"
                        description="Sorry, you are not allowed to access this Template. Please check the URL or return to the Dashboard."
                    />
                )
            default:
                return (
                    <ErrorDisplay
                        title="Template could not be loaded"
                        description={result.errors.map(e => e.message).join(", ") || "Unknown error"}
                    />
                )
        }
    }

    if (!template) {
        return (
            <ErrorDisplay
                title="404"
                description="Sorry, we could not find the Template you were looking for. Please check the URL or return to the Dashboard."
            />
        )
    }

    return <TemplateEditor id={id} initialTemplate={template}/>
}
