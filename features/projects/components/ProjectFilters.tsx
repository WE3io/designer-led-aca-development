"use client";

/**
 * PATTERN: filter-panel
 *
 * Project filter component for filtering projects by status.
 * This component demonstrates the filter-panel pattern for semantic search.
 */

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import type { ProjectStatus } from "@/lib/types";

interface ProjectFiltersProps {
  onFilterChange: (status: ProjectStatus | "all") => void;
}

export function ProjectFilters({ onFilterChange }: ProjectFiltersProps) {
  const [selectedStatus, setSelectedStatus] = useState<string>("all");

  const handleStatusChange = (value: string) => {
    setSelectedStatus(value);
    onFilterChange(value as ProjectStatus | "all");
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Filters</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Select value={selectedStatus} onValueChange={handleStatusChange}>
            <SelectTrigger>
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Projects</SelectItem>
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="in-progress">In Progress</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="archived">Archived</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button
          variant="outline"
          className="w-full"
          onClick={() => {
            setSelectedStatus("all");
            onFilterChange("all");
          }}
        >
          Clear Filters
        </Button>
      </CardContent>
    </Card>
  );
}

