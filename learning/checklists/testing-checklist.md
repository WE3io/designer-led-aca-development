# Testing Checklist

## Unit Testing

### Components
- [ ] Component renders correctly
- [ ] Props are handled properly
- [ ] Event handlers work
- [ ] Conditional rendering works
- [ ] Loading states display
- [ ] Error states display

### Hooks
- [ ] Hook returns correct data
- [ ] Loading state handled
- [ ] Error state handled
- [ ] Mutations work correctly
- [ ] Optimistic updates work

### Utilities
- [ ] Functions return expected values
- [ ] Edge cases handled
- [ ] Error cases handled
- [ ] Type safety maintained

## Integration Testing

### Forms
- [ ] Form submission works
- [ ] Validation errors display
- [ ] Success states handled
- [ ] Error states handled
- [ ] Form resets after submission

### Data Flow
- [ ] Data flows: UI → Hook → Convex → Database
- [ ] Updates reflect in UI
- [ ] Real-time updates work
- [ ] Optimistic updates work

## E2E Testing

### Critical Flows
- [ ] User can sign in
- [ ] User can create item
- [ ] User can update item
- [ ] User can delete item
- [ ] User can view list

### Edge Cases
- [ ] Empty states display
- [ ] Error states display
- [ ] Network errors handled
- [ ] Large datasets handled

## Accessibility Testing

- [ ] Keyboard navigation works
- [ ] Screen reader compatible
- [ ] Focus management correct
- [ ] ARIA labels present
- [ ] Color contrast sufficient

## Performance Testing

- [ ] Page loads quickly
- [ ] No unnecessary re-renders
- [ ] Large lists perform well
- [ ] Images optimized
- [ ] Code splitting works

## Browser Testing

- [ ] Chrome/Edge works
- [ ] Firefox works
- [ ] Safari works
- [ ] Mobile browsers work
- [ ] Responsive design works

## Test Coverage Goals

- Critical paths: 100%
- Core features: 80%+
- Utilities: 90%+
- Components: 70%+

## Writing Tests

### Component Test Example
```typescript
import { render, screen } from "@testing-library/react";
import { ProjectCard } from "./ProjectCard";

test("renders project title", () => {
  const project = { title: "Test Project", status: "active" };
  render(<ProjectCard project={project} />);
  expect(screen.getByText("Test Project")).toBeInTheDocument();
});
```

### Hook Test Example
```typescript
import { renderHook } from "@testing-library/react";
import { useProjects } from "./useProjects";

test("returns projects for owner", () => {
  const { result } = renderHook(() => useProjects(ownerId));
  expect(result.current).toBeDefined();
});
```

## Running Tests

```bash
# Unit tests
npm test

# E2E tests
npm run test:e2e

# Watch mode
npm test -- --watch
```

## Test Files Location

- Unit tests: `tests/unit/`
- E2E tests: `tests/e2e/`
- Component tests: Co-located or in `tests/unit/components/`

## Best Practices

1. **Test behavior, not implementation**
2. **Use descriptive test names**
3. **Keep tests simple and focused**
4. **Mock external dependencies**
5. **Test edge cases**
6. **Maintain test coverage**

