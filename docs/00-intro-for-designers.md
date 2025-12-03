# Welcome to Designer-Led ACA Development

## What is This Template?

This is a production-ready Next.js template designed specifically for designers who want to build applications with the help of AI Coding Assistants (ACAs) like Cursor, Claude, Copilot, and Cody.

## Key Features

- **Designer-Friendly**: Clear structure and conventions that make it easy to understand and modify
- **ACA-Optimized**: Built with patterns and documentation that help ACAs understand your codebase
- **Safe Zones**: Clear boundaries between what you can modify and what requires engineering approval
- **Learning Integrated**: Learning paths are built into the codebase with in-code tasks

## Getting Started

1. **Read the Core Learning Path** (`docs/01-core-learning-path.md`)
2. **Set up your development environment** (`learning/core/01-setup-and-tour.md`)
3. **Build your first screen** (`learning/core/02-build-first-screen.md`)

## Working Modes

This template supports two working modes:

1. **Rapid Product Experimentation**: Use the `playgrounds/` directory for quick prototypes
2. **Incremental Feature Development**: Build enduring features in `features/` following the established patterns

## Safe Zones vs Protected Zones

### Safe Zones (You Can Modify)
- `features/` - All feature code
- `components/` - UI components
- `learning/` - Learning materials
- `playgrounds/` - Experimental code

### Protected Zones (Require Approval)
- `core/` - Core infrastructure
- `convex/system.ts` - System-level functions
- `app/api/auth/` - Authentication routes
- `core/config/env.ts` - Environment configuration

## Next Steps

- Explore the [Core Learning Path](01-core-learning-path.md)
- Check out [ACA Tooling Guide](02-aca-tooling-guide.md)
- Review the [Stack Reference](03-stack-reference.md)

