# Projects Feature

## Domain Description

The Projects feature manages project data including creation, reading, updating, and deletion. Projects belong to users and have statuses (draft, in-progress, completed, archived).

## Structure

- `components/` - React components for displaying and managing projects
- `hooks/` - Custom hooks wrapping Convex queries and mutations
- `index.ts` - Barrel exports for easier imports

## ACA Task Examples

### Adding a new field to projects

1. Update `convex/schema.ts` to add the field to the projects table
2. Update `lib/validation.ts` to add validation for the new field
3. Update `ProjectForm.tsx` to include the new field
4. Update `ProjectCard.tsx` to display the new field

### Filtering projects by date

1. Add a date filter component similar to `ProjectFilters.tsx`
2. Update `convex/projects.ts` to add a query with date filtering
3. Create a hook in `hooks/` to use the new query
4. Update `ProjectList.tsx` to use the new filter

## Extension Notes

- To add project categories, create a new table in `convex/schema.ts` and add relationships
- To add project collaboration, extend the schema to include team members
- To add project templates, create a templates table and reference it from projects

