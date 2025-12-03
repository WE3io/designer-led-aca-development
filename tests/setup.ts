import "@testing-library/jest-dom";
import { vi } from "vitest";

// Mock Convex
vi.mock("convex/react", () => ({
  useQuery: vi.fn(() => undefined),
  useMutation: vi.fn(() => vi.fn()),
}));

