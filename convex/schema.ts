import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

/**
 * Database schema definition.
 * All tables and their field types are defined here.
 */
export default defineSchema({
  users: defineTable({
    email: v.string(),
    name: v.optional(v.string()),
    image: v.optional(v.string()),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_email", ["email"])
    .index("by_created_at", ["createdAt"]),

  projects: defineTable({
    title: v.string(),
    description: v.optional(v.string()),
    status: v.union(
      v.literal("draft"),
      v.literal("in-progress"),
      v.literal("completed"),
      v.literal("archived")
    ),
    ownerId: v.id("users"),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_owner", ["ownerId"])
    .index("by_status", ["status"])
    .index("by_created_at", ["createdAt"]),
});

