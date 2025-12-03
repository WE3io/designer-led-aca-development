# PR Checklist for Designers

Use this checklist before submitting a pull request.

## Pre-Submission

- [ ] Code follows the repository conventions
- [ ] All files are in safe zones (not protected zones)
- [ ] No `any` types used
- [ ] TypeScript compiles without errors
- [ ] ESLint passes (`npm run lint`)

## Code Quality

- [ ] Components are properly typed
- [ ] Hooks wrap Convex queries/mutations (no direct calls)
- [ ] Forms use React Hook Form + Zod
- [ ] Loading and error states handled
- [ ] Accessibility considered (ARIA labels, keyboard nav)

## Testing

- [ ] Feature works as expected
- [ ] Edge cases tested (empty states, errors)
- [ ] No console errors
- [ ] Responsive design tested

## Documentation

- [ ] README updated if adding new feature
- [ ] Complex logic commented
- [ ] CORE-TASK comments added if applicable
- [ ] PATTERN tags added for semantic search

## ACA-Generated Code

- [ ] Reviewed all ACA-generated code
- [ ] Understood what was generated
- [ ] Tested functionality
- [ ] Added explanation for large changes

## Final Checks

- [ ] CI checks will pass
- [ ] No merge conflicts
- [ ] Branch is up to date
- [ ] Description explains changes

## Protected Zones

If modifying protected zones:
- [ ] Engineering team notified
- [ ] Approval obtained
- [ ] Security implications considered
- [ ] Breaking changes documented

## Submission

- [ ] PR title is descriptive
- [ ] PR description explains changes
- [ ] Screenshots included (if UI changes)
- [ ] Related issues linked

