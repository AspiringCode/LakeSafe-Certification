import Image from "next/image";
import { ExamCodeForm } from "@/components/exam/ExamCodeForm";

const actionClassName =
  "inline-flex min-h-12 w-full items-center justify-center rounded-md bg-brand-900 px-5 text-base font-semibold text-ink-inverse transition-[background-color,color,transform] duration-200 ease-out hover:bg-brand-800 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent-300 active:translate-y-px";

const secondaryActionClassName =
  "inline-flex min-h-11 items-center justify-center self-center rounded-md px-3 text-sm font-semibold text-brand-900 underline underline-offset-4 transition-[color,transform] duration-200 ease-out hover:text-brand-700 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent-300 active:translate-y-px";

const secondaryActionDarkClassName =
  "inline-flex min-h-11 items-center justify-center self-center rounded-md px-3 text-sm font-semibold text-brand-50 underline underline-offset-4 transition-[color,transform] duration-200 ease-out hover:text-brand-100 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent-300 active:translate-y-px";

export function EntryGateway() {
  return (
    <section
      className="grid min-h-[calc(100dvh-5rem)] bg-surface-base text-ink md:grid-cols-[minmax(0,1fr)_clamp(12rem,16vw,17rem)_minmax(0,1fr)]"
    >
      <h1 className="sr-only">LakeSafe Testing entry</h1>

      <section
        aria-labelledby="entry-gateway-students-label"
        className="flex flex-col justify-center bg-brand-900 px-6 py-8 text-brand-50 md:min-h-[42rem] md:px-10"
      >
        <div className="mx-auto flex w-full max-w-xl flex-col gap-4">
          <h2
            id="entry-gateway-students-label"
            className="text-sm font-semibold uppercase tracking-[0.08em] text-brand-100"
          >
            Students
          </h2>
          <div className="space-y-2">
            <h3
              className="font-display text-3xl font-semibold text-ink-inverse"
            >
              Enter your exam code
            </h3>
            <p className="max-w-md text-base leading-7 text-brand-100">
              Use the code given to you by your educator.
            </p>
          </div>
          <ExamCodeForm submitLabel="Continue" tone="dark" />
          <div className="flex items-center gap-3 text-xs font-medium uppercase text-brand-100" aria-hidden="true">
            <span className="h-px flex-1 bg-brand-700" />
            <span>or</span>
            <span className="h-px flex-1 bg-brand-700" />
          </div>
          <p className="text-sm leading-6 text-brand-100">
            Registering for Level 3 Open Water certification?
          </p>
          <a className={secondaryActionDarkClassName} href="/student-register">
            Create your student account
          </a>
          <a className={secondaryActionDarkClassName} href="/login">
            Already have a student account? Sign in
          </a>
        </div>
      </section>

      <div className="relative order-3 min-h-56 md:order-none md:min-h-[42rem]">
        <Image
          alt=""
          className="object-cover"
          fill
          priority
          sizes="(min-width: 768px) 17rem, 100vw"
          src="/images/lakesafe-entry-gateway.webp"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-brand-900/10"
        />
      </div>

      <section
        aria-labelledby="entry-gateway-educators-label"
        className="order-2 flex flex-col justify-center bg-surface-raised px-6 py-8 md:order-none md:min-h-[42rem] md:px-10"
      >
        <div className="mx-auto flex w-full max-w-xl flex-col gap-4">
          <h2
            id="entry-gateway-educators-label"
            className="text-sm font-semibold uppercase tracking-[0.08em] text-ink-soft"
          >
            Educators
          </h2>
          <div className="space-y-2">
            <h3
              className="font-display text-3xl font-semibold text-ink"
            >
              Manage a testing session
            </h3>
            <p className="max-w-md text-base leading-7 text-ink-soft">
              Create rosters, open sessions, and review results.
            </p>
          </div>
          <a className={actionClassName} href="/login">
            Sign in
          </a>
          <a className={secondaryActionClassName} href="/register">
            Create an account
          </a>
        </div>
      </section>
    </section>
  );
}
