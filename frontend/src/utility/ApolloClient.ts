//AI generated - compatibility wrapper restoring Apollo Client 3 result fields (errors, loading, networkStatus) used across the app
import {useMemo} from "react";
import type {ApolloClient as BaseApolloClient} from "@apollo/client";
import {useApolloClient as useBaseApolloClient} from "@apollo/client/react";
import type {ApolloQueryResult} from "@/utility/ApolloTypes";

export type AppApolloClient = Omit<BaseApolloClient, "query" | "mutate"> & {
    query<TData = any, TVariables = any>(options: any): Promise<ApolloQueryResult<TData>>;
    mutate<TData = any, TVariables = any>(options: any): Promise<ApolloQueryResult<TData>>;
};

function normalizeResult<TData>(result: any): ApolloQueryResult<TData> {
    const error = result.error;
    let errors: readonly any[] | undefined = result.errors;

    if (!errors && error) {
        if (Array.isArray((error as any).errors)) {
            errors = (error as any).errors;
        } else if (Array.isArray((error as any).graphQLErrors)) {
            errors = (error as any).graphQLErrors;
        } else {
            errors = [error];
        }
    }

    return {
        ...result,
        data: result.data as TData,
        error,
        errors,
        loading: result.loading ?? false,
        networkStatus: result.networkStatus ?? 7,
        partial: result.partial ?? false,
    };
}

export function wrapApolloClient(client: BaseApolloClient): AppApolloClient {
    return new Proxy(client, {
        get(target, prop, receiver) {
            if (prop === "query") {
                return async (options: any) => normalizeResult(await (target as any).query(options));
            }

            if (prop === "mutate") {
                return async (options: any) => normalizeResult(await (target as any).mutate(options));
            }

            const value = Reflect.get(target, prop, receiver);
            return typeof value === "function" ? value.bind(target) : value;
        },
    }) as unknown as AppApolloClient;
}

export function useApolloClient(): AppApolloClient {
    const client = useBaseApolloClient();
    return useMemo(() => wrapApolloClient(client), [client]);
}
