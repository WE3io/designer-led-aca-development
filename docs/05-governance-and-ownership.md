# Governance and Ownership

## Overview

This template uses a governance model that defines safe zones for designers and protected zones requiring engineering approval. This ensures designers can work independently while maintaining code quality and security.

## Safe Zones

These areas can be modified by designers without approval:

### `features/`
All feature code including:
- Components
- Hooks
- Domain logic (via Convex)
- Feature-specific types

### `components/`
UI components including:
- Layout components
- Chart components
- Example components
- Custom UI components

### `learning/`
All learning materials:
- Core learning paths
- Track documentation
- Checklists
- Prompt patterns

### `playgrounds/`
Experimental code:
- UI sandbox
- Prototypes
- No governance rules apply

## Protected Zones

These areas require engineering approval (defined in `CODEOWNERS`):

### `core/`
Core infrastructure:
- `core/auth/` - Authentication helpers
- `core/config/` - Configuration
- `core/monitoring/` - Monitoring setup

### `convex/system.ts`
System-level Convex functions

### `app/api/auth/`
Authentication API routes

### `core/config/env.ts`
Environment variable validation

## Pull Request Process

### Requirements

1. **Must pass CI checks**:
   - Linting
   - Type checking
   - Tests
   - Convex typegen

2. **Must use Designer PR Checklist**:
   - See `learning/checklists/pr-checklist-for-designers.md`

3. **Must include ACA explanations**:
   - For large changes, include ACA-generated explanation
   - Helps reviewers understand changes

### Review Process

1. **Self-review**: Use the PR checklist
2. **Automated checks**: CI must pass
3. **Code review**: Required for protected zones
4. **Approval**: Merge after approval (if in protected zone)

## CODEOWNERS File

The `CODEOWNERS` file defines who must approve changes to protected zones:

```
# Protected zones require engineering approval
/core/ @engineering-team
/convex/system.ts @engineering-team
/app/api/auth/ @engineering-team
/core/config/env.ts @engineering-team
```

## Best Practices

### For Designers

1. **Stay in safe zones** when possible
2. **Use domain hooks** instead of calling Convex directly
3. **Follow naming conventions** (PascalCase for components, camelCase for hooks)
4. **Add CORE-TASK comments** for learning path tasks
5. **Use PATTERN tags** for semantic search

### For Engineers

1. **Review protected zone changes** carefully
2. **Ensure security** in auth and config changes
3. **Maintain backward compatibility** when possible
4. **Document breaking changes** clearly

## Escalation

If you need to modify a protected zone:

1. **Create an issue** explaining the need
2. **Tag engineering team** for discussion
3. **Get approval** before implementing
4. **Follow review process** strictly

## Code Quality Standards

All code must:
- Pass TypeScript strict mode
- Pass ESLint checks
- Have no `any` types
- Include JSDoc for public functions
- Follow file naming conventions

## Testing Requirements

- Unit tests for domain logic
- E2E tests for critical flows
- Example tests included in features
- ACAs should extend tests when modifying code

