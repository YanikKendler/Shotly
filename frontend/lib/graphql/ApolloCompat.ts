//AI generated - compatibility layer so Apollo Client 3 style codegen output can run against Apollo Client 4
import * as ApolloReact from '@apollo/client/react';
import type { DocumentNode, ErrorLike } from '@apollo/client';

//AI generated - keep the runtime skipToken value while avoiding non-object union narrowing errors in generated suspense hooks
export const skipToken: any = Symbol.for('apollo.skipToken');
export type SkipToken = never;

export type QueryHookOptions<TData = any, TVariables = any> = {
    variables?: TVariables;
    skip?: boolean;
    [key: string]: any;
};

export type LazyQueryHookOptions<TData = any, TVariables = any> = QueryHookOptions<TData, TVariables>;

export type SuspenseQueryHookOptions<TData = any, TVariables = any> = QueryHookOptions<TData, TVariables>;

export type MutationHookOptions<TData = any, TVariables = any> = {
    variables?: TVariables;
    [key: string]: any;
};

export type SubscriptionHookOptions<TData = any, TVariables = any> = {
    variables?: TVariables;
    [key: string]: any;
};

export type QueryResult<TData = any, TVariables = any> = {
    data: TData;
    loading: boolean;
    networkStatus: number;
    error?: ErrorLike;
    errors?: readonly any[];
    called?: boolean;
    previousData?: TData;
    variables?: TVariables;
    client?: any;
    fetchMore: (...args: any[]) => any;
    refetch: (...args: any[]) => any;
    startPolling: (...args: any[]) => any;
    stopPolling: (...args: any[]) => any;
    subscribeToMore: (...args: any[]) => any;
    [key: string]: any;
};

export type LazyQueryExecFunction<TData = any, TVariables = any> = (options?: any) => Promise<QueryResult<TData, TVariables>>;
export type LazyQueryResultTuple<TData = any, TVariables = any> = [LazyQueryExecFunction<TData, TVariables>, QueryResult<TData, TVariables>];

export type UseSuspenseQueryResult<TData = any, TVariables = any> = QueryResult<TData, TVariables>;

export type MutationFunction<TData = any, TVariables = any> = (options?: any) => Promise<any>;

export type MutationResult<TData = any> = {
    data?: TData | null;
    loading: boolean;
    error?: ErrorLike;
    errors?: readonly any[];
    called?: boolean;
    client?: any;
    reset?: () => void;
    [key: string]: any;
};

export type MutationTuple<TData = any, TVariables = any> = [MutationFunction<TData, TVariables>, MutationResult<TData>];

export type BaseMutationOptions<TData = any, TVariables = any> = MutationHookOptions<TData, TVariables> & {
    mutation?: DocumentNode;
    [key: string]: any;
};

export type SubscriptionResult<TData = any, TVariables = any> = {
    data?: TData;
    loading: boolean;
    error?: ErrorLike;
    errors?: readonly any[];
    variables?: TVariables;
    [key: string]: any;
};

export function useQuery<TData = any, TVariables = any>(
    query: DocumentNode,
    options?: QueryHookOptions<TData, TVariables> | SkipToken,
): QueryResult<TData, TVariables> {
    return (ApolloReact.useQuery as any)(query, options) as QueryResult<TData, TVariables>;
}

export function useLazyQuery<TData = any, TVariables = any>(
    query: DocumentNode,
    options?: LazyQueryHookOptions<TData, TVariables>,
): LazyQueryResultTuple<TData, TVariables> {
    return (ApolloReact.useLazyQuery as any)(query, options) as LazyQueryResultTuple<TData, TVariables>;
}

export function useSuspenseQuery<TData = any, TVariables = any>(
    query: DocumentNode,
    options?: SuspenseQueryHookOptions<TData, TVariables> | SkipToken,
): UseSuspenseQueryResult<TData, TVariables> {
    return (ApolloReact.useSuspenseQuery as any)(query, options) as UseSuspenseQueryResult<TData, TVariables>;
}

export function useMutation<TData = any, TVariables = any>(
    mutation: DocumentNode,
    options?: MutationHookOptions<TData, TVariables>,
): MutationTuple<TData, TVariables> {
    return (ApolloReact.useMutation as any)(mutation, options) as MutationTuple<TData, TVariables>;
}

export function useSubscription<TData = any, TVariables = any>(
    subscription: DocumentNode,
    options?: SubscriptionHookOptions<TData, TVariables>,
): SubscriptionResult<TData, TVariables> {
    return (ApolloReact.useSubscription as any)(subscription, options) as SubscriptionResult<TData, TVariables>;
}
