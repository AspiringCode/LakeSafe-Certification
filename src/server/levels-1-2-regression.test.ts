import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import { parse } from "yaml";
import { LevelSeedSchema } from "@/content/types";
import { renderCertificatePdf } from "@/cert/pdf";
import { PDFDocument } from "pdf-lib";

describe("Levels 1-2 remain unwindowed", () => {
  for (const file of ["level-1.yaml", "level-2.yaml"]) {
    it(`${file} is not windowed and has no topic weights`, () => {
      const seed = LevelSeedSchema.parse(
        parse(readFileSync(path.join(process.cwd(), "content", "levels", file), "utf8")),
      );
      expect(seed.windowed).toBe(false);
      expect(seed.topicWeights).toBeUndefined();
    });
  }

  it("still renders a bandless certificate", async () => {
    const bytes = await renderCertificatePdf({
      name: "Student 1",
      levelName: "LakeSafe Shoreline - Level 1",
      publicId: "LS-AAAA-BBBB",
      issuedAt: new Date("2026-07-22T00:00:00Z"),
      verifyUrl: "https://certify.lakesafeinitiative.org/verify/LS-AAAA-BBBB",
    });
    expect((await PDFDocument.load(bytes)).getPageCount()).toBe(1);
  });
});
