# Settings Feature

## Domain Description

The Settings feature allows users to manage their profile and application preferences.

## Structure

- `components/` - Settings UI components
- `hooks/` - Settings-related hooks
- `index.ts` - Barrel exports

## ACA Task Examples

### Adding a new setting

1. Add the setting field to the user schema in `convex/schema.ts`
2. Create a mutation in `convex/users.ts` to update the setting
3. Add the field to `SettingsForm.tsx`
4. Update validation schema in `lib/validation.ts`

## Extension Notes

- To add theme preferences, extend the settings form and store in user document
- To add notification preferences, create a nested settings object in the user schema

