import { query, internalMutation, mutation } from "./_generated/server";
import { v } from "convex/values";
import { loanStatusValidator } from "./constants";


const DAY = 24 * 60 * 60 * 1000;

export const request = mutation({
    args: {
        toolId: v.id("tools"),
        startDate: v.number(),
        endDate: v.number(),
    },
    handler: async (ctx, { toolId, startDate, endDate }) => {
        const identity = await ctx.auth.getUserIdentity();
        if (!identity) {
            throw new Error("Not authenticated");
        }

        const tool = await ctx.db.get(toolId);

        if (!tool) throw new Error("Tool not found");
        if (endDate < Date.now() - DAY) throw new Error("Those dates are in the past");

        return await ctx.db.insert("loans", {
            toolId,
            ownerId: tool.ownerId,
            ownerName: tool.ownerName,
            ownerEmail: tool.ownerEmail,
            borrowerId: identity.subject,
            borrowerName: identity.name ?? "Unknown",
            borrowerEmail: identity.email ?? "Unknown",
            startDate,
            endDate,
            status: "requested",
        });
    },
})