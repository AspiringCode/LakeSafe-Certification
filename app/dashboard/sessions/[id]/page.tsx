import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { getTeacherOverview, getSessionResults } from "@/server/dashboard";
import { startSession } from "@/server/sessions";

async function startAnotherSessionAction(formData: FormData) {
  "use server";
  const session = await auth();
  if (!session) redirect("/login");
  const rosterId = String(formData.get("rosterId") ?? "");
  const levelId = String(formData.get("levelId") ?? "");
  const result = await startSession(session.user.id, rosterId, levelId);
  redirect(`/dashboard/sessions/${result.sessionId}`);
}

export default async function SessionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await auth();
  if (!session) redirect("/login");
  const { id } = await params;
  const data = await getSessionResults(session.user.id, id);
  const overview = await getTeacherOverview(session.user.id);

  return (
    <main className="min-h-screen bg-slate-50 p-6 text-slate-950">
      <section className="mx-auto max-w-5xl space-y-6">
        <header className="border border-slate-300 bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-sky-800">
            Exam session
          </p>
          <h1 className="text-2xl font-bold">{data.session.levelName}</h1>
          <p className="text-sm text-slate-700">{data.session.rosterName}</p>
        </header>

        <section className="border border-slate-300 bg-white p-5">
          <h2 className="mb-4 text-lg font-semibold">Access codes and results</h2>
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-300">
                <th className="py-2">Label</th>
                <th className="py-2">Code</th>
                <th className="py-2">Status</th>
                <th className="py-2">Score</th>
                <th className="py-2">Certificate</th>
              </tr>
            </thead>
            <tbody>
              {data.rows.map((row) => (
                <tr key={row.memberId} className="border-b border-slate-200">
                  <td className="py-2">{row.label}</td>
                  <td className="py-2 font-mono">{row.code}</td>
                  <td className="py-2">{row.status}</td>
                  <td className="py-2">{row.score ?? "-"}</td>
                  <td className="py-2">
                    {row.certificatePublicId ? (
                      <a
                        className="text-sky-800 underline"
                        href={`/verify/${row.certificatePublicId}`}
                      >
                        {row.certificatePublicId}
                      </a>
                    ) : (
                      "-"
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <form
          action={startAnotherSessionAction}
          className="flex flex-wrap items-end gap-3 border border-slate-300 bg-white p-5"
        >
          <input type="hidden" name="rosterId" value={data.session.rosterId} />
          <label>
            <span className="block text-sm font-medium">Start another level</span>
            <select name="levelId" className="mt-1 border border-slate-300 p-2">
              {overview.levels.map((level) => (
                <option key={level.id} value={level.id}>
                  {level.name}
                </option>
              ))}
            </select>
          </label>
          <button className="bg-sky-800 px-4 py-2 font-semibold text-white">
            Start session
          </button>
        </form>
      </section>
    </main>
  );
}
