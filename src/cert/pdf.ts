import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

export type CertInput = {
  name: string;
  levelName: string;
  publicId: string;
  issuedAt: Date;
  verifyUrl: string;
};

export async function renderCertificatePdf(
  input: CertInput,
): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  const page = doc.addPage([792, 612]);
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const navy = rgb(0.06, 0.21, 0.36);

  const center = (
    text: string,
    y: number,
    size: number,
    f = font,
  ): void => {
    const w = f.widthOfTextAtSize(text, size);
    page.drawText(text, { x: (792 - w) / 2, y, size, font: f, color: navy });
  };

  page.drawRectangle({
    x: 24,
    y: 24,
    width: 744,
    height: 564,
    borderColor: navy,
    borderWidth: 2,
  });
  center("LakeSafe Initiative", 520, 26, bold);
  center("Certificate of Water-Safety Literacy", 480, 18);
  center("This certifies that", 430, 13);
  center(input.name, 395, 30, bold);
  center(`has completed the ${input.levelName} certification`, 355, 14);
  center(`Issued ${input.issuedAt.toISOString().slice(0, 10)}`, 320, 12);
  center(`Certificate ID: ${input.publicId}`, 150, 12, bold);
  center(`Verify at ${input.verifyUrl}`, 130, 10);
  center(
    "This credential certifies water-safety literacy only. It is not a rescue or lifeguard certification.",
    80,
    9,
  );

  return doc.save();
}
