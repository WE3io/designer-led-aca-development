"use client";

/**
 * CORE-TASK-03:
 * Instructions:
 * 1. Fetch projects from convex/projects.ts using useProjects hook
 * 2. Display projects in a table format
 * 3. Add Tailwind styling based on status (draft, in-progress, completed, archived)
 * 4. Include edit and delete actions for each project
 */

import { useProjects } from "../hooks/useProjects";
import { ProjectCard } from "./ProjectCard";
import type { Id } from "@/convex/_generated/dataModel";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/ui-helpers";

interface ProjectListProps {
  ownerId: Id<"users">;
}

export function ProjectList({ ownerId }: ProjectListProps) {
  const projects = useProjects(ownerId);

  if (projects === undefined) {
    return <div>Loading projects...</div>;
  }

  if (projects.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Projects</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">No projects found.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project._id} project={project} />
        ))}
      </div>
    </div>
  );
}

