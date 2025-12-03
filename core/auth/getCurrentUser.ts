import { getServerSession } from "next-auth";
import { authOptions } from "./config";

/**
 * Get the current authenticated user.
 * This is the single auth helper that all components should use.
 *
 * @returns The current user session, or null if not authenticated
 *
 * @example
 * ```tsx
 * const user = await getCurrentUser();
 * if (!user) {
 *   redirect("/auth/signin");
 * }
 * ```
 */
export async function getCurrentUser() {
  const session = await getServerSession(authOptions);
  return session?.user ?? null;
}

