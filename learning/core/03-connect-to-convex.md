# Connect to Convex

## Objectives

By the end of this module, you will:
- Understand how Convex works
- Create queries and mutations
- Use hooks to fetch data
- Display data in components

## Understanding Convex

Convex is a backend-as-a-service that provides:
- Real-time database
- Server functions (queries and mutations)
- Automatic type generation
- Real-time subscriptions

## Architecture Pattern

```
UI Component → Domain Hook → Convex Query/Mutation → Database
```

**Important**: Never call Convex directly from UI components. Always use hooks.

## Step 1: Understanding the Schema

Look at `convex/schema.ts`:
- Tables are defined with `defineTable`
- Fields have types (v.string(), v.number(), etc.)
- Indexes are defined for efficient queries

## Step 2: Understanding Queries

Look at `convex/projects.ts`:
- Queries use `query()` function
- They're read-only operations
- They return data synchronously

Example:
```typescript
export const getProjectsByOwner = query({
  args: { ownerId: v.id("users") },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("projects")
      .withIndex("by_owner", (q) => q.eq("ownerId", args.ownerId))
      .collect();
  },
});
```

## Step 3: Understanding Mutations

Mutations modify data:
- Use `mutation()` function
- Can insert, update, or delete
- Return the modified document

Example:
```typescript
export const createProject = mutation({
  args: {
    title: v.string(),
    ownerId: v.id("users"),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("projects", {
      title: args.title,
      ownerId: args.ownerId,
      // ... other fields
    });
  },
});
```

## Step 4: Using Hooks

Look at `features/projects/hooks/useProjects.ts`:
- Hooks wrap Convex queries
- Use `useQuery()` from `convex/react`
- Automatically handle loading states

Example:
```typescript
export function useProjects(ownerId: Id<"users">) {
  return useQuery(api.projects.getProjectsByOwner, { ownerId });
}
```

## Step 5: Using Hooks in Components

In a component:
```tsx
"use client";

import { useProjects } from "@/features/projects/hooks/useProjects";

export function ProjectList({ ownerId }: { ownerId: Id<"users"> }) {
  const projects = useProjects(ownerId);

  if (projects === undefined) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      {projects.map((project) => (
        <div key={project._id}>{project.title}</div>
      ))}
    </div>
  );
}
```

## CORE-TASK-03

Find `CORE-TASK-03` comments in the codebase:
- Located in `features/projects/components/ProjectList.tsx`
- Instructions for fetching and displaying projects
- Use this as a template for your own tasks

## Key Concepts

### Loading States

Convex queries return `undefined` while loading:
```tsx
if (projects === undefined) {
  return <div>Loading...</div>;
}
```

### Type Safety

Convex generates types automatically:
- Import from `@/convex/_generated/api`
- Use `Id<"table">` for IDs
- Types are updated when you run `convex:typegen`

### Real-time Updates

Convex automatically updates components when data changes:
- No need to manually refresh
- Changes propagate instantly
- Works across multiple browser tabs

## Practice Tasks

1. Create a query to fetch all users
2. Create a mutation to update a user
3. Create a hook wrapping your query
4. Use the hook in a component

## ACA Tips

### With Cursor
- Ask: "Create a query to fetch projects by status"
- Cursor will understand the Convex pattern

### With Claude
- Describe: "I need a mutation to create a new project with title and description"
- Claude will generate the mutation code

## Next Steps

- Practice creating queries and mutations
- Build components that use hooks
- Move to [04-forms-and-validation.md](04-forms-and-validation.md)

