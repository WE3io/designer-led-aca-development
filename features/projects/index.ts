/**
 * Barrel exports for the projects feature.
 * This allows easier imports: import { ProjectList, ProjectForm } from "@/features/projects"
 */

export { ProjectList } from "./components/ProjectList";
export { ProjectCard } from "./components/ProjectCard";
export { ProjectForm } from "./components/ProjectForm";
export { ProjectFilters } from "./components/ProjectFilters";
export { useProjects } from "./hooks/useProjects";
export { useProjectMutations } from "./hooks/useProjectMutations";

