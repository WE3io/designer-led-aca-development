# **Template Repository Specification for Designer-Led ACA Development**

This document defines the required structure, conventions, constraints, and learning pathways for a template repository intended for senior designers working with AI Coding Assistants (ACAs) inside Cursor.  
All instructions are explicit and prescriptive.  
ACAs should execute and enforce them when generating or modifying code.

---

## **1. Core Goals**

1. Provide a production-ready Next.js template that supports designer-led development with ACA assistance.
2. Enable safe modification of front-end features with strong guardrails for backend, auth, and infra.
3. Support two working modes:
   - **Rapid product experimentation**
   - **Incremental development of enduring application features**
4. Make the learning workflow integrated into the repo structure.
5. Provide optional tracks for deeper exploration: AI, backend/data, venture-studio prototyping, and advanced frontend.

---

## **2. Technology Stack Requirements**

### **2.1 Frontend**

- Framework: **Next.js (App Router)**
- Language: **TypeScript (strict mode enabled)**
- Styling: **Tailwind CSS**
- Component System: **shadcn/ui**, installed via CLI and included in the repo
- Form Handling: **React Hook Form + Zod**
- Optional Visual Tools: **Plasmic integration**

### **2.2 Backend / Data**

- **Convex** for database + server functions
- Schema defined in `convex/schema.ts`
- All domain logic implemented as queries/mutations in separate files under `convex/`

### **2.3 Authentication**

- **NextAuth.js**
- A single helper: `getCurrentUser()` defined in `core/auth/getCurrentUser.ts`
- All components requiring auth must use the helper rather than inline session logic

### **2.4 Deployment**

- **Vercel** as default deployment target
- Environment variables managed via Vercel and Convex dashboards

### **2.5 AI Optional Layer**

- Minimal AI feature in `features/ai-assistant/`
- Uses Vercel AI SDK or direct LLM API calls

---

## **3. Repository Structure**

```
template-repo/
├─ README.md
├─ CONTRIBUTING.md
├─ CODEOWNERS
├─ package.json
├─ tsconfig.json
├─ next.config.mjs
├─ .eslintrc.cjs
├─ .prettierrc
├─ .github/
│  └─ workflows/
│      └─ ci.yml
│
├─ docs/
│  ├─ 00-intro-for-designers.md
│  ├─ 01-core-learning-path.md
│  ├─ 02-aca-tooling-guide.md
│  ├─ 03-stack-reference.md
│  ├─ 04-design-system-guide.md
│  ├─ 05-governance-and-ownership.md
│  └─ tracks/
│      ├─ ai-track.md
│      ├─ data-and-backend-track.md
│      ├─ venture-studio-track.md
│      └─ advanced-frontend-track.md
│
├─ learning/
│  ├─ core/
│  │  ├─ 01-setup-and-tour.md
│  │  ├─ 02-build-first-screen.md
│  │  ├─ 03-connect-to-convex.md
│  │  ├─ 04-forms-and-validation.md
│  │  ├─ 05-ui-refactoring-and-bugfixing.md
│  │  └─ 06-end-to-end-feature.md
│  │
│  ├─ tracks/
│  │  ├─ ai-assistant/
│  │  ├─ data-and-backend/
│  │  ├─ venture-studio/
│  │  └─ advanced-frontend/
│  │
│  └─ checklists/
│      ├─ pr-checklist-for-designers.md
│      ├─ prompt-patterns-cursor.md
│      ├─ prompt-patterns-claude.md
│      └─ testing-checklist.md
│
├─ app/
│  ├─ layout.tsx
│  ├─ page.tsx
│  ├─ (app)/
│  │  ├─ dashboard/
│  │  ├─ projects/
│  │  ├─ settings/
│  │  └─ ai-assistant/
│  │
│  └─ api/
│      └─ auth/
│          └─ [...nextauth]/route.ts
│
├─ components/
│  ├─ ui/
│  ├─ layout/
│  ├─ charts/
│  └─ examples/
│
├─ features/
│  ├─ projects/
│  │  ├─ components/
│  │  ├─ hooks/
│  │  ├─ index.ts
│  │  └─ README.md
│  ├─ settings/
│  └─ ai-assistant/
│
├─ convex/
│  ├─ schema.ts
│  ├─ projects.ts
│  ├─ users.ts
│  ├─ system.ts
│  └─ README.md
│
├─ core/
│  ├─ auth/
│  ├─ config/
│  └─ monitoring/
│
├─ lib/
│  ├─ forms.ts
│  ├─ validation.ts
│  ├─ api.ts
│  ├─ ui-helpers.ts
│  └─ types.ts
│
├─ scripts/
│  ├─ dev-seed.ts
│  └─ create-feature.ts
│
├─ tests/
│  ├─ unit/
│  └─ e2e/
│
└─ playgrounds/
   ├─ ui-sandbox/
   └─ prototypes/
```

