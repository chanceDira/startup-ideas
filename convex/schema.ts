import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

const applicationTables = {
  sites: defineTable({
    name: v.string(),
    description: v.string(),
    icon: v.string(),
    slug: v.string(),
  }),
  
  categories: defineTable({
    siteId: v.id("sites"),
    name: v.string(),
    slug: v.string(),
  }),
  
  niches: defineTable({
    categoryId: v.id("categories"),
    name: v.string(),
    slug: v.string(),
  }),
  
  insights: defineTable({
    nicheId: v.id("niches"),
    popular: v.object({
      description: v.string(),
      revenue: v.string(),
      orders: v.string(),
    }),
    rising: v.object({
      description: v.string(),
      revenue: v.string(),
      orders: v.string(),
    }),
    exploding: v.object({
      description: v.string(),
      revenue: v.string(),
      orders: v.string(),
    }),
    keywords: v.array(v.string()),
    problems: v.string(),
    opportunities: v.string(),
  }),
};

export default defineSchema({
  ...authTables,
  ...applicationTables,
});
