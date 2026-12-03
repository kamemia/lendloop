"use client"
import { useQuery, useConvexAuth } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { CreateToolDialog } from "./createListing";
import { DataTable } from "../../components/data-table";
import { columns } from "./columns";

export default function MyListings() {
    const myListings = useQuery(api.tools.myTools);

    return (
        <main className="px-2 bg-white">
            <div className="flex justify-end gap-4 p-4">
                <CreateToolDialog />
            </div>
            <div className="flex flex-col flex-1 gap-4 p-4">
                <DataTable data={myListings ?? []} columns={columns} />
            </div>
        </main>
    )
}