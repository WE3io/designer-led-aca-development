"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";

/**
 * Hook to fetch projects for a specific owner.
 * This hook wraps Convex queries - UI components should use this instead of calling Convex directly.
 *
 * @param ownerId - The ID of the project owner
 * @returns Array of project documents, or undefined while loading
 */
export function useProjects(ownerId: Id<"users">) {
  return useQuery(api.projects.getProjectsByOwner, { ownerId });
}

