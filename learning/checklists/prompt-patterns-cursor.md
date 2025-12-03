# Prompt Patterns for Cursor

## General Patterns

### Creating Components
```
Create a [ComponentName] component that [description]. 
Use shadcn/ui components and Tailwind CSS. 
Follow the patterns in components/examples/.
```

### Adding Features
```
Add a [feature name] feature following the structure in features/projects/.
Include:
- Schema updates in convex/schema.ts
- Queries/mutations in convex/[domain].ts
- Hooks in features/[domain]/hooks/
- Components in features/[domain]/components/
```

### Refactoring
```
Refactor [component/file] to [goal].
Maintain the same functionality but [improvement].
Follow the patterns in [reference component].
```

## Specific Use Cases

### Adding a Form Field
```
Add a [field name] field to [FormComponent].
- Add to validation schema in lib/validation.ts
- Add FormField in the form component
- Update the mutation to include the new field
```

### Creating a Query
```
Create a Convex query to [description].
- Add to convex/[domain].ts
- Include JSDoc documentation
- Add appropriate indexes
- Create a hook in features/[domain]/hooks/
```

### Fixing Bugs
```
Fix [bug description] in [component/file].
The issue is [symptom].
Expected behavior: [what should happen]
```

### Adding Validation
```
Add validation to [form/field] using Zod.
- Update schema in lib/validation.ts
- Add error messages
- Ensure FormMessage displays errors
```

## Context Patterns

### With File Context
```
[Paste file content]

[Ask question or request change]
```

### With Multiple Files
```
I'm working on [feature]. 
Files involved:
- [file1] - [purpose]
- [file2] - [purpose]

[Request]
```

## Best Practices

1. **Be Specific**: Include file paths and component names
2. **Provide Context**: Reference existing patterns
3. **State Requirements**: What should the code do?
4. **Mention Constraints**: Follow conventions, use types, etc.
5. **Iterate**: Start broad, then refine

## Examples

### Example 1: Creating a Component
```
Create a ProjectCard component in features/projects/components/ProjectCard.tsx.
It should display:
- Project title
- Status badge (using Badge component)
- Description (if available)
- Edit and Delete buttons

Use the Card component from shadcn/ui and follow the pattern in components/examples/data-table.tsx.
```

### Example 2: Adding a Feature
```
Add a comments feature for projects.
- Add comments table to convex/schema.ts
- Create convex/comments.ts with queries and mutations
- Create features/comments/ with hooks and components
- Add comment form to project detail page

Follow the structure of features/projects/.
```

### Example 3: Fixing a Bug
```
Fix the ProjectList component - it's not showing projects when status filter is "all".

The issue is in features/projects/components/ProjectList.tsx.
When status is "all", it should show all projects, not filter by status.
```

