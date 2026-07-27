import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { parse } from "yaml";
import { LevelSeedSchema } from "./types";
import { validateLevelSeed } from "./validate";

describe("committed seed files", () => {
  const dir = path.join(process.cwd(), "content", "levels");
  const files = readdirSync(dir).filter((x) => x.endsWith(".yaml"));

  it("includes Level 1, Level 2, and Level 3 seeds", () => {
    expect(files.sort()).toEqual(["level-1.yaml", "level-2.yaml", "level-3.yaml"]);
  });

  for (const f of files) {
    it(`${f} parses and passes validation`, () => {
      const seed = LevelSeedSchema.parse(
        parse(readFileSync(path.join(dir, f), "utf8")),
      );
      expect(validateLevelSeed(seed, { checkImages: true })).toEqual([]);
    });
  }
});
