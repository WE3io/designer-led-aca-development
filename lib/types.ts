/**
 * Shared TypeScript types used across the application.
 */

export type ProjectStatus = "draft" | "in-progress" | "completed" | "archived";

export interface Project {
  _id: string;
  _creationTime: number;
  title: string;
  description?: string;
  status: ProjectStatus;
  ownerId: string;
  createdAt: number;
  updatedAt: number;
}

export interface User {
  _id: string;
  _creationTime: number;
  email: string;
  name?: string;
  image?: string;
  createdAt: number;
  updatedAt: number;
}

