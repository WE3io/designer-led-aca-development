"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/ui-helpers";
import type { Project } from "@/lib/types";
import { useProjectMutations } from "../hooks/useProjectMutations";
import { Trash2, Edit } from "lucide-react";

interface ProjectCardProps {
  project: Project;
}

const statusColors: Record<Project["status"], string> = {
  draft: "bg-gray-100 text-gray-800",
  "in-progress": "bg-blue-100 text-blue-800",
  completed: "bg-green-100 text-green-800",
  archived: "bg-gray-200 text-gray-600",
};

export function ProjectCard({ project }: ProjectCardProps) {
  const { deleteProject } = useProjectMutations();

  const handleDelete = async () => {
    if (confirm("Are you sure you want to delete this project?")) {
      await deleteProject(project._id as any);
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <CardTitle className="text-lg">{project.title}</CardTitle>
          <Badge
            className={cn(
              "text-xs",
              statusColors[project.status] || statusColors.draft
            )}
          >
            {project.status}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        {project.description && (
          <p className="text-sm text-muted-foreground mb-4">
            {project.description}
          </p>
        )}
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Edit className="h-4 w-4 mr-2" />
            Edit
          </Button>
          <Button variant="destructive" size="sm" onClick={handleDelete}>
            <Trash2 className="h-4 w-4 mr-2" />
            Delete
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

