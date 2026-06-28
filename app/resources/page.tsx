import { studyGuideLevels } from "@/content/study-guide";

export default function ResourcesPage() {
  return (
    <main className="min-h-screen bg-slate-50 p-6 text-slate-950">
      <section className="mx-auto max-w-4xl">
        <header className="border border-slate-300 bg-white p-6">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-sky-800">
            Study guide
          </p>
          <h1 className="text-3xl font-bold">Water-safety literacy resources</h1>
          <p className="mt-3 max-w-2xl text-slate-700">
            Use these summaries before an exam or after a topic breakdown. The
            guide is public and does not require an account.
          </p>
        </header>

        <div className="mt-6 space-y-6">
          {studyGuideLevels.map((level) => (
            <section
              key={level.slug}
              className="border border-slate-300 bg-white p-6"
            >
              <h2 className="text-2xl font-bold">{level.name}</h2>
              <p className="mt-2 text-slate-700">{level.audience}</p>
              <div className="mt-6 space-y-5">
                {level.topics.map((topic) => (
                  <article
                    key={topic.id}
                    id={topic.id}
                    className="scroll-mt-6 border-t border-slate-200 pt-5"
                  >
                    <h3 className="text-lg font-semibold">{topic.title}</h3>
                    <p className="mt-2 text-slate-700">{topic.summary}</p>
                    <ul className="mt-3 list-disc space-y-1 pl-5">
                      {topic.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    {topic.id === "cpr-and-aed-awareness" ? (
                      <a
                        className="mt-3 inline-block text-sky-800 underline"
                        href="https://www.redcross.org/take-a-class/cpr"
                      >
                        Find American Red Cross CPR/AED training
                      </a>
                    ) : null}
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>
    </main>
  );
}
