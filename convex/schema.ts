import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { categoryValidator, conditionValidator } from "./constants";

export default defineSchema({
  tools: defineTable({
    ownerId: v.string(), 
    name: v.string(),
    category: categoryValidator,
    condition: conditionValidator,
    description: v.string(), 
    available: v.boolean(),
    loanedFrom: v.optional(v.number()),
    loanedUntil: v.optional(v.number()),
  })
    .index("by_available_and_category", ["available", "category"])
    .index("by_owner", ["ownerId"]),
});