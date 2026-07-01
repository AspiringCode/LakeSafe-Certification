import { Badge } from "@/ui/Badge";
import { Card } from "@/ui/Card";
import { studyGuideLevels } from "@/content/study-guide";

export default function ResourcesPage() {
  return (
    <main className="min-h-screen bg-surface-base text-ink">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-8" aria-label="Primary">
        <a href="/" className="font-display text-lg font-semibold text-brand-900">
          LakeSafe Testing
        </a>
        <div className="flex items-center gap-2">
          <a className="min-h-10 rounded-md px-3 py-2 text-sm font-semibold text-ink-soft hover:bg-brand-50 hover:text-brand-800" href="/exam">
            Exam code
          </a>
          <a className="min-h-10 rounded-md px-3 py-2 text-sm font-semibold text-ink-soft hover:bg-brand-50 hover:text-brand-800" href="/verify">
            Verify
          </a>
        </div>
      </nav>

      <section className="mx-auto max-w-7xl px-5 pb-20 pt-10 md:px-8 md:pb-28 md:pt-16">
        <header className="grid gap-8 border-b border-brand-100 pb-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <Badge tone="brand">Public study guide</Badge>
            <h1 className="mt-6 max-w-4xl font-display text-4xl font-semibold leading-tight text-brand-950 md:text-6xl">
              Water-safety literacy resources for review and retakes.
            </h1>
          </div>
          <div className="self-end">
            <p className="max-w-2xl text-lg leading-8 text-ink-soft">
              Use these summaries before an exam or after a topic breakdown. The guide is public, account-free, and organized by the same anchors used in result feedback.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {studyGuideLevels.flatMap((level) =>
                level.topics.map((topic) => (
                  <a
                    key={topic.id}
                    className="rounded-full border border-brand-100 bg-surface-raised px-3 py-2 text-sm font-semibold text-brand-800 shadow-low hover:bg-brand-50"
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
                <h2 className="font-display text-2xl font-semibold text-ink">{level.name}</h2>
                <p className="mt-3 leading-7 text-ink-soft">{level.audience}</p>
              </aside>
              <div className="grid gap-4">
                {level.topics.map((topic, index) => (
                  <article
                    key={topic.id}
                    id={topic.id}
                    className="scroll-mt-8 rounded-lg border border-brand-100 bg-surface-raised p-5 shadow-low md:p-6"
                  >
                    <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                      <div>
                        <span className="font-mono text-xs font-semibold text-brand-700">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <h3 className="mt-2 font-display text-2xl font-semibold text-ink">{topic.title}</h3>
                      </div>
                      <a className="text-sm font-semibold text-brand-800 underline underline-offset-4" href={`#${topic.id}`}>
                        Link to topic
                      </a>
                    </div>
                    <p className="mt-4 max-w-3xl leading-7 text-ink-soft">{topic.summary}</p>
                    <ul className="mt-5 grid gap-3 md:grid-cols-3">
                      {topic.points.map((point) => (
                        <li key={point} className="rounded-md bg-surface-muted p-4 text-sm leading-6 text-ink-soft">
                          {point}
                        </li>
                      ))}
                    </ul>
                    {topic.id === "cpr-and-aed-awareness" ? (
                      <Card className="mt-5" tone="muted">
                        <p className="text-sm leading-6 text-ink-soft">
                          CPR/AED procedures require recognized hands-on training. This literacy guide points learners to an appropriate training provider instead of teaching procedures here.
                        </p>
                        <a
                          className="mt-3 inline-flex font-semibold text-brand-800 underline underline-offset-4"
                          href="https://www.redcross.org/take-a-class/cpr"
                          rel="noreferrer"
                          target="_blank"
                        >
                          Find American Red Cross CPR/AED training
                        </a>
                      </Card>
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
