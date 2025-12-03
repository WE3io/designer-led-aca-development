#!/usr/bin/env tsx

/**
 * Development seed script.
 * Seeds the Convex database with sample data for development.
 *
 * Usage: npm run seed
 *
 * Note: This script should be run after Convex is set up.
 * It uses Convex mutations to create sample data.
 */

import { ConvexHttpClient } from "convex/browser";
import { api } from "../convex/_generated/api";

const CONVEX_URL = process.env.NEXT_PUBLIC_CONVEX_URL;

if (!CONVEX_URL) {
  console.error("NEXT_PUBLIC_CONVEX_URL environment variable is not set");
  process.exit(1);
}

const client = new ConvexHttpClient(CONVEX_URL);

async function seed() {
  console.log("🌱 Seeding database...");

  try {
    // Create test users
    console.log("Creating test users...");
    const user1Id = await client.mutation(api.users.createUser, {
      email: "alice@example.com",
      name: "Alice",
    });
    console.log(`✅ Created user: ${user1Id}`);

    const user2Id = await client.mutation(api.users.createUser, {
      email: "bob@example.com",
      name: "Bob",
    });
    console.log(`✅ Created user: ${user2Id}`);

    // Create sample projects
    console.log("Creating sample projects...");
    const project1Id = await client.mutation(api.projects.createProject, {
      title: "Website Redesign",
      description: "Redesign the company website with modern UI",
      status: "in-progress",
      ownerId: user1Id,
    });
    console.log(`✅ Created project: ${project1Id}`);

    const project2Id = await client.mutation(api.projects.createProject, {
      title: "Mobile App",
      description: "Build a mobile app for iOS and Android",
      status: "draft",
      ownerId: user1Id,
    });
    console.log(`✅ Created project: ${project2Id}`);

    const project3Id = await client.mutation(api.projects.createProject, {
      title: "API Integration",
      description: "Integrate with third-party API",
      status: "completed",
      ownerId: user2Id,
    });
    console.log(`✅ Created project: ${project3Id}`);

    console.log("\n✅ Seeding complete!");
    console.log("\nSample data created:");
    console.log(`- 2 users`);
    console.log(`- 3 projects`);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
}

seed();

