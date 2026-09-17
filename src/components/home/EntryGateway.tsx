import { BookOpenText } from "@phosphor-icons/react/dist/ssr";
import { ExamCodeForm } from "@/components/exam/ExamCodeForm";
import { publicSecondaryActionClassName } from "@/components/public/styles";

const lightCardClassName =
  "flex min-h-full flex-col rounded-md border border-[#AED8CE] bg-white p-5 shadow-low";

export function EntryGateway() {
  return (
    <section className="bg-[#AED8CE]/35" id="paths">
      <div className="mx-auto max-w-[1400px] px-5 py-12 md:px-8 md:py-14">
        <h2 className="public-heading text-3xl font-extrabold text-[#043D2D]">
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
                className="text-[#038893]"
                size={64}
                weight="regular"
              />
              <div>
                <h3
                  className="public-heading text-xl font-bold text-[#043D2D]"
                  id="resources-path-heading"
                >
                  Resources
                </h3>
                <p className="mt-1 max-w-sm text-sm leading-6 text-[#2C2C2C]/80">
                  Study guides and practical water-safety material.
                </p>
              </div>
            </div>
            <a className={`${publicSecondaryActionClassName} mt-5 w-full`} href="/resources">
              Study resources
            </a>
          </section>

          <section
            aria-labelledby="classroom-path-heading"
            className={`${lightCardClassName} [&_button]:bg-[#043D2D] [&_button]:text-white [&_button:hover]:bg-[#FA961C] [&_button:hover]:text-[#043D2D]`}
          >
            <h3
              className="public-heading text-xl font-bold text-[#043D2D]"
              id="classroom-path-heading"
            >
              Classroom testing
            </h3>
            <p className="mt-1 text-sm leading-6 text-[#2C2C2C]/80">
              Enter the code provided by your educator.
            </p>
            <div className="mt-3">
              <ExamCodeForm submitLabel="Continue" />
            </div>
          </section>

          <section
            aria-labelledby="open-water-path-heading"
            className="flex min-h-full flex-col rounded-md border border-[#043D2D] bg-[#043D2D] p-5 text-center text-white shadow-low"
          >
            <p className="text-xs font-bold uppercase text-[#FA961C]">
              Student account required
            </p>
            <h3
              className="public-heading mt-2 text-xl font-bold"
              id="open-water-path-heading"
            >
              Level 3 Open Water
            </h3>
            <p className="mx-auto mt-1 max-w-sm text-sm leading-6 text-white/80">
              View testing dates, registration status, and results.
            </p>
            <div className="mt-auto space-y-1 pt-5">
              <a
                className="inline-flex min-h-12 w-full items-center justify-center rounded-md border-2 border-[#AED8CE] px-5 text-base font-semibold text-white transition-[background-color,border-color,color,transform] duration-200 ease-out hover:border-[#FA961C] hover:bg-[#FA961C] hover:text-[#043D2D] active:translate-y-px focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#FA961C]"
                href="/login"
              >
                Student sign in
              </a>
              <a
                className="inline-flex min-h-11 w-full items-center justify-center rounded-md px-4 text-sm font-semibold text-white underline decoration-[#AED8CE] decoration-2 underline-offset-4 transition-[color,decoration-color,transform] duration-200 ease-out hover:text-[#FA961C] hover:decoration-[#FA961C] active:translate-y-px focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#FA961C]"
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
