import { UseFormReturn } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

/**
 * React Hook Form utilities and helpers.
 */

/**
 * Create a form resolver for a Zod schema.
 *
 * @param schema - The Zod schema to use for validation
 * @returns A resolver function for react-hook-form
 */
export function createFormResolver<T extends z.ZodType>(schema: T) {
  return zodResolver(schema);
}

/**
 * Helper to get form field error message.
 *
 * @param form - The form instance from react-hook-form
 * @param fieldName - The name of the field
 * @returns The error message, or undefined if no error
 */
export function getFieldError<T extends Record<string, unknown>>(
  form: UseFormReturn<T>,
  fieldName: keyof T
): string | undefined {
  const error = form.formState.errors[fieldName];
  return error?.message as string | undefined;
}

