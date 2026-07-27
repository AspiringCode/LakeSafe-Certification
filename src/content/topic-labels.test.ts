import { describe, it, expect } from "vitest";
import { topicDisplayLabel } from "./topic-labels";

describe("topicDisplayLabel", () => {
  it("remaps the rescue-worded Level 3 topic to a display-safe label", () => {
    expect(topicDisplayLabel("Rescue priority chain and bystander action")).toBe(
      "Response priority and bystander action",
    );
  });

  it("passes through topics with no mapping unchanged", () => {
    expect(topicDisplayLabel("Cold-water physiology")).toBe("Cold-water physiology");
  });
});
