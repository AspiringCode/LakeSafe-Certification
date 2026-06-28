import { describe, it, expect } from "vitest";
import { studyGuideLevels } from "./study-guide";
import { topicSlug } from "@/server/results";

describe("study guide content", () => {
  it("uses result-compatible topic anchors", () => {
    const topics = studyGuideLevels.flatMap((level) => level.topics);
    expect(topics.map((topic) => topic.id)).toContain(topicSlug("Life jackets"));
    expect(topics.map((topic) => topic.id)).toContain(
      topicSlug("Signs and symbols"),
    );
  });

  it("does not use restricted credential wording", () => {
    const text = JSON.stringify(studyGuideLevels);
    expect(text).not.toMatch(/\b(rescue|lifeguard|competition)\b/i);
  });
});
