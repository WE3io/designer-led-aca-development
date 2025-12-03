# Contributing Guide

## Overview

This template repository is designed for designer-led development with AI Coding Assistant (ACA) support. This guide explains how to contribute effectively.

## Getting Started

1. Read the [Introduction for Designers](docs/00-intro-for-designers.md)
2. Follow the [Core Learning Path](docs/01-core-learning-path.md)
3. Review the [Governance Rules](docs/05-governance-and-ownership.md)

## Safe Zones vs Protected Zones

### Safe Zones (No Approval Needed)

You can freely modify:
- `features/` - All feature code
- `components/` - UI components
- `learning/` - Learning materials
- `playgrounds/` - Experimental code

### Protected Zones (Require Approval)

These areas require engineering approval:
- `core/` - Core infrastructure
- `convex/system.ts` - System-level functions
- `app/api/auth/` - Authentication routes
- `core/config/env.ts` - Environment configuration

See `CODEOWNERS` for details.

## Development Workflow

### 1. Create a Feature

Use the scaffold script:
```bash
npm run create-feature <feature-name>
```

Or manually create:
- `features/<name>/components/`
- `features/<name>/hooks/`
- `features/<name>/index.ts`
- `features/<name>/README.md`

### 2. Follow Conventions

- **Components**: PascalCase (e.g., `ProjectCard.tsx`)
- **Hooks**: camelCase starting with `use` (e.g., `useProjects.ts`)
- **Convex files**: lowercase (e.g., `projects.ts`)
- **Types**: Defined in `lib/types.ts`

### 3. Use Domain Hooks

Never call Convex directly from UI components. Always use hooks:

```tsx
// ✅ Good
const projects = useProjects(ownerId);

// ❌ Bad
const projects = useQuery(api.projects.getProjectsByOwner, { ownerId });
```

### 4. Add Documentation

- Include JSDoc for public functions
- Update feature READMEs
- Add `CORE-TASK` comments for learning tasks
- Use `PATTERN` tags for semantic search

## Pull Request Process

### Before Submitting

1. Run `npm run lint`
2. Run `npm run type-check`
3. Run `npm test`
4. Use the [PR Checklist](learning/checklists/pr-checklist-for-designers.md)

### PR Requirements

- Must pass CI checks
- Must use Designer PR Checklist
- Must include ACA explanations for large changes
- Must be in safe zones (or have approval for protected zones)

## Code Quality Standards

- TypeScript strict mode enabled
- No `any` types allowed
- ESLint + Prettier enforced
- All Convex functions documented with JSDoc
- Components explicitly marked Server/Client

## Testing

- Add unit tests for new features
- Include E2E tests for critical flows
- Test edge cases (empty states, errors)
- Ensure accessibility

## Using ACAs

See the [ACA Tooling Guide](docs/02-aca-tooling-guide.md) for:
- Cursor prompt patterns
- Claude prompt patterns
- Best practices for each tool

## Questions?

- Check the [documentation](docs/)
- Review [learning materials](learning/)
- Ask in discussions or issues

