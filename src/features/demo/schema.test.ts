import { describe, expect, it } from "vitest";
import { createNoteSchema } from "./schema";

describe("createNoteSchema", () => {
  it("trims the content", () => {
    expect(createNoteSchema.parse({ content: "  Hello " })).toEqual({
      content: "Hello",
    });
  });

  it.each(["", "   ", "a".repeat(201)])("rejects %j", (content) => {
    expect(createNoteSchema.safeParse({ content }).success).toBe(false);
  });
});
