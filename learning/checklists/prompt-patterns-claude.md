# Prompt Patterns for Claude

## Architecture-Focused Prompts

### Understanding the Codebase
```
I'm working in a Next.js application with Convex backend.
The architecture follows this pattern:
- UI Components → Domain Hooks → Convex Queries/Mutations → Database

[Describe what you need]

Reference docs/03-stack-reference.md for architecture details.
```

### Domain Boundaries
```
I need to add [feature] to the [domain] domain.

Domain structure:
- Convex: convex/[domain].ts
- Hooks: features/[domain]/hooks/
- Components: features/[domain]/components/

[Describe requirements]
```

## Complex Logic Prompts

### Implementing Business Logic
```
Implement [feature] with the following requirements:
- [Requirement 1]
- [Requirement 2]
- [Requirement 3]

Constraints:
- Must use TypeScript strict mode
- No `any` types
- Follow Convex patterns
- Use domain hooks (not direct Convex calls)

Reference convex/projects.ts for examples.
```

### Refactoring with Context
```
Refactor [component/feature] to improve [aspect].

Current implementation:
[Paste code]

Issues:
- [Issue 1]
- [Issue 2]

Goals:
- [Goal 1]
- [Goal 2]

Follow patterns in [reference component].
```

## Documentation Prompts

### Writing Documentation
```
Write documentation for [feature/component].

Include:
- Purpose and use cases
- API reference
- Examples
- Common patterns

Reference docs/03-stack-reference.md for style.
```

### Explaining Code
```
Explain how [feature/component] works.

Include:
- Architecture overview
- Data flow
- Key patterns used
- Extension points

Use this for a designer audience.
```

## Best Practices

1. **Provide Architecture Context**: Reference stack and patterns
2. **Include Domain Information**: Mention which domain you're working in
3. **Reference Examples**: Point to similar implementations
4. **State Constraints**: TypeScript, conventions, etc.
5. **Ask for Explanations**: Request reasoning for complex decisions

## Examples

### Example 1: Adding a Feature
```
I need to add a tags feature to projects.

Architecture:
- Projects domain: features/projects/
- Convex backend: convex/projects.ts
- Pattern: UI → Hooks → Convex → Database

Requirements:
- Projects can have multiple tags
- Tags are strings (no separate table needed)
- Users can add/remove tags
- Tags displayed as badges

Implement:
1. Update schema to include tags array
2. Add mutations for tag management
3. Create UI components for tag input/display
4. Update project form to include tags

Follow the patterns in features/projects/ and reference convex/projects.ts for Convex patterns.
```

### Example 2: Complex Refactoring
```
Refactor the project filtering system to support multiple filters.

Current: Single status filter
Goal: Support status, date range, and search

Current implementation in features/projects/components/ProjectFilters.tsx:
[Paste code]

Requirements:
- Combine multiple filters (AND logic)
- Update URL params for shareable filters
- Maintain performance with indexes

Reference convex/projects.ts for query patterns and ensure we use indexes efficiently.
```

### Example 3: Architecture Question
```
I'm considering adding real-time collaboration to projects.

Current architecture:
- Projects stored in Convex
- Real-time updates already work via Convex subscriptions
- Need to add presence/awareness

Questions:
1. Should presence be in Convex or separate service?
2. How to handle conflicts?
3. What's the best pattern for this?

Reference docs/03-stack-reference.md and convex/projects.ts for current patterns.
```

