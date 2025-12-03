import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

/**
 * Get all projects for a specific owner.
 *
 * @param ownerId - The ID of the project owner
 * @returns Array of project documents
 */
export const getProjectsByOwner = query({
  args: { ownerId: v.id("users") },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("projects")
      .withIndex("by_owner", (q) => q.eq("ownerId", args.ownerId))
      .collect();
  },
});

/**
 * Get projects filtered by status.
 *
 * @param status - The project status to filter by
 * @param ownerId - Optional owner ID to filter by
 * @returns Array of project documents matching the criteria
 */
export const getProjectsByStatus = query({
  args: {
    status: v.union(
      v.literal("draft"),
      v.literal("in-progress"),
      v.literal("completed"),
      v.literal("archived")
    ),
    ownerId: v.optional(v.id("users")),
  },
  handler: async (ctx, args) => {
    let query = ctx.db
      .query("projects")
      .withIndex("by_status", (q) => q.eq("status", args.status));

    const projects = await query.collect();

    if (args.ownerId) {
      return projects.filter((p) => p.ownerId === args.ownerId);
    }

    return projects;
  },
});

/**
 * Get a single project by ID.
 *
 * @param projectId - The project ID
 * @returns The project document, or null if not found
 */
export const getProjectById = query({
  args: { projectId: v.id("projects") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.projectId);
  },
});

/**
 * Create a new project.
 *
 * @param title - Project title
 * @param description - Optional project description
 * @param status - Project status (defaults to "draft")
 * @param ownerId - ID of the project owner
 * @returns The created project document
 */
export const createProject = mutation({
  args: {
    title: v.string(),
    description: v.optional(v.string()),
    status: v.optional(
      v.union(
        v.literal("draft"),
        v.literal("in-progress"),
        v.literal("completed"),
        v.literal("archived")
      )
    ),
    ownerId: v.id("users"),
  },
  handler: async (ctx, args) => {
    const now = Date.now();
    return await ctx.db.insert("projects", {
      title: args.title,
      description: args.description,
      status: args.status ?? "draft",
      ownerId: args.ownerId,
      createdAt: now,
      updatedAt: now,
    });
  },
});

/**
 * Update an existing project.
 *
 * @param projectId - The project ID
 * @param updates - Partial project data to update
 * @returns The updated project document
 */
export const updateProject = mutation({
  args: {
    projectId: v.id("projects"),
    title: v.optional(v.string()),
    description: v.optional(v.string()),
    status: v.optional(
      v.union(
        v.literal("draft"),
        v.literal("in-progress"),
        v.literal("completed"),
        v.literal("archived")
      )
    ),
  },
  handler: async (ctx, args) => {
    const { projectId, ...updates } = args;
    const existing = await ctx.db.get(projectId);
    if (!existing) {
      throw new Error("Project not found");
    }
    await ctx.db.patch(projectId, {
      ...updates,
      updatedAt: Date.now(),
    });
    return await ctx.db.get(projectId);
  },
});

/**
 * Delete a project.
 *
 * @param projectId - The project ID to delete
 */
export const deleteProject = mutation({
  args: { projectId: v.id("projects") },
  handler: async (ctx, args) => {
    const existing = await ctx.db.get(args.projectId);
    if (!existing) {
      throw new Error("Project not found");
    }
    await ctx.db.delete(args.projectId);
  },
});

