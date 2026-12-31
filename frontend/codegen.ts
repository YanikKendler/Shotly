import type { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
    schema: 'http://localhost:8080/graphql/',
    documents: ['src/**/*.tsx'],
    generates: {
        //AI generated - generate schema types separately because typescript-operations also emits used enum/input declarations, which caused duplicates when both plugins shared one file
        './lib/graphql/generated-schema.ts': {
            plugins: [
                'typescript',
            ],
        },
        './lib/graphql/generated.ts': {
            plugins: [
                'typescript-operations',
                'typescript-react-apollo',
                //AI generated - keep all existing imports from generated.ts working by re-exporting schema types
                {
                    add: {
                        content: "export * from './generated-schema';",
                        placement: 'append',
                    },
                },
            ],
            config: {
                withHooks: true,
                withHOC: false,
                withComponent: false,
                reactApolloVersion: 3,
                //AI generated - import schema types from the dedicated schema file instead of regenerating duplicate declarations
                importSchemaTypesFrom: './lib/graphql/generated-schema',
                //AI generated - route generated Apollo Client 3 style imports through the Apollo Client 4 compatibility layer
                apolloReactCommonImportFrom: './ApolloCompat',
                apolloReactHooksImportFrom: './ApolloCompat',
            },
        },
        //AI generated - generate Apollo InMemoryCache possibleTypes from the schema
        './lib/graphql/possibleTypes.ts': {
            plugins: ['./lib/graphql/possibleTypesPlugin.cjs'],
        },
    },
};

export default config;
