import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { categoryValidator, conditionValidator, loanStatusValidator } from "./constants";

export default defineSchema({
  tools: defineTable({
    ownerId: v.string(),
    ownerName: v.string(),
    ownerEmail: v.string(),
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

  loans: defineTable({
    toolId: v.id("tools"),
    ownerId: v.string(),
    ownerName: v.string(),
    ownerEmail: v.string(),
    borrowerId: v.string(),
    borrowerName: v.string(),
    borrowerEmail: v.string(),
    startDate: v.number(),
    endDate: v.number(),
    status: loanStatusValidator,
  }).index("by_owner", ["ownerId"])
    .index("by_borrower", ["borrowerId"])
    .index("by_tool_and_status", ["toolId", "status"]),
});
