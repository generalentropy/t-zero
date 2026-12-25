import { describe, expect, it } from "vitest";
import { formatDate } from "@/lib/format-date";

describe("formatDate", () => {
  it("formats a date in English by default", () => {
    expect(formatDate(new Date(2025, 0, 5))).toBe("Jan 5, 2025");
  });

  it("accepts an ISO string", () => {
    expect(formatDate("2025-01-05T12:00:00")).toBe("Jan 5, 2025");
  });

  it("uses the given locale", () => {
    expect(formatDate(new Date(2025, 0, 5), "fr-FR")).toBe("5 janv. 2025");
  });
});
