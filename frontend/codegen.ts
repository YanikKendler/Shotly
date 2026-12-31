import type { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
    schema: 'http://localhost:8080/graphql/',
    documents: ['src/**/*.tsx'],
    generates: {
        './lib/graphql/generated.ts': {
            plugins: [
                'typescript',
                'typescript-operations',
                'typescript-react-apollo',
            ],
            config: {
                withHooks: true,
                withHOC: false,
                withComponent: false,
                reactApolloVersion: 3,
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
