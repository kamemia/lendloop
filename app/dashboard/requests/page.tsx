"use client"
import { useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { DataTable } from "../../components/data-table";
import { columns } from "./columns";


export default function MyRequests() {
    return (
        <main className="px-2 bg-white">
            <div className="flex flex-col flex-1 gap-4 p-4">
                <DataTable columns={columns} data={[]} />
            </div>
        </main>
    )
};