import { query, internalMutation } from "./_generated/server";

export const get = query({
    args: {},
    handler: async (ctx) => {
        const tools = await ctx.db.query("tools").collect();
        return tools;
    },
});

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
        name,
        category,
        condition: "good",
        description: "Sample listing",
        available: true,
      });
    }
  },
});