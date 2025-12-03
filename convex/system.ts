/**
 * System-level Convex functions.
 * This file is in a protected zone - changes require engineer approval.
 */

import { query } from "./_generated/server";

/**
 * Health check query for monitoring system status.
 *
 * @returns System health status
 */
export const healthCheck = query({
  args: {},
  handler: async () => {
    return {
      status: "healthy",
      timestamp: Date.now(),
    };
  },
});

