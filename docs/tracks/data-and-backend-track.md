# Data and Backend Track

## Overview

This track teaches you how to work with Convex, the backend-as-a-service platform used in this template. Learn to design schemas, write queries, and implement mutations.

## Prerequisites

- Complete Core Learning Path modules 1-3
- Understanding of databases and queries
- Basic async programming concepts

## Track Modules

### Module 1: Schema Design
**Location**: `learning/tracks/data-and-backend/01-schema-design.md`

- Design database schemas
- Define indexes
- Understand data types
- Plan relationships

### Module 2: Queries
**Location**: `learning/tracks/data-and-backend/02-queries.md`

- Write Convex queries
- Filter and sort data
- Use indexes efficiently
- Handle loading states

### Module 3: Mutations
**Location**: `learning/tracks/data-and-backend/03-mutations.md`

- Create mutations
- Update and delete data
- Handle errors
- Optimistic updates

### Module 4: Actions
**Location**: `learning/tracks/data-and-backend/04-actions.md`

- Use Convex actions for external APIs
- Handle async operations
- Integrate with third-party services

## Example Implementation

See `convex/projects.ts` for examples of:
- Queries with filters
- Mutations for CRUD operations
- JSDoc documentation

## Best Practices

1. **Always use indexes** for filtered queries
2. **Document queries/mutations** with JSDoc
3. **Handle errors** gracefully
4. **Use domain hooks** instead of calling Convex directly from UI
5. **Type everything** - no `any` types

## Common Patterns

### Fetching Data
```typescript
// In a hook
const projects = useQuery(api.projects.getProjectsByOwner, { ownerId });
```

### Creating Data
```typescript
// In a hook
const { createProject } = useProjectMutations();
await createProject({ title, description, ownerId });
```

### Updating Data
```typescript
// In a hook
const { updateProject } = useProjectMutations();
await updateProject(projectId, { status: "completed" });
```

## Resources

- Convex documentation
- Convex schema reference
- Convex query patterns
- Convex mutations guide

