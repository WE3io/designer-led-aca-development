import { z } from "zod";

/**
 * Zod validation schemas for form validation and type safety.
 */

export const projectStatusSchema = z.enum([
  "draft",
  "in-progress",
  "completed",
  "archived",
]);

export const projectSchema = z.object({
  title: z.string().min(1, "Title is required").max(200, "Title too long"),
  description: z.string().max(1000, "Description too long").optional(),
  status: projectStatusSchema.optional(),
});

export const projectFormSchema = projectSchema.extend({
  title: z.string().min(1, "Title is required").max(200, "Title too long"),
});

export type ProjectFormData = z.infer<typeof projectFormSchema>;

export const userProfileSchema = z.object({
  name: z.string().min(1, "Name is required").max(100, "Name too long").optional(),
  email: z.string().email("Invalid email address"),
});

export type UserProfileData = z.infer<typeof userProfileSchema>;

