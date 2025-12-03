# Design System Guide

## Overview

This template uses shadcn/ui as the base component system, styled with Tailwind CSS. All UI components follow consistent patterns for maintainability and ACA assistance.

## Component System: shadcn/ui

### What is shadcn/ui?

shadcn/ui is a collection of accessible, customizable React components built on Radix UI and Tailwind CSS. Components are copied into your project (not installed via npm), giving you full control.

### Available Components

All components are in `components/ui/`:
- `button.tsx` - Button component with variants
- `card.tsx` - Card container
- `input.tsx` - Form input
- `form.tsx` - Form wrapper with React Hook Form integration
- `dialog.tsx` - Modal dialogs
- `select.tsx` - Dropdown selects
- `tabs.tsx` - Tab navigation
- `badge.tsx` - Status badges
- `label.tsx` - Form labels
- `separator.tsx` - Visual separators

### Adding New Components

To add a new shadcn/ui component:

1. Use the shadcn CLI: `npx shadcn-ui@latest add <component>`
2. Or copy from [shadcn/ui website](https://ui.shadcn.com)
3. Place in `components/ui/`
4. Update barrel exports if needed

## Styling with Tailwind CSS

### Utility Classes

Use Tailwind utility classes directly in components:

```tsx
<div className="flex items-center gap-4 p-6 bg-card rounded-lg">
  <h2 className="text-2xl font-bold">Title</h2>
</div>
```

### Custom CSS

- **Global styles**: `app/globals.css`
- **Component-specific**: Use Tailwind classes, avoid custom CSS
- **Layout components**: `components/layout/` (minimal custom CSS allowed)

### Theme Customization

Theme variables are in `app/globals.css`:
- CSS variables for colors
- Dark mode support
- Custom radius values

## Component Patterns

### Form Components

See `components/examples/form-with-validation.tsx` for the standard form pattern:
- React Hook Form for form state
- Zod for validation
- shadcn/ui Form components

### Data Display

See `components/examples/data-table.tsx` for table patterns:
- Use Card components for containers
- Tailwind for table styling
- Responsive design patterns

### Filter Panels

See `components/examples/filter-panel.tsx` for filter patterns:
- Card container
- Select components for filters
- Clear filters button

## Plasmic Integration (Optional)

### Setup

1. Install Plasmic CLI
2. Configure Plasmic project
3. Auto-generated components go in `components/plasmic/`
4. Mark as "do not edit" in comments

### Usage

- Import Plasmic components in your pages
- Use alongside shadcn/ui components
- Follow Plasmic documentation for styling

## Accessibility

All shadcn/ui components are built on Radix UI, which provides:
- Keyboard navigation
- ARIA attributes
- Focus management
- Screen reader support

## Best Practices

1. **Use shadcn/ui components** instead of building from scratch
2. **Follow Tailwind patterns** for consistency
3. **Use PATTERN tags** in comments for semantic search
4. **Keep components small** and focused
5. **Document complex components** with JSDoc

## Design Tokens

Colors, spacing, and typography are defined in:
- `tailwind.config.ts` - Tailwind configuration
- `app/globals.css` - CSS variables for theme

## Responsive Design

Use Tailwind responsive prefixes:
- `sm:` - Small screens (640px+)
- `md:` - Medium screens (768px+)
- `lg:` - Large screens (1024px+)
- `xl:` - Extra large screens (1280px+)

