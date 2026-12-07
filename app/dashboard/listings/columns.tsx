"use client"

import { createColumnHelper } from "@tanstack/react-table"
import { type DataTableFeatures } from "../../components/data-table-features"
import { CATEGORIES, CONDITIONS, getLabel } from "../../../convex/constants"
import { Badge } from "@/components/ui/badge"

export type Listing = {
    _id: string
    name: string
    description: string
    category: string
    condition: string
    available: boolean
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
        cell: (info) => getLabel(CATEGORIES, info.getValue()),
    }),
    columnHelper.accessor("condition", {
        header: "Condition",
        cell: (info) => getLabel(CONDITIONS, info.getValue()),
    }),
    columnHelper.accessor("available", {
        header: "Status",
        cell: (info) =>
            info.getValue() ? (
                <Badge className="bg-green-400 text-white" variant="secondary">
                    Available
                </Badge>
            ) : (
                <Badge variant="secondary">On loan</Badge>
            ),
    }),
])