"use client"

import { createColumnHelper } from "@tanstack/react-table"
import { type DataTableFeatures } from "../../components/data-table-features"

export type Listing = {
    _id: string
    name: string
    description: string
    category: string
    condition: string
}
const columnHelper = createColumnHelper<DataTableFeatures, Listing>()

export const columns = columnHelper.columns([
    columnHelper.accessor("name", {
        header: "Name",
    }),
    columnHelper.accessor("description", {
        header: "Description",
    }),
    columnHelper.accessor("category", {
        header: "Category",
    }),
    columnHelper.accessor("condition", {
        header: "Condition",
    })
])