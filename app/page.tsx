import Image from "next/image";
import {
  BookOpenText,
  ClipboardText,
  Medal,
} from "@phosphor-icons/react/dist/ssr";
import { EntryGateway } from "@/components/home/EntryGateway";

const certificationLevels = [
  { title: "Level 1 · Foundations", audience: "Elementary students" },
  { title: "Level 2 · Applied safety", audience: "Middle school students" },
  { title: "Level 3 · Open Water", audience: "High school students" },
];

const certificationSteps = [
  {
    title: "Learn",
    body: "Build practical knowledge with trusted resources.",
    icon: BookOpenText,
  },
  {
    title: "Test",
    body: "Demonstrate your understanding with an assessment.",
    icon: ClipboardText,
  },
  {
    title: "Verify",
    body: "Earn a certificate and share your achievement.",
    icon: Medal,
  },
];

const navLinkClassName =
  "inline-flex min-h-10 items-center rounded-md px-3 text-sm font-semibold text-ink-soft transition-[background-color,color,transform] duration-200 ease-out hover:bg-brand-50 hover:text-brand-800 active:translate-y-px focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent-300";

export default function Home() {
  return (
    <main className="min-h-[100dvh] overflow-x-hidden bg-surface-raised text-ink">
      <header className="border-b border-brand-100 bg-surface-raised">
        <nav
          aria-label="Primary"
          className="mx-auto flex max-w-[1400px] items-center gap-4 px-5 py-3 md:px-8"
        >
          <a
            className="flex min-w-0 items-center gap-3 rounded-md font-display font-semibold text-brand-900 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent-300"
            href="/"
          >
            <Image
              alt="LakeSafe Initiative"
              className="size-14 shrink-0 object-contain sm:size-16"
              height={270}
              priority
              src="/images/lakesafe-logo.png"
              width={270}
            />
            <span className="text-base sm:text-xl">LakeSafe Testing</span>
          </a>

          <div className="ml-auto flex items-center gap-1">
            <a className={`${navLinkClassName} hidden lg:inline-flex`} href="#overview">
              Overview
            </a>
            <a className={`${navLinkClassName} hidden lg:inline-flex`} href="#how-it-works">
              How it works
            </a>
            <a className={`${navLinkClassName} hidden md:inline-flex`} href="/resources">
              Resources
            </a>
            <a className={`${navLinkClassName} hidden md:inline-flex`} href="/verify">
              Verify certificate
            </a>
            <a
              className="ml-1 inline-flex min-h-11 shrink-0 items-center justify-center rounded-md border border-accent-400 px-3 text-sm font-semibold text-accent-600 transition-[background-color,border-color,color,transform] duration-200 ease-out hover:border-accent-300 hover:bg-accent-300 hover:text-brand-950 active:translate-y-px focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent-300 sm:px-4"
              href="/login"
            >
              Educator sign in
            </a>
          </div>
        </nav>
      </header>

      <section
        aria-labelledby="overview-heading"
        className="border-b border-brand-100 bg-brand-50"
        id="overview"
      >
        <div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-10 md:px-8 md:py-14 lg:grid-cols-[minmax(0,1fr)_minmax(25rem,0.95fr)] lg:items-center lg:gap-14">
          <div>
            <h1
              className="max-w-3xl font-display text-4xl font-semibold leading-[1.08] text-brand-950 md:text-5xl"
              id="overview-heading"
            >
              Learn and certify your water-safety knowledge.
            </h1>
            <p className="mt-6 max-w-3xl text-base leading-8 text-ink-soft md:text-lg">
              LakeSafe Testing builds practical open-water safety knowledge
              through three age-appropriate certification levels. Younger
              learners develop essential habits for staying safe near water,
              middle school students apply those habits to real situations,
              and high school students apply water-safety literacy and advanced
              concepts to earn Certified, Proficient, or Distinguished
              recognition.
            </p>

            <div className="mt-7 grid gap-4 border-y border-brand-100 py-5 sm:grid-cols-3 sm:gap-0">
              {certificationLevels.map((level, index) => (
                <div
                  className={
                    index === 0
                      ? "sm:pr-5"
                      : "border-brand-100 sm:border-l sm:px-5"
                  }
                  key={level.title}
                >
                  <h2 className="text-sm font-semibold text-brand-700">
                    {level.title}
                  </h2>
                  <p className="mt-1 text-sm text-ink-soft">{level.audience}</p>
                </div>
              ))}
            </div>

            <p className="mt-5 text-sm leading-6 text-ink-soft">
              Each level includes study resources, an assessment, and a
              verifiable certificate.
            </p>
            <a
              className="mt-5 inline-flex min-h-12 items-center justify-center rounded-md bg-brand-800 px-5 text-base font-semibold text-ink-inverse shadow-low transition-[background-color,color,transform] duration-200 ease-out hover:bg-accent-300 hover:text-brand-950 active:translate-y-px focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent-300"
              href="#paths"
            >
              Explore the certification levels
            </a>
          </div>

          <figure>
            <Image
              alt="LakeSafe students and community partners at Confluence 2026"
              className="aspect-[4/3] w-full rounded-md object-cover object-center"
              height={1446}
              priority
              sizes="(min-width: 1024px) 44vw, 100vw"
              src="/images/lakesafe-confluence-2026.jpg"
              width={2939}
            />
            <figcaption className="mt-3 text-sm leading-6 text-ink-muted">
              LakeSafe students and community partners at Confluence 2026.
            </figcaption>
          </figure>
        </div>
      </section>

      <section
        aria-labelledby="certification-flow-heading"
        className="border-b border-brand-100 bg-surface-raised"
        id="how-it-works"
      >
        <div className="mx-auto max-w-[1400px] px-5 py-9 md:px-8 md:py-10">
          <h2
            className="font-display text-2xl font-semibold text-brand-950"
            id="certification-flow-heading"
          >
            How certification works
          </h2>
          <ol className="mt-6 grid gap-6 md:grid-cols-3 md:gap-24">
            {certificationSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <li
                  className="relative grid grid-cols-[2.5rem_4.5rem_minmax(0,1fr)] items-center gap-3"
                  key={step.title}
                >
                  <span className="flex size-10 items-center justify-center rounded-full border border-brand-200 bg-brand-50 text-sm font-semibold text-brand-900">
                    {index + 1}
                  </span>
                  <Icon
                    aria-hidden="true"
                    className="text-brand-900"
                    size={64}
                    weight="regular"
                  />
                  <div>
                    <h3 className="text-base font-semibold text-ink">{step.title}</h3>
                    <p className="mt-1 max-w-[15rem] text-sm leading-5 text-ink-soft">
                      {step.body}
                    </p>
                  </div>
                  {index < certificationSteps.length - 1 ? (
                    <span
                      aria-hidden="true"
                      className="absolute -right-[5.25rem] top-1/2 hidden h-px w-[4.5rem] -translate-y-1/2 bg-brand-300 md:block"
                      data-flow-connector
                    />
                  ) : null}
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <EntryGateway />

      <footer className="border-t border-brand-100 bg-surface-raised">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-3 px-5 py-6 text-sm text-ink-soft md:flex-row md:items-center md:justify-between md:px-8">
          <p className="font-semibold text-ink">LakeSafe Testing</p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              className="font-semibold text-brand-800 underline underline-offset-4 transition-colors hover:text-accent-600"
              href="/resources"
            >
              Study resources
            </a>
            <a
              className="font-semibold text-brand-800 underline underline-offset-4 transition-colors hover:text-accent-600"
              href="/verify"
            >
              Verify a certificate
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
