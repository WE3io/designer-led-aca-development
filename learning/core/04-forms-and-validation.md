# Forms and Validation

## Objectives

By the end of this module, you will:
- Build forms with React Hook Form
- Add Zod validation
- Handle form submission
- Display validation errors

## Understanding the Stack

- **React Hook Form**: Manages form state
- **Zod**: Schema validation
- **@hookform/resolvers**: Connects Zod to React Hook Form
- **shadcn/ui Form**: Pre-built form components

## Step 1: Define Validation Schema

In `lib/validation.ts`, define your schema:

```typescript
import { z } from "zod";

export const projectFormSchema = z.object({
  title: z.string().min(1, "Title is required").max(200, "Title too long"),
  description: z.string().max(1000, "Description too long").optional(),
  status: z.enum(["draft", "in-progress", "completed", "archived"]).optional(),
});

export type ProjectFormData = z.infer<typeof projectFormSchema>;
```

## Step 2: Set Up the Form

Use `useForm` with Zod resolver:

```tsx
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { projectFormSchema, type ProjectFormData } from "@/lib/validation";

export function ProjectForm() {
  const form = useForm<ProjectFormData>({
    resolver: zodResolver(projectFormSchema),
    defaultValues: {
      title: "",
      description: "",
      status: "draft",
    },
  });

  async function onSubmit(data: ProjectFormData) {
    console.log(data);
    // Handle submission
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        {/* Form fields */}
      </form>
    </Form>
  );
}
```

## Step 3: Add Form Fields

Use `FormField` for each input:

```tsx
<FormField
  control={form.control}
  name="title"
  render={({ field }) => (
    <FormItem>
      <FormLabel>Title</FormLabel>
      <FormControl>
        <Input placeholder="Project title" {...field} />
      </FormControl>
      <FormDescription>Enter a descriptive title</FormDescription>
      <FormMessage />
    </FormItem>
  )}
/>
```

## Step 4: Handle Submission

Connect to your mutation:

```tsx
const { createProject } = useProjectMutations();

async function onSubmit(data: ProjectFormData) {
  try {
    await createProject({ ...data, ownerId });
    form.reset();
    // Show success message
  } catch (error) {
    // Handle error
  }
}
```

## CORE-TASK-04

Find `CORE-TASK-04` comments in:
- `features/projects/components/ProjectForm.tsx`
- Complete instructions for building a form
- Includes validation and submission

## Key Concepts

### Form State

React Hook Form manages:
- Field values
- Validation errors
- Dirty/touched states
- Submission state

### Validation

Zod provides:
- Type-safe schemas
- Runtime validation
- Error messages
- Type inference

### Error Display

`FormMessage` automatically shows errors:
- Based on field name
- Uses Zod error messages
- Styled consistently

## Pattern Example

See `components/examples/form-with-validation.tsx` for a complete example:
- Form setup
- Multiple fields
- Validation
- Submission handling

## Practice Tasks

1. Create a form with 3 fields
2. Add validation rules
3. Handle form submission
4. Display success/error messages

## ACA Tips

### With Cursor
- Ask: "Add a description field to the project form with max 500 characters"
- Cursor will add the field and validation

### With Copilot
- Start typing `<FormField` and Copilot will suggest the pattern
- Tab to complete the field structure

### With Claude
- Describe: "Create a form for user profile with name, email, and bio fields"
- Claude will generate the complete form

## Common Patterns

### Select Fields
```tsx
<FormField
  control={form.control}
  name="status"
  render={({ field }) => (
    <FormItem>
      <Select onValueChange={field.onChange} defaultValue={field.value}>
        <FormControl>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
        </FormControl>
        <SelectContent>
          <SelectItem value="draft">Draft</SelectItem>
          <SelectItem value="active">Active</SelectItem>
        </SelectContent>
      </Select>
    </FormItem>
  )}
/>
```

### Conditional Fields
```tsx
{form.watch("type") === "premium" && (
  <FormField name="premiumFeature" ... />
)}
```

## Next Steps

- Build a complete form
- Practice validation patterns
- Move to [05-ui-refactoring-and-bugfixing.md](05-ui-refactoring-and-bugfixing.md)

