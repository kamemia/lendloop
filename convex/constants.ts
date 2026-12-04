import { v, Infer } from "convex/values";

export const conditionValidator = v.union(
  v.literal("new"),
  v.literal("like_new"),
  v.literal("good"),
  v.literal("fair"),
  v.literal("worn"),
);

export const categoryValidator = v.union(
  v.literal("power_tools"),
  v.literal("hand_tools"),
  v.literal("garden"),
  v.literal("kitchen"),
  v.literal("camping"),
  v.literal("cleaning"),
  v.literal("painting"),
  v.literal("cycling"),
  v.literal("other"),
);

export const loanStatusValidator = v.union(
  v.literal("pending"),
  v.literal("requested"),
  v.literal("approved"),
  v.literal("declined"),
  v.literal("cancelled"),
  v.literal("returned"),
);

export type Condition = Infer<typeof conditionValidator>;
export type Category = Infer<typeof categoryValidator>;
export type LoanStatus = Infer<typeof loanStatusValidator>;

export const CONDITIONS: { value: Condition; label: string }[] = [
  { value: "new", label: "New" },
  { value: "like_new", label: "Like new" },
  { value: "good", label: "Good" },
  { value: "fair", label: "Fair" },
  { value: "worn", label: "Worn" },
];

export const CATEGORIES: { value: Category; label: string }[] = [
  { value: "power_tools", label: "Power tools" },
  { value: "hand_tools", label: "Hand tools" },
  { value: "garden", label: "Garden" },
  { value: "kitchen", label: "Kitchen" },
  { value: "camping", label: "Camping" },
  { value: "cleaning", label: "Cleaning" },
  { value: "painting", label: "Painting" },
  { value: "cycling", label: "Cycling" },
  { value: "other", label: "Other" },
];

export const getLabel = <T extends { value: string; label: string }>(
  list: T[],
  value: string,
) => list.find((i) => i.value === value)?.label ?? value;