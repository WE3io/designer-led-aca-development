"use client";

import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";
import type { ProjectFormData } from "@/lib/validation";

/**
 * Hook for project mutations (create, update, delete).
 * This hook wraps Convex mutations - UI components should use this instead of calling Convex directly.
 */
export function useProjectMutations() {
  const createProject = useMutation(api.projects.createProject);
  const updateProject = useMutation(api.projects.updateProject);
  const deleteProject = useMutation(api.projects.deleteProject);

  return {
    createProject: async (data: ProjectFormData & { ownerId: Id<"users"> }) => {
      return await createProject({
        title: data.title,
        description: data.description,
        status: data.status,
        ownerId: data.ownerId,
      });
    },
    updateProject: async (
      projectId: Id<"projects">,
      data: Partial<ProjectFormData>
    ) => {
      return await updateProject({
        projectId,
        ...data,
      });
    },
    deleteProject: async (projectId: Id<"projects">) => {
      return await deleteProject({ projectId });
    },
  };
}

