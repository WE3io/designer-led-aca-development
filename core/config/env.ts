/**
 * Environment variable validation and configuration.
 * This file is in a protected zone - changes require engineer approval.
 */

import { z } from "zod";

const envSchema = z.object({
  NEXTAUTH_URL: z.string().url(),
  NEXTAUTH_SECRET: z.string().min(1),
  NEXT_PUBLIC_CONVEX_URL: z.string().url(),
  CONVEX_DEPLOY_KEY: z.string().optional(),
  OPENAI_API_KEY: z.string().optional(),
});

export type Env = z.infer<typeof envSchema>;

/**
 * Validated environment variables.
 * Throws an error if required environment variables are missing or invalid.
 */
export function getEnv(): Env {
  try {
    return envSchema.parse({
      NEXTAUTH_URL: process.env.NEXTAUTH_URL,
      NEXTAUTH_SECRET: process.env.NEXTAUTH_SECRET,
      NEXT_PUBLIC_CONVEX_URL: process.env.NEXT_PUBLIC_CONVEX_URL,
      CONVEX_DEPLOY_KEY: process.env.CONVEX_DEPLOY_KEY,
      OPENAI_API_KEY: process.env.OPENAI_API_KEY,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      throw new Error(
        `Invalid environment variables: ${error.errors.map((e) => e.path.join(".")).join(", ")}`
      );
    }
    throw error;
  }
}

