//AI refactored - shared shotlist query document extracted so the server loader and client refresh use the same query
import gql from "graphql-tag"

export const SHOTLIST_QUERY = gql`
    query shotlist($id: String!){
        shotlist(id: $id){
            id
            name
            archived
            scenes{
                id
                position
                attributes{
                    id
                    definition{
                        id,
                        name,
                        position,
                    }

                    ... on SceneSingleSelectAttributeDTO{
                        singleSelectValue{id,name}
                    }

                    ... on SceneMultiSelectAttributeDTO{
                        multiSelectValue{id,name}
                    }
                    ... on SceneTextAttributeDTO{
                        textValue
                    }
                }
                shotCount
            }
            sceneAttributeDefinitions{
                id
                name
                position
            }
            shotAttributeDefinitions{
                id
                name
                position
            }
            owner {
                id
                tier
                shotlistCount
            }
            collaborations {
                user {
                    id
                }
                collaborationType
            }
        }
        shotlistCollaborationType(shotlistId: $id)
    }`
