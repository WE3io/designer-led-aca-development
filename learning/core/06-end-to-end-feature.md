# End-to-End Feature

## Objectives

By the end of this module, you will:
- Plan a complete feature
- Implement backend logic
- Build UI components
- Test the feature

## Feature Planning

### Step 1: Define Requirements

Ask yourself:
- What data do I need to store?
- What actions can users perform?
- What UI components are needed?
- What validation is required?

### Step 2: Design the Schema

Update `convex/schema.ts`:

```typescript
tasks: defineTable({
  title: v.string(),
  description: v.optional(v.string()),
  completed: v.boolean(),
  userId: v.id("users"),
  createdAt: v.number(),
})
  .index("by_user", ["userId"])
  .index("by_completed", ["completed"]),
```

### Step 3: Create Convex Functions

Create `convex/tasks.ts`:

```typescript
export const getTasksByUser = query({
  args: { userId: v.id("users") },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("tasks")
      .withIndex("by_user", (q) => q.eq("userId", args.userId))
      .collect();
  },
});

export const createTask = mutation({
  args: {
    title: v.string(),
    userId: v.id("users"),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("tasks", {
      title: args.title,
      completed: false,
      userId: args.userId,
      createdAt: Date.now(),
    });
  },
});
```

### Step 4: Create Hooks

Create `features/tasks/hooks/useTasks.ts`:

```typescript
export function useTasks(userId: Id<"users">) {
  return useQuery(api.tasks.getTasksByUser, { userId });
}
```

### Step 5: Create Components

Create `features/tasks/components/TaskList.tsx`:

```tsx
export function TaskList({ userId }: { userId: Id<"users"> }) {
  const tasks = useTasks(userId);
  
  if (tasks === undefined) {
    return <div>Loading...</div>;
  }
  
  return (
    <div>
      {tasks.map((task) => (
        <TaskCard key={task._id} task={task} />
      ))}
    </div>
  );
}
```

### Step 6: Create Validation

Add to `lib/validation.ts`:

```typescript
export const taskSchema = z.object({
  title: z.string().min(1, "Title required"),
  description: z.string().optional(),
});
```

### Step 7: Create Form

Create `features/tasks/components/TaskForm.tsx`:

```tsx
export function TaskForm({ userId }: { userId: Id<"users"> }) {
  const form = useForm({
    resolver: zodResolver(taskSchema),
  });
  
  const { createTask } = useTaskMutations();
  
  async function onSubmit(data: TaskFormData) {
    await createTask({ ...data, userId });
    form.reset();
  }
  
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        {/* Form fields */}
      </form>
    </Form>
  );
}
```

### Step 8: Create Page

Create `app/(app)/tasks/page.tsx`:

```tsx
import { TaskList, TaskForm } from "@/features/tasks";

export default function TasksPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/auth/signin");
  
  return (
    <div>
      <h1>Tasks</h1>
      <TaskForm userId={user.id} />
      <TaskList userId={user.id} />
    </div>
  );
}
```

## Feature Checklist

- [ ] Schema defined in `convex/schema.ts`
- [ ] Queries/mutations in `convex/<domain>.ts`
- [ ] Hooks in `features/<domain>/hooks/`
- [ ] Components in `features/<domain>/components/`
- [ ] Validation in `lib/validation.ts`
- [ ] Page in `app/(app)/<domain>/page.tsx`
- [ ] README in `features/<domain>/README.md`
- [ ] Barrel exports in `features/<domain>/index.ts`

## Testing Your Feature

### 1. Manual Testing

- Create a new item
- Update an item
- Delete an item
- Test validation
- Test error states

### 2. Edge Cases

- Empty list
- Long text
- Special characters
- Network errors

### 3. Accessibility

- Keyboard navigation
- Screen reader compatibility
- Focus management

## Using the Feature Scaffold Script

Instead of creating everything manually, use:

```bash
npm run create-feature tasks
```

This creates:
- Feature directory structure
- Basic hooks and components
- README template
- Barrel exports

## ACA Tips

### With Cursor
- Ask: "Create a complete tasks feature with CRUD operations"
- Cursor will scaffold the entire feature

### With Claude
- Describe: "I need a tasks feature where users can create, complete, and delete tasks"
- Claude will plan and implement the feature

## Common Patterns

### List View
- Use `useQuery` to fetch data
- Map over results
- Handle loading/empty states

### Form View
- Use React Hook Form
- Validate with Zod
- Submit to mutation

### Detail View
- Fetch single item by ID
- Display all fields
- Include edit/delete actions

## Next Steps

- Build your own feature
- Use the scaffold script
- Practice the patterns
- Review the [PR Checklist](../checklists/pr-checklist-for-designers.md)

