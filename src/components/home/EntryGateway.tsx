"use client";

import { useState } from "react";
import Image from "next/image";
import { ExamCodeForm } from "@/components/exam/ExamCodeForm";

const actionClassName =
  "inline-flex min-h-12 w-full items-center justify-center rounded-md bg-brand-900 px-5 text-base font-semibold text-ink-inverse transition-[background-color,color,transform] duration-200 ease-out hover:bg-brand-800 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent-300 active:translate-y-px";

const secondaryActionClassName =
  "inline-flex min-h-11 items-center justify-center self-center rounded-md px-3 text-sm font-semibold text-brand-900 underline underline-offset-4 transition-[color,transform] duration-200 ease-out hover:text-brand-700 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent-300 active:translate-y-px";

const secondaryActionDarkClassName =
  "inline-flex min-h-11 items-center justify-center self-center rounded-md px-3 text-sm font-semibold text-brand-50 underline underline-offset-4 transition-[color,transform] duration-200 ease-out hover:text-accent-300 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent-300 active:translate-y-px";

const studentPrimaryActionClassName =
  "inline-flex min-h-12 w-full items-center justify-center rounded-md bg-surface-raised px-5 text-base font-semibold text-brand-900 shadow-low transition-[background-color,color,transform] duration-200 ease-out hover:bg-accent-300 hover:text-brand-950 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent-300 active:translate-y-px";

export function EntryGateway() {
  const [studentAccessMode, setStudentAccessMode] = useState<
    "classroom" | "open-water"
  >("classroom");
  const isOpenWater = studentAccessMode === "open-water";

  return (
    <section
      className="grid min-h-[calc(100dvh-5rem)] bg-surface-base text-ink md:grid-cols-[minmax(0,1fr)_clamp(12rem,16vw,17rem)_minmax(0,1fr)]"
    >
      <h1 className="sr-only">LakeSafe Testing entry</h1>

      <section
        aria-labelledby="entry-gateway-students-label"
        className="flex flex-col justify-center bg-brand-900 px-6 py-8 text-brand-50 md:min-h-[42rem] md:px-10"
      >
        <div className="mx-auto flex w-full max-w-xl flex-col gap-5">
          <h2
            id="entry-gateway-students-label"
            className="text-sm font-semibold uppercase tracking-[0.08em] text-brand-100"
          >
            Students
          </h2>
          <p className="font-display text-3xl font-semibold text-ink-inverse">
            How are you testing today?
          </p>
          <div
            aria-label="Student access"
            className="grid w-full grid-cols-2 rounded-md border border-brand-700 bg-brand-950/20 p-1"
            role="tablist"
          >
            <button
              aria-controls="student-access-panel"
              aria-selected={!isOpenWater}
              className={`min-h-12 rounded-sm px-3 text-sm font-semibold transition-[background-color,color,transform] duration-200 ease-out focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent-300 active:translate-y-px ${
                !isOpenWater
                  ? "bg-surface-raised text-brand-900 shadow-low"
                  : "text-brand-50 hover:bg-brand-800 hover:text-accent-300"
              }`}
              id="student-access-classroom-tab"
              onClick={() => setStudentAccessMode("classroom")}
              role="tab"
              type="button"
            >
              Classroom code
            </button>
            <button
              aria-controls="student-access-panel"
              aria-selected={isOpenWater}
              className={`min-h-12 rounded-sm px-3 text-sm font-semibold transition-[background-color,color,transform] duration-200 ease-out focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent-300 active:translate-y-px ${
                isOpenWater
                  ? "bg-surface-raised text-brand-900 shadow-low"
                  : "text-brand-50 hover:bg-brand-800 hover:text-accent-300"
              }`}
              id="student-access-open-water-tab"
              onClick={() => setStudentAccessMode("open-water")}
              role="tab"
              type="button"
            >
              Level 3 Open Water
            </button>
          </div>
          <div
            aria-labelledby={
              isOpenWater
                ? "student-access-open-water-tab"
                : "student-access-classroom-tab"
            }
            className="flex flex-col gap-4"
            id="student-access-panel"
            role="tabpanel"
          >
            {isOpenWater ? (
              <>
                <div className="space-y-2">
                  <h3 className="font-display text-3xl font-semibold text-ink-inverse">
                    Open Water certification
                  </h3>
                  <p className="max-w-md text-base leading-7 text-brand-100">
                    Sign in to view testing dates, registration status, and past
                    results.
                  </p>
                </div>
                <a className={studentPrimaryActionClassName} href="/login">
                  Student sign in
                </a>
                <a className={secondaryActionDarkClassName} href="/student-register">
                  Create your student account
                </a>
              </>
            ) : (
              <>
                <div className="space-y-2">
                  <h3 className="font-display text-3xl font-semibold text-ink-inverse">
                    Enter your exam code
                  </h3>
                  <p className="max-w-md text-base leading-7 text-brand-100">
                    Use the code given to you by your educator.
                  </p>
                </div>
                <ExamCodeForm submitLabel="Continue" tone="dark" />
              </>
            )}
          </div>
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