---

## **4. Mandatory Repo Conventions**

### **4.1 Coding Standards**

- TypeScript strict mode enabled
- ESLint + Prettier enforced in CI
- No untyped `any` allowed
- React Server/Client components labelled explicitly using Next.js conventions

### **4.2 File and Naming Standards**

- Domain-driven structure under `features/`
- Each domain must include:
  - `components/`
  - `hooks/`
  - `README.md`
- React components: `PascalCase.tsx`
- Hooks: `useName.ts`
- Convex modules: one file per domain, named in lowercase (e.g., `projects.ts`)

### **4.3 Component Usage Standards**

- All UI must be built using shadcn components or Tailwind utilities
- Custom CSS only when required; placed in `components/layout/` or domain-specific folder
- Global styles limited to `globals.css`

### **4.4 Convex Standards**

- Domain logic grouped by file
- Each query/mutation:
  - well-typed
  - documented using JSDoc
- No UI code calls Convex directly; all access must go through domain hooks in `features/<domain>/hooks/`

---

## **5. Governance Rules**

### **5.1 Safe Zones for Designers**

- `features/`
- `components/`
- `learning/`
- `playgrounds/`

### **5.2 Protected Zones (Engineer Approval Required)**

- `core/`
- `convex/system.ts`
- `app/api/auth/`
- `/core/config/env.ts`

These protected areas are code-owned by engineering in CODEOWNERS.

### **5.3 Pull Request Requirements**

- Must pass linting, type checks, and unit tests
- Must use the Designer PR Checklist
- Must include required ACA-generated explanations when large changes occur

---

## **6. Learning Path Integration**

### **6.1 Core Path**

Core content lives in `learning/core` and is mapped to **in-code tasks**.

Components and features must include labelled comments of the form:

```ts
// CORE-TASK-03:
// Instructions:
// 1. Fetch field X from convex/projects.ts
// 2. Display in ProjectList table
// 3. Add Tailwind styling based on status
```

These comments are used by ACAs to guide work.

### **6.2 Track System**

Tracks extend the core path and live in `learning/tracks`:

- `ai-assistant/`
- `data-and-backend/`
- `venture-studio/`
- `advanced-frontend/`

Each track has:

- A separate guide
- Its own set of tasks
- A set of files in the codebase explicitly associated with track work

---

## **7. ACA Integration Requirements**

### **7.1 Cursor**

The repo must include:

- `docs/prompt-patterns-cursor.md`
- Marked ACA tasks in code using tags: `// ACA-TASK:`
- Consistent file structure to support multi-file edits
- Barrel exports per domain for easier ACA refactoring

### **7.2 Claude Code**

Documentation must:

- Provide architecture notes in `docs/03-stack-reference.md`
- Describe domain boundaries in each `features/<domain>/README.md`
- Include prompt templates for refactoring and explanation tasks

### **7.3 Copilot**

To enhance inline completions:

- Maintain strict typing
- Use predictable component patterns
- Place example patterns in `components/examples/`

### **7.4 Cody / Semantic Search**

To support semantic inference:

- Provide unique pattern tags in comments:  
  `// PATTERN: filter-panel`, `// PATTERN: form-with-validation`

---

## **8. Optional Modules**

### **8.1 AI Assistant Feature Module**

- Located under `features/ai-assistant/`
- Minimal example includes:
  - Simple chat UI
  - Single API route or Convex action
- Clearly documented extension points for:
  - retrieval
  - evaluation
  - logging

### **8.2 Plasmic Integration**

- Auto-generated components placed under `/components/plasmic/`
- Marked as “do not edit”
- Integration instructions in `docs/04-design-system-guide.md`

---

## **9. Safety and Quality Guardrails**

### **9.1 Automated Constraints**

- CI must run:
  - lint
  - type check
  - tests
  - Convex typegen
- PRs cannot merge with failing checks

### **9.2 Testing Requirements**

- At least one example Playwright test included
- Domain modules expected to come with example unit tests
- ACAs instructed to extend tests when modifying functional code

---

## **10. Feature Scaffolding**

Include a script:

```
scripts/create-feature.ts
```

This script generates:

```
features/<name>/
  ├─ components/
  ├─ hooks/
  ├─ index.ts
  └─ README.md
```

The README must include:

- domain description
- ACA task examples
- extension notes

---

## **11. Playground Areas**

Two experimental zones:

```
playgrounds/ui-sandbox/
playgrounds/prototypes/
```

- Not subject to governance or review rules
- ACAs may freely generate, restructure, or discard code in this area

---

## **END OF SPECIFICATION**
