import { describe, expect, it } from "vitest";
import { assertSessionAcceptsStarts } from "./attempts";

describe("assertSessionAcceptsStarts", () => {
  it("allows open sessions", () => {
    expect(() => assertSessionAcceptsStarts({ status: "open" })).not.toThrow();
  });

  it("rejects closed sessions", () => {
    expect(() => assertSessionAcceptsStarts({ status: "closed" })).toThrow(
      "This exam session is closed",
    );
  });
});
