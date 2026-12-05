import { query, internalMutation, mutation } from "./_generated/server";
import { v } from "convex/values";
import { categoryValidator, conditionValidator } from "./constants";

export const get = query({
    args: {},
    handler: async (ctx) => {
        const tools = await ctx.db.query("tools").collect();
        return tools;
    },
});



export const create = mutation({
  args: {
    name: v.string(),
    category: categoryValidator,
    condition: conditionValidator,
    description: v.string(),
  }, 
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Not authenticated");
    }


    return await ctx.db.insert("tools", {
      ownerId: identity.subject,
      ownerName: identity.name || "",
      ownerEmail: identity.email || "",
      available: true,
      ...args,
    });
  }
})

export const myTools = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Not authenticated");
    }

    const tools = await ctx.db.query("tools").filter((q) => q.eq(q.field("ownerId"), identity.subject)).collect();
    return tools;
  }
})

export const seed = internalMutation({
  args: {},
  handler: async (ctx) => {
    const samples = [
      ["Cordless drill", "power_tools"],
      ["Hedge trimmer", "garden"],
      ["Stand mixer", "kitchen"],
      ["4-person tent", "camping"],
      ["Circular saw", "power_tools"],
      ["Pressure washer", "cleaning"],
    ] as const;

    for (const [name, category] of samples) {
      await ctx.db.insert("tools", {
        ownerId: "seed",
        ownerName: "Seed User",
        ownerEmail: "seed@mail.com",
        name,
        category,
        condition: "good",
        description: "Sample listing",
        available: true,
      });
    }
  },
});