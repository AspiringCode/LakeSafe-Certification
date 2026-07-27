import {
  formatVerificationText,
  getCertificate,
} from "@/server/certificates";

export default async function PublicCertificatePage({
  params,
}: {
  params: Promise<{ publicId: string }>;
}) {
  const { publicId } = await params;
  const cert = await getCertificate(publicId);

  return (
    <main className="min-h-screen bg-slate-50 p-6 text-slate-950">
      <section className="mx-auto max-w-2xl border border-slate-300 bg-white p-6">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-sky-800">
          Certificate record
        </p>
        <h1 className="mb-4 text-2xl font-bold">{publicId}</h1>
        {cert ? (
          <p>
            A certificate record exists for{" "}
            <strong>{cert.nameOnCert}</strong>, {cert.levelName}, issued{" "}
            {cert.issuedAt.toISOString().slice(0, 10)}
            {cert.band != null && cert.bandLabel
              ? `, Band ${cert.band} — ${cert.bandLabel}`
              : ""}
            . This confirms a record
            exists under the name entered at the exam; it does not verify the
            identity of any individual.
          </p>
        ) : (
          <p>No certificate record found for that ID.</p>
        )}
        {cert ? (
          <p className="sr-only">
            {formatVerificationText({
              nameOnCert: cert.nameOnCert,
              levelName: cert.levelName,
              issuedAt: cert.issuedAt,
              band: cert.band,
              bandLabel: cert.bandLabel,
            })}
          </p>
        ) : null}
      </section>
    </main>
  );
}
