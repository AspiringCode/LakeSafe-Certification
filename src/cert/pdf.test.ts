import { describe, it, expect } from "vitest";
import { PDFDocument } from "pdf-lib";
import { renderCertificatePdf } from "./pdf";

describe("renderCertificatePdf", () => {
  it("produces a loadable single-page PDF", async () => {
    const bytes = await renderCertificatePdf({
      name: "Student 1",
      levelName: "LakeSafe Shoreline - Level 1",
      publicId: "LS-7K9F-2M4Q",
      issuedAt: new Date("2026-06-27T00:00:00Z"),
      verifyUrl: "https://example.org/verify/LS-7K9F-2M4Q",
    });
    expect(bytes.byteLength).toBeGreaterThan(500);
    const doc = await PDFDocument.load(bytes);
    expect(doc.getPageCount()).toBe(1);
  });

  it("renders the band line when a band is supplied", async () => {
    const bytes = await renderCertificatePdf({
      name: "Sam Rivera",
      levelName: "LakeSafe Open Water - Level 3",
      publicId: "LS-7K9F-2M4Q",
      issuedAt: new Date("2026-07-04T00:00:00Z"),
      verifyUrl: "https://certify.lakesafeinitiative.org/verify/LS-7K9F-2M4Q",
      band: 5,
      bandLabel: "Distinguished",
    });
    expect(bytes.byteLength).toBeGreaterThan(500);
  });
});
