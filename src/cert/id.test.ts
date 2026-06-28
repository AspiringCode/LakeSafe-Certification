import { describe, it, expect } from "vitest";
import { generatePublicId } from "./id";

describe("generatePublicId", () => {
  it("matches the LS-XXXX-XXXX format", () => {
    expect(generatePublicId()).toMatch(/^LS-[A-Z0-9]{4}-[A-Z0-9]{4}$/);
  });

  it("excludes ambiguous characters", () => {
    for (let i = 0; i < 200; i++) {
      expect(generatePublicId()).not.toMatch(/[OosIl01]/);
    }
  });

  it("is highly unlikely to collide", () => {
    const ids = new Set(Array.from({ length: 1000 }, () => generatePublicId()));
    expect(ids.size).toBeGreaterThan(995);
  });
});
