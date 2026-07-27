import { certifies } from "@/engine/bands";
import type { Band } from "@/engine/bands";
import {
  getAttemptResult,
  getNextWindowOpenDateForAttempt,
  topicSlug,
} from "@/server/results";
import { topicDisplayLabel } from "@/content/topic-labels";
import { FeedbackLink } from "@/components/FeedbackLink";
import { Badge } from "@/ui/Badge";
import { Card } from "@/ui/Card";
import { PageHeader } from "@/ui/PageHeader";

export default async function ResultPage({
  params,
}: {
  params: Promise<{ attemptId: string }>;
}) {
  const { attemptId } = await params;
  const result = await getAttemptResult(attemptId);

  if (!result) {
    return (
      <main className="min-h-screen bg-surface-base p-6 text-ink">
        <Card tone="raised" className="mx-auto max-w-2xl">
          <h1 className="mb-2 font-display text-2xl font-semibold">Result not available</h1>
          <a className="font-semibold text-brand-800 underline underline-offset-4" href="/exam">
            Enter an exam code
          </a>
        </Card>
      </main>
    );
  }

  const weakTopics = Object.entries(result.topicBreakdown).filter(
    ([, row]) => row.correct < row.total,
  );

  if (result.band !== null) {
    const certified = certifies(result.band as Band);
    const pct = result.total > 0 ? Math.round((result.rawScore / result.total) * 100) : 0;
    const nextWindowOpensAt = certified
      ? null
      : await getNextWindowOpenDateForAttempt(attemptId);

    return (
      <main className="min-h-screen bg-surface-base p-4 text-ink sm:p-6">
        <section className="mx-auto max-w-5xl space-y-6">
          <Card tone="plain" className={certified ? "space-y-4 border-green-200 bg-green-50" : "space-y-4"}>
            <PageHeader
              eyebrow="Exam result"
              title={`Band ${result.band} — ${result.bandLabel}`}
              description={
                certified
                  ? "Your certificate record is ready. Verification confirms that a record exists under the typed name."
                  : "This band does not yet meet the certifying threshold. Review the topic gaps below and watch for the next testing window."
              }
              actions={<Badge tone={certified ? "success" : "warning"}>{pct}%</Badge>}
            />
          </Card>

          <Card tone="plain" className="space-y-4">
            <h2 className="font-display text-2xl font-semibold">Topic breakdown</h2>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-brand-100 text-ink-soft">
                    <th className="py-3 pr-4 font-semibold">Topic</th>
                    <th className="py-3 text-right font-semibold">Score</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(result.topicBreakdown).map(([topic, row]) => (
                    <tr key={topic} className="border-b border-brand-100">
                      <td className="py-3 pr-4">{topicDisplayLabel(topic)}</td>
                      <td className="py-3 text-right font-semibold">
                        {row.correct}/{row.total}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {result.band !== null && result.publicId ? (
            <Card tone="plain">
              <h2 className="font-display text-2xl font-semibold">Certificate ready</h2>
              <p className="mt-2 text-sm leading-6 text-ink-soft">
                Keep the record ID with your certificate. The verification page confirms the certificate record only.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  className="inline-flex min-h-11 items-center rounded-md bg-brand-800 px-4 font-semibold text-ink-inverse shadow-low hover:bg-brand-700"
                  href={`/api/certificates/${result.publicId}/pdf`}
                >
                  Download certificate
                </a>
                <a
                  className="inline-flex min-h-11 items-center rounded-md border border-brand-200 bg-surface-raised px-4 font-semibold text-brand-900 shadow-low hover:bg-brand-50"
                  href={`/verify/${result.publicId}`}
                >
                  Verify record
                </a>
              </div>
            </Card>
          ) : (
            <Card tone="muted">
              <h2 className="font-display text-2xl font-semibold">Study topics</h2>
              {weakTopics.length ? (
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {weakTopics.map(([topic]) => (
                    <li key={topic} className="rounded-md bg-surface-raised p-4 shadow-low">
                      <a
                        className="font-semibold text-brand-800 underline underline-offset-4"
                        href={`/resources#${topicSlug(topicDisplayLabel(topic))}`}
                      >
                        {topicDisplayLabel(topic)}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm leading-6 text-ink-soft">
                  Review the study guide below to close the remaining gaps.
                </p>
              )}
              <p className="mt-5 text-sm leading-6 text-ink-soft">
                {nextWindowOpensAt
                  ? `The next testing window opens ${nextWindowOpensAt.toISOString().slice(0, 10)}. Sign back in and start a new attempt once the next window opens.`
                  : "No future testing window is scheduled yet. Sign back in to check for the next scheduled window."}
              </p>
            </Card>
          )}
          <FeedbackLink context={`/exam/${attemptId}/result`} />
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-surface-base p-4 text-ink sm:p-6">
      <section className="mx-auto max-w-5xl space-y-6">
        <Card tone="plain" className={result.passed ? "space-y-4 border-green-200 bg-green-50" : "space-y-4"}>
          <PageHeader
            eyebrow="Exam result"
            title={result.passed ? "Passed" : "Review and retry"}
            description={
              result.passed
                ? "Your certificate record is ready. Verification confirms that a record exists under the typed name."
                : "Review the topic links below, then ask your educator for another access code when you are ready."
            }
            actions={<Badge tone={result.passed ? "success" : "warning"}>{result.rawScore}/{result.total}</Badge>}
          />
        </Card>

        <Card tone="plain" className="space-y-4">
          <h2 className="font-display text-2xl font-semibold">Topic breakdown</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-brand-100 text-ink-soft">
                  <th className="py-3 pr-4 font-semibold">Topic</th>
                  <th className="py-3 text-right font-semibold">Score</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(result.topicBreakdown).map(([topic, row]) => (
                  <tr key={topic} className="border-b border-brand-100">
                    <td className="py-3 pr-4">{topic}</td>
                    <td className="py-3 text-right font-semibold">
                      {row.correct}/{row.total}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {result.passed && result.publicId ? (
          <Card tone="plain">
            <h2 className="font-display text-2xl font-semibold">Certificate ready</h2>
            <p className="mt-2 text-sm leading-6 text-ink-soft">
              Keep the record ID with your certificate. The verification page confirms the certificate record only.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                className="inline-flex min-h-11 items-center rounded-md bg-brand-800 px-4 font-semibold text-ink-inverse shadow-low hover:bg-brand-700"
                href={`/api/certificates/${result.publicId}/pdf`}
              >
                Download certificate
              </a>
              <a
                className="inline-flex min-h-11 items-center rounded-md border border-brand-200 bg-surface-raised px-4 font-semibold text-brand-900 shadow-low hover:bg-brand-50"
                href={`/verify/${result.publicId}`}
              >
                Verify record
              </a>
            </div>
          </Card>
        ) : (
          <Card tone="muted">
            <h2 className="font-display text-2xl font-semibold">Study topics</h2>
            {weakTopics.length ? (
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {weakTopics.map(([topic]) => (
                  <li key={topic} className="rounded-md bg-surface-raised p-4 shadow-low">
                    <a
                      className="font-semibold text-brand-800 underline underline-offset-4"
                      href={`/resources#${topicSlug(topic)}`}
                    >
                      {topic}
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-sm leading-6 text-ink-soft">
                Review the study guide, then ask your educator for a fresh exam
                code.
              </p>
            )}
            <a
              className="mt-5 inline-flex min-h-11 items-center rounded-md border border-brand-200 bg-surface-raised px-4 font-semibold text-brand-900 shadow-low hover:bg-brand-50"
              href="/exam"
            >
              Enter another exam code
            </a>
          </Card>
        )}
        <FeedbackLink context={`/exam/${attemptId}/result`} />
      </section>
    </main>
  );
}
