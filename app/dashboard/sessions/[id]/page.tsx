import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { getTeacherOverview, getSessionResults } from "@/server/dashboard";
import { setSessionStatus, startSession } from "@/server/sessions";

async function startAnotherSessionAction(formData: FormData) {
  "use server";
  const session = await auth();
  if (!session) redirect("/login");
  const rosterId = String(formData.get("rosterId") ?? "");
  const levelId = String(formData.get("levelId") ?? "");
  const result = await startSession(session.user.id, rosterId, levelId);
  redirect(`/dashboard/sessions/${result.sessionId}`);
}

async function setSessionStatusAction(formData: FormData) {
  "use server";
  const session = await auth();
  if (!session) redirect("/login");
  const sessionId = String(formData.get("sessionId") ?? "");
  const status = String(formData.get("status") ?? "");
  if (status !== "open" && status !== "closed") {
    throw new Error("Invalid session status");
  }
  await setSessionStatus(session.user.id, sessionId, status);
  redirect(`/dashboard/sessions/${sessionId}`);
}

export default async function SessionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await auth();
  if (!session) redirect("/login");
  const { id } = await params;
  let data;
  try {
    data = await getSessionResults(session.user.id, id);
  } catch {
    redirect("/dashboard");
  }
  const overview = await getTeacherOverview(session.user.id);

  return (
    <main className="min-h-screen bg-slate-50 p-6 text-slate-950">
      <section className="mx-auto max-w-5xl space-y-6">
        <header className="flex flex-wrap items-start justify-between gap-4 border border-slate-300 bg-white p-5">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-wide text-sky-800">
              Exam session
            </p>
            <h1 className="text-2xl font-bold">{data.session.levelName}</h1>
            <p className="text-sm text-slate-700">{data.session.rosterName}</p>
            <p className="text-sm text-slate-700">
              Status: <span className="font-semibold capitalize">{data.session.status}</span>
            </p>
          </div>
          <form action={setSessionStatusAction}>
            <input type="hidden" name="sessionId" value={data.session.id} />
            <input
              type="hidden"
              name="status"
              value={data.session.status === "open" ? "closed" : "open"}
            />
            <button className="border border-slate-900 px-4 py-2 font-semibold">
              {data.session.status === "open" ? "Close session" : "Reopen session"}
            </button>
          </form>
        </header>

        <section className="border border-slate-300 bg-white p-5">
          <div className="mb-4 space-y-2">
            <h2 className="text-lg font-semibold">Access codes and results</h2>
            <p className="max-w-3xl text-sm text-slate-700">
              Give each learner the code on the row matching their private label.
              Closing the session stops new exam starts; learners already in an
              exam can still submit their current attempt.
            </p>
          </div>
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
