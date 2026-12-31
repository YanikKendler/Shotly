"use client";

import React, {createContext} from "react"
import {ApolloQueryResult} from "@/utility/ApolloTypes"
import {Query} from "../../lib/graphql/generated"
import Utils from "@/utility/Utils"

export enum DialogStep {
    LOADING,
    PRO,
    TOUR,
    QUESTIONS
}

export const DashboardContext = createContext<{
    query: ApolloQueryResult<Query>
    setQuery: (query: ApolloQueryResult<Query>) => void,
    dialogStep: DialogStep,
    incrementDialogStep: (currentStep: DialogStep) => void,
    refreshSignal: number
}>({
    query: Utils.defaultQueryResult,
    setQuery: () => {},
    dialogStep: DialogStep.LOADING,
    incrementDialogStep: () => {},
    refreshSignal: 0
})