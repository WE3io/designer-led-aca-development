# UI Refactoring and Bugfixing

## Objectives

By the end of this module, you will:
- Refactor components for reusability
- Fix common UI bugs
- Improve accessibility
- Optimize performance

## Refactoring Principles

### 1. Extract Reusable Components

If you see repeated code, extract it:

**Before:**
```tsx
<div className="flex items-center gap-2 p-4 bg-card rounded-lg">
  <h3>Project A</h3>
  <Badge>Active</Badge>
</div>
<div className="flex items-center gap-2 p-4 bg-card rounded-lg">
  <h3>Project B</h3>
  <Badge>Completed</Badge>
</div>
```

**After:**
```tsx
<ProjectCard title="Project A" status="active" />
<ProjectCard title="Project B" status="completed" />
```

### 2. Use Props for Customization

Make components flexible:

```tsx
interface ProjectCardProps {
  title: string;
  status: ProjectStatus;
  description?: string;
  onEdit?: () => void;
}
```

### 3. Create Composable Patterns

Use compound components:

```tsx
<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
  </CardHeader>
  <CardContent>Content</CardContent>
</Card>
```

## Common UI Bugs

### 1. Missing Loading States

**Problem:**
```tsx
const projects = useProjects(ownerId);
return projects.map(...); // Crashes if undefined
```

**Fix:**
```tsx
const projects = useProjects(ownerId);
if (projects === undefined) {
  return <div>Loading...</div>;
}
return projects.map(...);
```

### 2. Missing Error Handling

**Problem:**
```tsx
async function handleSubmit() {
  await createProject(data); // No error handling
}
```

**Fix:**
```tsx
async function handleSubmit() {
  try {
    await createProject(data);
    // Show success
  } catch (error) {
    // Show error message
    console.error(error);
  }
}
```

### 3. Accessibility Issues

**Problem:**
```tsx
<button onClick={handleClick}>Click me</button>
```

**Fix:**
```tsx
<Button onClick={handleClick} aria-label="Create project">
  Create Project
</Button>
```

## Accessibility Best Practices

### 1. Use Semantic HTML

```tsx
// Good
<nav>
  <ul>
    <li><a href="/">Home</a></li>
  </ul>
</nav>

// Bad
<div onClick={goHome}>Home</div>
```

### 2. Add ARIA Labels

```tsx
<Button aria-label="Delete project">
  <Trash2 className="h-4 w-4" />
</Button>
```

### 3. Keyboard Navigation

Ensure all interactive elements are keyboard accessible:
- Use `<button>` not `<div>` for buttons
- Use proper form elements
- Add focus styles

## Performance Optimization

### 1. Memoize Expensive Calculations

```tsx
const filteredProjects = useMemo(() => {
  return projects.filter(p => p.status === filter);
}, [projects, filter]);
```

### 2. Lazy Load Components

```tsx
const HeavyComponent = lazy(() => import("./HeavyComponent"));

<Suspense fallback={<div>Loading...</div>}>
  <HeavyComponent />
</Suspense>
```

### 3. Optimize Re-renders

```tsx
// Memoize callbacks
const handleClick = useCallback(() => {
  // ...
}, [dependencies]);

// Memoize components
const ProjectCard = memo(({ project }) => {
  // ...
});
```

## Refactoring Workflow

1. **Identify duplication** - Look for repeated patterns
2. **Extract component** - Create reusable component
3. **Test** - Ensure functionality works
4. **Update usages** - Replace old code
5. **Verify** - Check all pages still work

## ACA Tips

### With Cursor
- Ask: "Refactor this component to be more reusable"
- Cursor will suggest extraction patterns

### With Claude
- Describe: "This component has accessibility issues, fix them"
- Claude will add ARIA labels and semantic HTML

### With Cody
- Search for: "components with similar structure"
- Find patterns to refactor

## Debugging Tips

### 1. Use React DevTools
- Inspect component props
- Check component tree
- Profile performance

### 2. Check Console
- Look for TypeScript errors
- Check for runtime errors
- Verify API calls

### 3. Test Edge Cases
- Empty states
- Loading states
- Error states
- Large datasets

## Practice Tasks

1. Refactor a component to be reusable
2. Fix an accessibility issue
3. Add loading/error states
4. Optimize a slow component

## Next Steps

- Practice refactoring components
- Fix bugs in existing code
- Move to [06-end-to-end-feature.md](06-end-to-end-feature.md)

