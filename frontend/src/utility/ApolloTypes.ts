//AI generated - Apollo Client 4 removed the errors field and narrowed data types; keep the existing app state shape compatible
import type {ErrorLike} from "@apollo/client";

export type ApolloQueryResult<TData> = {
    data: TData;
    loading: boolean;
    networkStatus: number;
    error?: ErrorLike;
    errors?: readonly any[];
    partial?: boolean;
    [key: string]: any;
};
