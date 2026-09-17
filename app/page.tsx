import Image from "next/image";
import {
  BookOpenText,
  ClipboardText,
  Medal,
} from "@phosphor-icons/react/dist/ssr";
import { EntryGateway } from "@/components/home/EntryGateway";
import { PublicSiteShell } from "@/components/public/PublicSiteShell";
import { publicPrimaryActionClassName } from "@/components/public/styles";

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

export default function Home() {
  return (
    <PublicSiteShell active="home">
      <section
        aria-labelledby="overview-heading"
        className="border-b border-[#AED8CE] bg-[#AED8CE]/35"
        id="overview"
      >
        <div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-10 md:px-8 md:py-14 lg:grid-cols-[minmax(0,1fr)_minmax(25rem,0.95fr)] lg:items-center lg:gap-14">
          <div>
            <h1
              className="public-heading max-w-3xl text-4xl font-black leading-[1.08] text-[#043D2D] md:text-5xl"
              id="overview-heading"
            >
              Learn and certify your water-safety knowledge.
            </h1>
            <p className="mt-6 max-w-3xl text-base leading-8 text-[#2C2C2C]/80 md:text-lg">
              LakeSafe Testing builds practical open-water safety knowledge
              through three age-appropriate certification levels. Younger
              learners develop essential habits for staying safe near water,
              middle school students apply those habits to real situations,
              and high school students apply water-safety literacy and advanced
              concepts to earn Certified, Proficient, or Distinguished
              recognition.
            </p>

            <div className="mt-7 grid gap-4 border-y border-[#AED8CE] py-5 sm:grid-cols-3 sm:gap-0">
              {certificationLevels.map((level, index) => (
                <div
                  className={
                    index === 0
                      ? "sm:pr-5"
                      : "border-[#AED8CE] sm:border-l sm:px-5"
                  }
                  key={level.title}
                >
                  <h2 className="public-heading text-sm font-bold text-[#046664]">
                    {level.title}
                  </h2>
                  <p className="mt-1 text-sm text-[#2C2C2C]/75">{level.audience}</p>
                </div>
              ))}
            </div>

            <p className="mt-5 text-sm leading-6 text-[#2C2C2C]/75">
              Each level includes study resources, an assessment, and a
              verifiable certificate.
            </p>
            <a
              className={`${publicPrimaryActionClassName} mt-5 min-h-12 text-base shadow-low`}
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
            <figcaption className="mt-3 text-sm leading-6 text-[#2C2C2C]/65">
              LakeSafe students and community partners at Confluence 2026.
            </figcaption>
          </figure>
        </div>
      </section>

      <section
        aria-labelledby="certification-flow-heading"
        className="border-b border-[#AED8CE] bg-[#F6F3DE]"
        id="how-it-works"
      >
        <div className="mx-auto max-w-[1400px] px-5 py-9 md:px-8 md:py-10">
          <h2
            className="public-heading text-2xl font-extrabold text-[#043D2D]"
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
                  <span className="flex size-10 items-center justify-center rounded-full border border-[#AED8CE] bg-white text-sm font-bold text-[#043D2D]">
                    {index + 1}
                  </span>
                  <Icon
                    aria-hidden="true"
                    className="text-[#038893]"
                    size={64}
                    weight="regular"
                  />
                  <div>
                    <h3 className="public-heading text-base font-extrabold text-[#043D2D]">
                      {step.title}
                    </h3>
                    <p className="mt-1 max-w-[15rem] text-sm leading-5 text-[#2C2C2C]/80">
                      {step.body}
                    </p>
                  </div>
                  {index < certificationSteps.length - 1 ? (
                    <span
                      aria-hidden="true"
                      className="absolute -right-[5.25rem] top-1/2 hidden h-px w-[4.5rem] -translate-y-1/2 bg-[#038893] md:block"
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
    </PublicSiteShell>
  );
}
