import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ProjectCard } from "@/features/projects/components/ProjectCard";
import type { Project } from "@/lib/types";

describe("ProjectCard", () => {
  const mockProject: Project = {
    _id: "test-id" as any,
    _creationTime: Date.now(),
    title: "Test Project",
    description: "Test Description",
    status: "in-progress",
    ownerId: "owner-id" as any,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };

  it("renders project title", () => {
    render(<ProjectCard project={mockProject} />);
    expect(screen.getByText("Test Project")).toBeInTheDocument();
  });

  it("renders project description", () => {
    render(<ProjectCard project={mockProject} />);
    expect(screen.getByText("Test Description")).toBeInTheDocument();
  });

  it("renders status badge", () => {
    render(<ProjectCard project={mockProject} />);
    expect(screen.getByText("in-progress")).toBeInTheDocument();
  });
});

