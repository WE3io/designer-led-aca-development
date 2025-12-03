# Setup and Tour

## Objectives

By the end of this module, you will:
- Have your development environment set up
- Understand the repository structure
- Know how to run the application locally
- Be familiar with the key directories and files

## Prerequisites

- Node.js 20+ installed
- A code editor (VS Code recommended)
- Git installed
- A Convex account (free tier is fine)

## Step 1: Install Dependencies

```bash
npm install
# or
pnpm install
```

## Step 2: Set Up Convex

1. Create a Convex account at [convex.dev](https://convex.dev)
2. Create a new project
3. Copy your Convex URL to `.env.local`:
   ```
   NEXT_PUBLIC_CONVEX_URL=your-convex-url-here
   ```

## Step 3: Set Up Environment Variables

Copy `.env.example` to `.env.local` and fill in:
- `NEXTAUTH_URL` - Your local URL (http://localhost:3000)
- `NEXTAUTH_SECRET` - Generate with `openssl rand -base64 32`
- `NEXT_PUBLIC_CONVEX_URL` - From Convex dashboard
- `CONVEX_DEPLOY_KEY` - From Convex dashboard (optional for dev)

## Step 4: Run Convex Dev

In one terminal:
```bash
npm run convex:dev
```

This will:
- Generate Convex types
- Watch for schema changes
- Provide a dashboard URL

## Step 5: Run Next.js Dev Server

In another terminal:
```bash
npm run dev
```

Visit http://localhost:3000

## Repository Tour

### Key Directories

- `app/` - Next.js App Router pages and routes
- `components/` - Reusable React components
- `features/` - Domain-specific feature code
- `convex/` - Backend database schema and functions
- `lib/` - Shared utilities and helpers
- `core/` - Core infrastructure (protected zone)
- `docs/` - Documentation
- `learning/` - Learning materials (you're here!)

### Key Files

- `package.json` - Dependencies and scripts
- `tsconfig.json` - TypeScript configuration
- `tailwind.config.ts` - Tailwind CSS configuration
- `convex/schema.ts` - Database schema

## ACA Setup

### Cursor
- Open the project in Cursor
- The file structure helps Cursor understand the codebase
- Look for `// ACA-TASK:` comments

### Claude Code
- Reference `docs/03-stack-reference.md` for architecture
- Use domain READMEs for context

### Copilot
- Example patterns in `components/examples/`
- Strict typing helps with suggestions

### Cody
- Use `// PATTERN:` tags for semantic search
- Search for patterns like "filter-panel"

## Next Steps

- Complete the setup steps above
- Explore the codebase structure
- Read `docs/00-intro-for-designers.md`
- Move to [02-build-first-screen.md](02-build-first-screen.md)

## Troubleshooting

### Convex Connection Issues
- Check your `.env.local` file
- Verify Convex project is running
- Check Convex dashboard for errors

### Type Errors
- Run `npm run convex:typegen` to regenerate types
- Ensure TypeScript is in strict mode

### Build Errors
- Run `npm run type-check` to see TypeScript errors
- Run `npm run lint` to see linting errors

