/**
 * API client helpers and utilities.
 */

/**
 * Standard API error response structure.
 */
export interface ApiError {
  message: string;
  code?: string;
  statusCode?: number;
}

/**
 * Create a standardized error response.
 *
 * @param message - Error message
 * @param code - Optional error code
 * @param statusCode - HTTP status code
 * @returns Formatted error object
 */
export function createApiError(
  message: string,
  code?: string,
  statusCode?: number
): ApiError {
  return {
    message,
    code,
    statusCode,
  };
}

/**
 * Handle API errors consistently.
 *
 * @param error - The error to handle
 * @returns Formatted error response
 */
export function handleApiError(error: unknown): ApiError {
  if (error instanceof Error) {
    return createApiError(error.message);
  }
  return createApiError("An unexpected error occurred");
}

