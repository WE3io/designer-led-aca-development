#!/usr/bin/env tsx

/**
 * Feature scaffolding script.
 * Generates a new feature with the standard structure.
 *
 * Usage: npm run create-feature <feature-name>
 */

import { writeFileSync, mkdirSync, existsSync } from "fs";
import { join } from "path";

const featureName = process.argv[2];

if (!featureName) {
  console.error("Usage: npm run create-feature <feature-name>");
  process.exit(1);
}

const featureDir = join(process.cwd(), "features", featureName);
const componentsDir = join(featureDir, "components");
const hooksDir = join(featureDir, "hooks");

// Create directories
if (existsSync(featureDir)) {
  console.error(`Feature ${featureName} already exists!`);
  process.exit(1);
}

mkdirSync(featureDir, { recursive: true });
mkdirSync(componentsDir, { recursive: true });
mkdirSync(hooksDir, { recursive: true });

// Create index.ts
const indexContent = `/**
 * Barrel exports for the ${featureName} feature.
 */

export { ${capitalize(featureName)}List } from "./components/${capitalize(featureName)}List";
export { use${capitalize(featureName)} } from "./hooks/use${capitalize(featureName)}";
`;

writeFileSync(join(featureDir, "index.ts"), indexContent);

// Create README.md
const readmeContent = `# ${capitalize(featureName)} Feature

## Domain Description

[Describe what this feature does]

## Structure

- \`components/\` - React components for ${featureName}
- \`hooks/\` - Custom hooks wrapping Convex queries/mutations
- \`index.ts\` - Barrel exports for easier imports

## ACA Task Examples

### Adding a new field

1. Update \`convex/schema.ts\` to add the field
2. Update \`lib/validation.ts\` to add validation
3. Update form components to include the new field
4. Update display components to show the new field

## Extension Notes

[Add notes about how to extend this feature]
`;

writeFileSync(join(featureDir, "README.md"), readmeContent);

// Create hook file
const hookContent = `"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";

/**
 * Hook to fetch ${featureName} data.
 * This hook wraps Convex queries - UI components should use this instead of calling Convex directly.
 *
 * @param userId - The ID of the user
 * @returns Array of ${featureName} documents, or undefined while loading
 */
export function use${capitalize(featureName)}(userId: Id<"users">) {
  // TODO: Replace with actual query
  // return useQuery(api.${featureName}.get${capitalize(featureName)}ByUser, { userId });
  return undefined;
}
`;

writeFileSync(join(hooksDir, `use${capitalize(featureName)}.ts`), hookContent);

// Create component file
const componentContent = `"use client";

/**
 * CORE-TASK-XX:
 * Instructions:
 * 1. Fetch ${featureName} data using use${capitalize(featureName)} hook
 * 2. Display ${featureName} in a list/table format
 * 3. Add appropriate styling with Tailwind CSS
 */

import { use${capitalize(featureName)} } from "../hooks/use${capitalize(featureName)}";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Id } from "@/convex/_generated/dataModel";

interface ${capitalize(featureName)}ListProps {
  userId: Id<"users">;
}

export function ${capitalize(featureName)}List({ userId }: ${capitalize(featureName)}ListProps) {
  const ${featureName} = use${capitalize(featureName)}(userId);

  if (${featureName} === undefined) {
    return <div>Loading...</div>;
  }

  if (${featureName}.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>${capitalize(featureName)}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">No ${featureName} found.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {/* TODO: Implement ${featureName} list display */}
    </div>
  );
}
`;

writeFileSync(
  join(componentsDir, `${capitalize(featureName)}List.tsx`),
  componentContent
);

console.log(`✅ Feature ${featureName} created successfully!`);
console.log(`📁 Location: ${featureDir}`);
console.log(`\nNext steps:`);
console.log(`1. Update convex/schema.ts to add ${featureName} table`);
console.log(`2. Create convex/${featureName}.ts with queries/mutations`);
console.log(`3. Update hooks/use${capitalize(featureName)}.ts to use the query`);
console.log(`4. Implement components/${capitalize(featureName)}List.tsx`);

function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

