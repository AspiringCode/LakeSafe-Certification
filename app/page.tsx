import Image from "next/image";
import { Badge } from "@/ui/Badge";
import { Card } from "@/ui/Card";

const flow = [
  {
    title: "Educators prepare roster labels",
    body: "Use labels such as Table A or Student 4. Keep the real-name map outside LakeSafe.",
  },
  {
    title: "Learners enter a short code",
    body: "Each learner gets one code for the active classroom session and completes a timed literacy exam.",
  },
  {
    title: "Topic gaps point to review",
    body: "Results link back to public study-guide anchors so learners can revisit the exact topic.",
  },
  {
    title: "Passing records can be verified",
    body: "Certificates contain a public record ID and verification URL, without claiming identity verification.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-surface-base text-ink">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-8" aria-label="Primary">
        <a href="/" className="font-display text-lg font-semibold text-brand-900">
          LakeSafe Testing
        </a>
        <div className="flex items-center gap-2">
          <a className="hidden min-h-10 items-center px-3 text-sm font-semibold text-ink-soft hover:text-brand-800 sm:inline-flex" href="/resources">
            Resources
          </a>
          <a
            className="inline-flex min-h-10 items-center rounded-md border border-brand-200 bg-surface-raised px-3 text-sm font-semibold text-brand-900 shadow-low transition hover:bg-brand-50"
            href="/login"
          >
            Sign in
          </a>
        </div>
      </nav>

      <section className="relative mx-auto max-w-7xl px-5 pb-24 pt-12 md:px-8 md:pb-32 md:pt-20">
        <div className="mx-auto max-w-6xl text-center">
          <Badge tone="brand">Free water-safety literacy certification</Badge>
          <h1 className="mx-auto mt-7 max-w-6xl font-display text-4xl font-semibold leading-[1.05] text-brand-950 md:text-6xl">
            A classroom-ready way to assess water-safety literacy.
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-ink-soft md:text-xl">
            LakeSafe Testing helps educators and community programs run leveled exams, review topic gaps, and issue verifiable certificate records without collecting child personal details.
          </p>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row">
            <a
              className="inline-flex min-h-12 items-center justify-center rounded-md bg-brand-800 px-5 text-base font-semibold text-ink-inverse shadow-low transition hover:bg-brand-700"
              href="/login"
            >
              Educator sign in
            </a>
            <a
              className="inline-flex min-h-12 items-center justify-center rounded-md border border-brand-200 bg-surface-raised px-5 text-base font-semibold text-brand-900 shadow-low transition hover:bg-brand-50"
              href="/exam"
            >
              Enter exam code
            </a>
            <a
              className="inline-flex min-h-12 items-center justify-center rounded-md border border-brand-200 bg-surface-raised px-5 text-base font-semibold text-brand-900 shadow-low transition hover:bg-brand-50"
              href="/verify"
            >
              Verify a certificate
            </a>
          </div>
        </div>

        <div className="mt-16 grid grid-flow-dense gap-4 md:grid-cols-12">
          <Card className="overflow-hidden p-0 md:col-span-7" tone="raised">
            <div className="grid min-h-[23rem] md:grid-cols-[1fr_16rem]">
              <div className="p-6 md:p-8">
                <h2 className="font-display text-2xl font-semibold text-ink">Built for classrooms, camps, and volunteer programs</h2>
                <p className="mt-4 max-w-xl leading-7 text-ink-soft">
                  Educators manage sessions and access codes. Learners only need a code, a display label, and time to complete the exam.
                </p>
                <a className="mt-8 inline-flex font-semibold text-brand-800 underline underline-offset-4" href="/resources">
                  Open the study guide
                </a>
              </div>
              <div className="relative min-h-52 bg-brand-900">
                <Image
                  src="/signage/life-jacket-station.svg"
                  alt="Life jacket station symbol"
                  fill
                  className="object-contain p-10 transition duration-700 ease-out hover:scale-105"
                  priority
                />
              </div>
            </div>
          </Card>
          <Card className="md:col-span-5" tone="brand">
            <h2 className="font-display text-2xl font-semibold">Privacy posture first</h2>
            <p className="mt-4 leading-7 text-brand-50">
              Roster entries are labels, not child accounts. Certificate verification confirms that a record exists under the typed name; it does not verify identity.
            </p>
          </Card>
          {flow.slice(0, 3).map((item) => (
            <Card key={item.title} className="md:col-span-4" tone="plain">
              <h3 className="font-semibold text-ink">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-ink-soft">{item.body}</p>
            </Card>
          ))}
        </div>

        <section className="mt-28 grid gap-8 border-y border-brand-100 py-12 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="font-display text-3xl font-semibold text-ink">From code to certificate record</h2>
            <p className="mt-4 leading-7 text-ink-soft">
              The platform keeps the testing workflow narrow: code entry, timed questions, server-side scoring, and a public verification record when a learner passes.
            </p>
          </div>
          <ol className="space-y-4">
            {flow.map((item, index) => (
              <li key={item.title} className="grid gap-3 rounded-lg border border-brand-100 bg-surface-raised p-4 shadow-low sm:grid-cols-[3rem_1fr]">
                <span className="flex size-11 items-center justify-center rounded-md bg-accent-200 font-mono font-semibold text-accent-900">
                  {index + 1}
                </span>
                <span>
                  <strong className="block text-ink">{item.title}</strong>
                  <span className="mt-1 block text-sm leading-6 text-ink-soft">{item.body}</span>
                </span>
              </li>
            ))}
          </ol>
        </section>
      </section>
    </main>
  );
}
