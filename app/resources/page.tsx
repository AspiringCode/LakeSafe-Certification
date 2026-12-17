import { studyGuideLevels } from "@/content/study-guide";
import { PublicSiteShell } from "@/components/public/PublicSiteShell";
import { publicSecondaryActionClassName, publicTextLinkClassName } from "@/components/public/styles";

export default function ResourcesPage() {
  return (
    <PublicSiteShell active="resources">
      <section className="bg-white"><div className="mx-auto max-w-7xl px-5 pb-20 pt-10 md:px-8 md:pb-28 md:pt-16">
        <header className="grid gap-8 border-b border-[#AED8CE] pb-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <h1 className="public-heading max-w-4xl text-4xl font-black leading-tight text-[#043D2D] md:text-6xl">
              Water-safety literacy resources for review and retakes.
            </h1>
          </div>
          <div className="self-end">
            <p className="max-w-2xl text-lg leading-8 text-[#2C2C2C]">
              Use these summaries before an exam, or to review the topics you missed. No account needed.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {studyGuideLevels.flatMap((level) =>
                level.topics.map((topic) => (
                  <a
                    key={topic.id}
                    className={`${publicSecondaryActionClassName} min-h-10 rounded-full px-3 py-2 text-sm`}
                    href={`#${topic.id}`}
                  >
                    {topic.title}
                  </a>
                )),
              )}
            </div>
          </div>
        </header>

        <div className="mt-12 space-y-12">
          {studyGuideLevels.map((level) => (
            <section key={level.slug} className="grid gap-6 lg:grid-cols-[18rem_1fr]">
              <aside className="lg:sticky lg:top-6 lg:self-start">
                <h2 className="public-heading text-2xl font-extrabold text-[#043D2D]">{level.name}</h2>
                <p className="mt-3 leading-7 text-[#2C2C2C]">{level.audience}</p>
              </aside>
              <div className="grid gap-4">
                {level.topics.map((topic) => (
                  <article
                    key={topic.id}
                    id={topic.id}
                    className="scroll-mt-8 rounded-lg border border-[#AED8CE] bg-white p-5 shadow-low md:p-6"
                  >
                    <h3 className="public-heading text-2xl font-bold text-[#043D2D]">{topic.title}</h3>
                    <p className="mt-4 max-w-3xl leading-7 text-[#2C2C2C]">{topic.summary}</p>
                    <ul className="mt-5 grid gap-3 md:grid-cols-3">
                      {topic.points.map((point) => (
                        <li key={point} className="rounded-md bg-[#AED8CE]/35 p-4 text-sm leading-6 text-[#2C2C2C]">
                          {point}
                        </li>
                      ))}
                    </ul>
                    {topic.id === "cpr-and-aed-awareness" ? (
                      <div className="mt-5 rounded-lg border border-[#E8D99B] bg-[#F6F3DE] p-5">
                        <p className="text-sm leading-6 text-[#2C2C2C]">
                          CPR/AED procedures require recognized hands-on training. This literacy guide points learners to an appropriate training provider instead of teaching procedures here.
                        </p>
                        <a
                          className={`${publicTextLinkClassName} mt-3 inline-flex`}
                          href="https://www.redcross.org/take-a-class/cpr"
                          rel="noreferrer"
                          target="_blank"
                        >
                          Find American Red Cross CPR/AED training
                        </a>
                      </div>
                    ) : null}
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div></section>
    </PublicSiteShell>
  );
}
