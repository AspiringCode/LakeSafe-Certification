import {
  formatVerificationText,
  getCertificate,
} from "@/server/certificates";
import { PublicSiteShell } from "@/components/public/PublicSiteShell";
import { publicTextLinkClassName } from "@/components/public/styles";

export default async function PublicCertificatePage({
  params,
}: {
  params: Promise<{ publicId: string }>;
}) {
  const { publicId } = await params;
  const cert = await getCertificate(publicId);

  return (
    <PublicSiteShell active="verify">
      <section className="bg-[#F6F3DE] px-5 py-14 md:px-8 md:py-20">
        <div className="mx-auto max-w-2xl rounded-lg border border-[#AED8CE] bg-white p-6 shadow-card md:p-8">
        <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#046664]">
          Certificate record
        </p>
        <h1 className="public-heading mt-3 text-3xl font-black text-[#043D2D] md:text-4xl">{publicId}</h1>
        {cert ? (
          <div className="mt-6 border-l-4 border-[#038893] bg-[#AED8CE]/35 p-5 leading-7 text-[#2C2C2C]"><p>
            A certificate record exists for{" "}
            <strong>{cert.nameOnCert}</strong>, {cert.levelName}, issued{" "}
            {cert.issuedAt.toISOString().slice(0, 10)}
            {cert.band != null && cert.bandLabel
              ? `, Band ${cert.band} — ${cert.bandLabel}`
              : ""}
            . This confirms a record
            exists under the name entered at the exam; it does not verify the
            identity of any individual.
          </p></div>
        ) : (
          <div className="mt-6 border-l-4 border-[#FA961C] bg-[#F6F3DE] p-5"><p className="font-semibold text-[#2C2C2C]">No certificate record found for that ID.</p><a className={`${publicTextLinkClassName} mt-4 inline-flex`} href="/verify">Try another certificate ID</a></div>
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
        </div>
      </section>
    </PublicSiteShell>
  );
}
