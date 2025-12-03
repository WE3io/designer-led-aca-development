import { action } from "./_generated/server";
import { v } from "convex/values";

/**
 * AI Assistant Convex actions.
 * These actions handle server-side AI API calls.
 */

/**
 * Send a message to the AI assistant.
 *
 * @param message - The user's message
 * @returns The AI's response
 */
export const sendMessage = action({
  args: { message: v.string() },
  handler: async (ctx, args) => {
    // TODO: Implement with actual AI API (OpenAI, Anthropic, etc.)
    // For now, return a placeholder response
    return {
      response: `AI Response to: ${args.message}`,
      timestamp: Date.now(),
    };
  },
});

