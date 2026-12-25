import { vi } from "vitest";

// Outside Next.js, this package throws as soon as it is imported
vi.mock("server-only", () => ({}));
