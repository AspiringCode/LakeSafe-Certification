import { getAttemptResult, topicSlug } from "@/server/results";
import { FeedbackLink } from "@/components/FeedbackLink";

export default async function ResultPage({
  params,
}: {
  params: Promise<{ attemptId: string }>;
}) {
  const { attemptId } = await params;
  const result = await getAttemptResult(attemptId);

  if (!result) {
    return (
      <main className="min-h-screen bg-slate-50 p-6 text-slate-950">
        <section className="mx-auto max-w-2xl border border-slate-300 bg-white p-6">
          <h1 className="mb-2 text-2xl font-bold">Result not available</h1>
          <a className="text-sky-800 underline" href="/exam">
            Enter an exam code
          </a>
        </section>
      </main>
    );
  }

  const weakTopics = Object.entries(result.topicBreakdown).filter(
    ([, row]) => row.correct < row.total,
  );

  return (
    <main className="min-h-screen bg-slate-50 p-4 text-slate-950 sm:p-6">
      <section className="mx-auto max-w-3xl border border-slate-300 bg-white p-6">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-sky-800">
          Exam result
        </p>
        <h1 className="text-3xl font-bold">
          {result.passed ? "Passed" : "Review and retry"}
        </h1>
        <p className="mt-3 text-lg">
          Score:{" "}
          <span className="font-semibold">
            {result.rawScore}/{result.total}
          </span>
        </p>

        <h2 className="mt-8 text-lg font-semibold">Topic breakdown</h2>
        <table className="mt-3 w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-300">
              <th className="py-2">Topic</th>
              <th className="py-2 text-right">Score</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(result.topicBreakdown).map(([topic, row]) => (
              <tr key={topic} className="border-b border-slate-200">
                <td className="py-2">{topic}</td>
                <td className="py-2 text-right">
                  {row.correct}/{row.total}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {result.passed && result.publicId ? (
          <div className="mt-8 border border-sky-800 bg-sky-50 p-4">
            <h2 className="font-semibold">Certificate ready</h2>
            <div className="mt-3 flex flex-wrap gap-3">
              <a
                className="bg-sky-800 px-4 py-2 font-semibold text-white"
                href={`/api/certificates/${result.publicId}/pdf`}
              >
                Download certificate
              </a>
              <a
                className="border border-sky-800 px-4 py-2 text-sky-900"
                href={`/verify/${result.publicId}`}
              >
                Verify record
              </a>
            </div>
          </div>
        ) : (
          <div className="mt-8 border border-slate-300 bg-slate-50 p-4">
            <h2 className="font-semibold">Study topics</h2>
            {weakTopics.length ? (
              <ul className="mt-3 list-disc space-y-2 pl-5">
                {weakTopics.map(([topic]) => (
                  <li key={topic}>
                    <a
                      className="text-sky-800 underline"
                      href={`/resources#${topicSlug(topic)}`}
                    >
                      {topic}
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-sm text-slate-700">
                Review the study guide, then ask your educator for a fresh exam
                code.
              </p>
            )}
            <a
              className="mt-4 inline-block border border-slate-400 bg-white px-4 py-2"
              href="/exam"
            >
              Enter another exam code
            </a>
          </div>
        )}
        <FeedbackLink context={`/exam/${attemptId}/result`} />
      </section>
    </main>
  );
}
