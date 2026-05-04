import { describe, expect, it } from "vitest";
import { greeting } from "./greeting.js";

describe("greeting", () => {
  it("includes the provided name", () => {
    expect(greeting("Applyz")).toBe("Hello, Applyz! Engineering foundation is live.");
  });

  it("does not return an empty string", () => {
    expect(greeting("anyone").length).toBeGreaterThan(0);
  });
});
