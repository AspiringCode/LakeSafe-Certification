import { NextResponse } from "next/server";
import { renderCertificatePdf } from "@/cert/pdf";
import { getCertificate } from "@/server/certificates";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ publicId: string }> },
) {
  const { publicId } = await params;
  const cert = await getCertificate(publicId);
  if (!cert) {
    return NextResponse.json({ error: "Certificate not found" }, { status: 404 });
  }

  const baseUrl =
    process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";
  const bytes = await renderCertificatePdf({
    name: cert.nameOnCert,
    levelName: cert.levelName,
    publicId: cert.publicId,
    issuedAt: cert.issuedAt,
    verifyUrl: `${baseUrl}/verify/${cert.publicId}`,
    band: cert.band ?? undefined,
    bandLabel: cert.bandLabel ?? undefined,
  });

  return new Response(bytes as BodyInit, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${cert.publicId}.pdf"`,
    },
  });
}
