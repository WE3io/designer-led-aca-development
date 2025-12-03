# Build Your First Screen

## Objectives

By the end of this module, you will:
- Create a new page in the app directory
- Use shadcn/ui components
- Apply Tailwind CSS styling
- Understand component structure

## Task: Create a Welcome Page

Let's create a simple welcome page that demonstrates basic patterns.

## Step 1: Create a New Page

Create `app/welcome/page.tsx`:

```tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function WelcomePage() {
  return (
    <div className="container mx-auto p-6">
      <Card>
        <CardHeader>
          <CardTitle>Welcome!</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This is your first custom page.</p>
          <Button className="mt-4">Get Started</Button>
        </CardContent>
      </Card>
    </div>
  );
}
```

## Step 2: Add Navigation

Update `components/layout/header.tsx` to include a link to your welcome page.

## Step 3: Style with Tailwind

Practice using Tailwind utilities:
- `container` - Centers content with max-width
- `mx-auto` - Centers horizontally
- `p-6` - Adds padding
- `mt-4` - Adds margin-top

## Step 4: Use More Components

Try adding:
- `Badge` component for status indicators
- `Separator` for visual separation
- `Tabs` for multiple sections

## ACA Tips

### With Cursor
- Ask: "Add a badge component showing 'New' next to the title"
- Cursor will understand the component structure

### With Copilot
- Start typing `<Card` and Copilot will suggest the Card component
- Use Tab to accept suggestions

### With Claude
- Describe what you want: "Create a welcome page with a card containing a title, description, and button"
- Claude will generate the component structure

## Key Concepts

### Server vs Client Components

By default, components are Server Components. Add `"use client"` at the top for:
- Interactive components (buttons, forms)
- Components using hooks
- Components with event handlers

### Component Imports

Always import from `@/components/ui/` for shadcn components:
```tsx
import { Button } from "@/components/ui/button";
```

### Tailwind Patterns

- Use `className` for styling
- Combine utilities: `"flex items-center gap-4"`
- Use responsive prefixes: `md:grid-cols-2`

## Practice Tasks

1. Create a page with multiple cards
2. Add a button that navigates to another page
3. Style cards with different colors using Tailwind
4. Add badges to show status

## Next Steps

- Experiment with different components
- Try responsive design with Tailwind
- Move to [03-connect-to-convex.md](03-connect-to-convex.md)

