"use client";

/**
 * Hook for AI chat functionality.
 * This hook wraps AI API calls or Convex actions.
 */

export function useChat() {
  const sendMessage = async (message: string): Promise<string> => {
    // TODO: Implement with Vercel AI SDK or Convex action
    // For now, return a placeholder response
    return `AI Response to: ${message}`;
  };

  return { sendMessage };
}

