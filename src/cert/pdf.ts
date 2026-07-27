import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

export type CertInput = {
  name: string;
  levelName: string;
  publicId: string;
  issuedAt: Date;
  verifyUrl: string;
  band?: number;
  bandLabel?: string;
};

export async function renderCertificatePdf(
  input: CertInput,
): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  const page = doc.addPage([792, 612]);
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const mono = await doc.embedFont(StandardFonts.CourierBold);
  const ink = rgb(0.06, 0.15, 0.18);
  const lake = rgb(0.07, 0.33, 0.4);
  const lakeDark = rgb(0.04, 0.13, 0.16);
  const amber = rgb(0.86, 0.48, 0.05);
  const paper = rgb(0.97, 0.98, 0.96);
  const soft = rgb(0.86, 0.91, 0.89);

  const center = (
    text: string,
    y: number,
    size: number,
    f = font,
    color = ink,
  ): void => {
    const w = f.widthOfTextAtSize(text, size);
    page.drawText(text, { x: (792 - w) / 2, y, size, font: f, color });
  };

  page.drawRectangle({ x: 0, y: 0, width: 792, height: 612, color: paper });
  page.drawRectangle({ x: 0, y: 0, width: 236, height: 612, color: lakeDark });
  page.drawRectangle({ x: 236, y: 0, width: 8, height: 612, color: amber });
  page.drawRectangle({
    x: 34,
    y: 34,
    width: 724,
    height: 544,
    borderColor: lake,
    borderWidth: 1.5,
  });

  page.drawText("LakeSafe", { x: 58, y: 520, size: 30, font: bold, color: paper });
  page.drawText("Testing Platform", { x: 60, y: 494, size: 11, font: mono, color: soft });
  page.drawText("501(c)(3) water-safety education initiative", {
    x: 58,
    y: 74,
    size: 9,
    font,
    color: soft,
  });

  center("Certificate of Water-Safety Literacy", 486, 27, bold, lakeDark);
  center("This record confirms completion of", 444, 12, font, lake);
  const levelLine =
    input.band !== undefined && input.bandLabel !== undefined
      ? `Certified: ${input.levelName} — ${input.bandLabel}`
      : input.levelName;
  center(levelLine, 416, 17, bold, ink);
  center("by", 375, 11, font, lake);
  center(input.name, 337, 36, bold, ink);

  const issued = input.issuedAt.toISOString().slice(0, 10);
  page.drawRectangle({ x: 290, y: 246, width: 412, height: 82, color: rgb(0.93, 0.96, 0.95) });
  page.drawText("CERTIFICATE ID", { x: 314, y: 295, size: 9, font: mono, color: lake });
  page.drawText(input.publicId, { x: 314, y: 270, size: 18, font: mono, color: lakeDark });
  page.drawText("ISSUED", { x: 548, y: 295, size: 9, font: mono, color: lake });
  page.drawText(issued, { x: 548, y: 270, size: 14, font: bold, color: lakeDark });

  center(`Verify this record at ${input.verifyUrl}`, 176, 11, font, lake);
  center(
    "This credential certifies water-safety literacy only. It does not certify emergency-response or professional aquatic supervision skills.",
    116,
    8.5,
    font,
    ink,
  );

  return doc.save();
}
