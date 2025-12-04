# Designer-Led ACA Development Template

A production-ready Next.js template designed for designers working with AI Coding Assistants (ACAs) like Cursor, Claude, Copilot, and Cody.

## Features

- **Next.js 14+** with App Router and TypeScript strict mode
- **Convex** for real-time database and backend functions
- **NextAuth.js** for authentication
- **shadcn/ui** component system with Tailwind CSS
- **React Hook Form + Zod** for type-safe forms
- **Learning paths** integrated into the codebase
- **ACA-optimized** patterns and documentation

## Quick Start

### Prerequisites

- Node.js 20+
- A Convex account ([sign up free](https://convex.dev))

### Installation

1. Clone this repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env.local
   ```
   Fill in your Convex URL and NextAuth secret.

4. Start Convex dev server:
   ```bash
   npm run convex:dev
   ```

5. In another terminal, start Next.js:
   ```bash
   npm run dev
   ```

6. Visit http://localhost:3000

## Documentation

- **[Introduction for Designers](docs/00-intro-for-designers.md)** - Start here!
- **[Core Learning Path](docs/01-core-learning-path.md)** - Step-by-step tutorials
- **[ACA Tooling Guide](docs/02-aca-tooling-guide.md)** - Using Cursor, Claude, Copilot, Cody
- **[Stack Reference](docs/03-stack-reference.md)** - Architecture and patterns
- **[Design System Guide](docs/04-design-system-guide.md)** - shadcn/ui and styling
- **[Governance](docs/05-governance-and-ownership.md)** - Safe zones and protected zones

## Learning Paths

### Core Path

1. [Setup and Tour](learning/core/01-setup-and-tour.md)
2. [Build Your First Screen](learning/core/02-build-first-screen.md)
3. [Connect to Convex](learning/core/03-connect-to-convex.md)
4. [Forms and Validation](learning/core/04-forms-and-validation.md)
5. [UI Refactoring and Bugfixing](learning/core/05-ui-refactoring-and-bugfixing.md)
6. [End-to-End Feature](learning/core/06-end-to-end-feature.md)

### Optional Tracks

- [AI Assistant Track](docs/tracks/ai-track.md)
- [Data and Backend Track](docs/tracks/data-and-backend-track.md)
- [Venture Studio Track](docs/tracks/venture-studio-track.md)
- [Advanced Frontend Track](docs/tracks/advanced-frontend-track.md)

## Project Structure

```
├─ app/              # Next.js App Router pages
├─ components/       # Reusable React components
├─ features/         # Domain-specific features
├─ convex/          # Convex backend (schema, queries, mutations)
├─ core/            # Core infrastructure (protected)
├─ lib/             # Shared utilities
├─ docs/            # Documentation
├─ learning/        # Learning materials
└─ playgrounds/     # Experimental code
```

## Key Commands

```bash
# Development
npm run dev              # Start Next.js dev server
npm run convex:dev      # Start Convex dev server

# Code Quality
npm run lint            # Run ESLint
npm run type-check      # TypeScript type checking
npm run format          # Format with Prettier

# Testing
npm test                # Run unit tests
npm run test:e2e        # Run E2E tests

# Features
npm run create-feature  # Scaffold a new feature
npm run seed            # Seed database with sample data
```

## Safe Zones vs Protected Zones

### Safe Zones (Designers Can Modify)
- `features/` - All feature code
- `components/` - UI components
- `learning/` - Learning materials
- `playgrounds/` - Experimental code

### Protected Zones (Require Approval)
- `core/` - Core infrastructure
- `convex/system.ts` - System functions
- `app/api/auth/` - Authentication
- `core/config/env.ts` - Environment config

See [Governance](docs/05-governance-and-ownership.md) for details.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## License

MIT License - see [LICENSE](LICENSE) file for details.

## Support

- Check the [documentation](docs/)
- Review [learning materials](learning/)
- Open an issue for bugs or questions

