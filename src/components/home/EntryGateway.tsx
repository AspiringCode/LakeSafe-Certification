import { BookOpenText } from "@phosphor-icons/react/dist/ssr";
import { ExamCodeForm } from "@/components/exam/ExamCodeForm";

const lightCardClassName =
  "flex min-h-full flex-col rounded-md border border-brand-200 bg-surface-raised p-5 shadow-low";

const lightActionClassName =
  "mt-auto inline-flex min-h-12 w-full items-center justify-center rounded-md border border-brand-300 px-5 text-base font-semibold text-brand-800 transition-[background-color,border-color,color,transform] duration-200 ease-out hover:border-accent-300 hover:bg-accent-300 hover:text-brand-950 active:translate-y-px focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent-300";

export function EntryGateway() {
  return (
    <section className="bg-brand-50" id="paths">
      <div className="mx-auto max-w-[1400px] px-5 py-12 md:px-8 md:py-14">
        <h2 className="font-display text-3xl font-semibold text-brand-950">
          Choose your path
        </h2>

        <div className="mt-6 grid items-stretch gap-4 lg:grid-cols-3">
          <section
            aria-labelledby="resources-path-heading"
            className={lightCardClassName}
          >
            <div className="grid grid-cols-[5rem_minmax(0,1fr)] items-start gap-4">
              <BookOpenText
                aria-hidden="true"
                className="text-brand-800"
                size={64}
                weight="regular"
              />
              <div>
                <h3
                  className="font-display text-xl font-semibold text-ink"
                  id="resources-path-heading"
                >
                  Resources
                </h3>
                <p className="mt-1 max-w-sm text-sm leading-6 text-ink-soft">
                  Study guides and practical water-safety material.
                </p>
              </div>
            </div>
            <a className={`${lightActionClassName} mt-5`} href="/resources">
              Study resources
            </a>
          </section>

          <section
            aria-labelledby="classroom-path-heading"
            className={`${lightCardClassName} [&_button:hover]:bg-accent-300 [&_button:hover]:text-brand-950`}
          >
            <h3
              className="font-display text-xl font-semibold text-ink"
              id="classroom-path-heading"
            >
              Classroom testing
            </h3>
            <p className="mt-1 text-sm leading-6 text-ink-soft">
              Enter the code provided by your educator.
            </p>
            <div className="mt-3">
              <ExamCodeForm submitLabel="Continue" />
            </div>
          </section>

          <section
            aria-labelledby="open-water-path-heading"
            className="flex min-h-full flex-col rounded-md border border-brand-800 bg-brand-900 p-5 text-center text-ink-inverse shadow-low"
          >
            <p className="text-xs font-semibold uppercase text-accent-300">
              Student account required
            </p>
            <h3
              className="mt-2 font-display text-xl font-semibold"
              id="open-water-path-heading"
            >
              Level 3 Open Water
            </h3>
            <p className="mx-auto mt-1 max-w-sm text-sm leading-6 text-brand-100">
              View testing dates, registration status, and results.
            </p>
            <div className="mt-auto space-y-1 pt-5">
              <a
                className="inline-flex min-h-12 w-full items-center justify-center rounded-md border border-brand-100 px-5 text-base font-semibold text-brand-50 transition-[background-color,border-color,color,transform] duration-200 ease-out hover:border-accent-300 hover:bg-accent-300 hover:text-brand-950 active:translate-y-px focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent-300"
                href="/login"
              >
                Student sign in
              </a>
              <a
                className="inline-flex min-h-11 w-full items-center justify-center rounded-md px-4 text-sm font-semibold text-brand-50 underline underline-offset-4 transition-[color,transform] duration-200 ease-out hover:text-accent-300 active:translate-y-px focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent-300"
                href="/student-register"
              >
                Create account
              </a>
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}
