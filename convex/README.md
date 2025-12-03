# Convex Backend

This directory contains all Convex backend logic including database schema, queries, and mutations.

## Structure

- `schema.ts` - Database schema definition
- `users.ts` - User-related queries and mutations
- `projects.ts` - Project domain logic
- `system.ts` - System-level functions (protected zone)

## Conventions

- Each domain has its own file (e.g., `projects.ts`)
- All queries and mutations must be well-typed
- All functions must include JSDoc documentation
- No UI code should call Convex directly - use domain hooks in `features/<domain>/hooks/`

## Usage

```typescript
import { api } from "@/convex/_generated/api";
import { useQuery } from "convex/react";

// In a hook (not directly in components)
const projects = useQuery(api.projects.getProjectsByOwner, { ownerId });
```

