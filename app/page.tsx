import { EntryGateway } from "@/components/home/EntryGateway";

const sessionSteps = [
  {
    title: "Prepare",
    body: "An educator creates a roster using the labels their group already recognizes.",
  },
  {
    title: "Open",
    body: "The educator opens a level and gives each student a short, single-use code.",
  },
  {
    title: "Complete",
    body: "Students enter their codes and complete the timed literacy assessment.",
  },
  {
    title: "Review",
    body: "The educator reviews results and directs students to the relevant study topics.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-surface-base text-ink">
      <header className="border-b border-brand-100">
        <nav
          aria-label="Primary"
          className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-5 md:px-8"
        >
          <a
            href="/"
            className="font-display text-lg font-semibold text-brand-900"
          >
            LakeSafe Testing
          </a>
          <div className="flex flex-wrap items-center gap-1 sm:gap-2">
            <a
              className="min-h-10 rounded-md px-3 py-2 text-sm font-semibold text-ink-soft hover:bg-brand-50 hover:text-brand-800"
              href="/resources"
            >
              Resources
            </a>
            <a
              className="min-h-10 rounded-md px-3 py-2 text-sm font-semibold text-ink-soft hover:bg-brand-50 hover:text-brand-800"
              href="/verify"
            >
              Verify certificate
            </a>
          </div>
        </nav>
      </header>

      <EntryGateway />

      <section className="border-t border-brand-100">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:px-8 md:py-16 lg:grid-cols-[minmax(0,1.3fr)_minmax(18rem,0.9fr)] lg:gap-12">
          <section aria-labelledby="session-flow-heading">
            <h2
              id="session-flow-heading"
              className="font-display text-3xl font-semibold text-ink"
            >
              How a session works
            </h2>
            <ol className="mt-8 space-y-5">
              {sessionSteps.map((step, index) => (
                <li
                  key={step.title}
                  className="grid gap-3 border-t border-brand-100 pt-5 sm:grid-cols-[3rem_1fr]"
                >
                  <span className="flex size-11 items-center justify-center rounded-md bg-accent-100 font-mono text-sm font-semibold text-accent-900">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-mono text-xs font-semibold uppercase text-brand-700">
                      {step.title}
                    </p>
                    <p className="mt-2 max-w-2xl leading-7 text-ink-soft">
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section
            aria-labelledby="group-settings-heading"
            className="self-start rounded-md border border-brand-200 bg-brand-50 p-6"
          >
            <h2
              id="group-settings-heading"
              className="font-display text-2xl font-semibold text-brand-950"
            >
              Designed for group settings
            </h2>
            <p className="mt-4 leading-7 text-brand-900">
              For classroom and group settings, only adults create accounts.
              Students enter with session codes, and rosters use
              educator-assigned labels rather than child-owned profiles.
              Certificate verification confirms that a LakeSafe record
              exists; it does not verify identity.
            </p>
          </section>
        </div>
      </section>

      <footer className="border-t border-brand-100">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-sm text-ink-soft md:flex-row md:items-center md:justify-between md:px-8">
          <p className="font-semibold text-ink">LakeSafe Testing</p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              className="font-semibold text-brand-800 underline underline-offset-4"
              href="/resources"
            >
              Study resources
            </a>
            <a
              className="font-semibold text-brand-800 underline underline-offset-4"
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
