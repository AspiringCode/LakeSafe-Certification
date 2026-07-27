import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import { certificates } from "@/db/schema";

export type CertRecord = typeof certificates.$inferSelect;

export async function getCertificate(
  publicId: string,
): Promise<CertRecord | null> {
  const [record] = await db
    .select()
    .from(certificates)
    .where(eq(certificates.publicId, publicId));
  return record ?? null;
}

export function formatVerificationText(input: {
  nameOnCert: string;
  levelName: string;
  issuedAt: Date;
  band?: number | null;
  bandLabel?: string | null;
}): string {
  const bandSuffix =
    input.band != null && input.bandLabel
      ? `, Band ${input.band} — ${input.bandLabel}`
      : "";
  return `A certificate record exists for ${input.nameOnCert}, ${input.levelName}, issued ${input.issuedAt.toISOString().slice(0, 10)}${bandSuffix}. This confirms a record exists under the name entered at the exam; it does not verify the identity of any individual.`;
}
