import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

/**
 * Get a user by their email address.
 *
 * @param email - The user's email address
 * @returns The user document, or null if not found
 */
export const getUserByEmail = query({
  args: { email: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("users")
      .withIndex("by_email", (q) => q.eq("email", args.email))
      .first();
  },
});

/**
 * Get a user by their ID.
 *
 * @param userId - The user's ID
 * @returns The user document, or null if not found
 */
export const getUserById = query({
  args: { userId: v.id("users") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.userId);
  },
});

/**
 * Create a new user.
 *
 * @param email - The user's email address
 * @param name - Optional user name
 * @param image - Optional user image URL
 * @returns The created user document
 */
export const createUser = mutation({
  args: {
    email: v.string(),
    name: v.optional(v.string()),
    image: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const now = Date.now();
    return await ctx.db.insert("users", {
      email: args.email,
      name: args.name,
      image: args.image,
      createdAt: now,
      updatedAt: now,
    });
  },
});

/**
 * Update an existing user.
 *
 * @param userId - The user's ID
 * @param updates - Partial user data to update
 * @returns The updated user document
 */
export const updateUser = mutation({
  args: {
    userId: v.id("users"),
    name: v.optional(v.string()),
    image: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const { userId, ...updates } = args;
    const existing = await ctx.db.get(userId);
    if (!existing) {
      throw new Error("User not found");
    }
    await ctx.db.patch(userId, {
      ...updates,
      updatedAt: Date.now(),
    });
    return await ctx.db.get(userId);
  },
});

