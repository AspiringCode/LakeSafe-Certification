import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { FeedbackLink } from "@/components/FeedbackLink";
import { getTeacherOverview } from "@/server/dashboard";
import { startSession } from "@/server/sessions";

async function startSessionAction(formData: FormData) {
  "use server";
  const session = await auth();
  if (!session) redirect("/login");
  const rosterId = String(formData.get("rosterId") ?? "");
  const levelId = String(formData.get("levelId") ?? "");
  if (rosterId && levelId) {
    const result = await startSession(session.user.id, rosterId, levelId);
    redirect(`/dashboard/sessions/${result.sessionId}`);
  }
}

export default async function DashboardPage() {
  const session = await auth();
  if (!session) redirect("/login");
  const overview = await getTeacherOverview(session.user.id);

  return (
    <main className="min-h-screen bg-slate-50 p-6 text-slate-950">
      <section className="mx-auto max-w-5xl space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-3 border border-slate-300 bg-white p-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-sky-800">
              Teacher dashboard
            </p>
            <h1 className="text-2xl font-bold">Rosters and sessions</h1>
          </div>
          <a className="bg-sky-800 px-4 py-2 font-semibold text-white" href="/dashboard/rosters/new">
            New roster
          </a>
        </header>

        <section className="border border-slate-300 bg-white p-5">
          <div className="mb-4 space-y-2">
            <h2 className="text-lg font-semibold">Rosters</h2>
            <p className="max-w-3xl text-sm text-slate-700">
              A roster is a classroom list for one testing group. Each roster member
              is stored as a label only, such as seat numbers, school IDs, or your
              own short codes. Keep any real student-name mapping outside LakeSafe.
            </p>
          </div>
          <div className="space-y-4">
            {overview.rosters.map((roster) => (
              <form
                key={roster.id}
                action={startSessionAction}
                className="grid gap-3 border border-slate-200 p-4 md:grid-cols-[1fr_auto_auto]"
              >
                <input type="hidden" name="rosterId" value={roster.id} />
                <div>
                  <p className="font-semibold">{roster.name}</p>
                  <p className="text-sm text-slate-600">
                    {roster.memberCount} student labels
                  </p>
                </div>
                <select name="levelId" className="border border-slate-300 p-2">
                  {overview.levels.map((level) => (
                    <option key={level.id} value={level.id}>
                      {level.name}
                    </option>
                  ))}
                </select>
                <button className="bg-sky-800 px-4 py-2 font-semibold text-white">
                  Start session
                </button>
              </form>
            ))}
            {!overview.rosters.length ? (
              <p className="text-sm text-slate-700">No rosters yet.</p>
            ) : null}
          </div>
        </section>

        <section className="border border-slate-300 bg-white p-5">
          <h2 className="mb-4 text-lg font-semibold">Recent sessions</h2>
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-300">
                <th className="py-2">Level</th>
                <th className="py-2">Status</th>
                <th className="py-2">Attempts</th>
                <th className="py-2">Passes</th>
                <th className="py-2"></th>
              </tr>
            </thead>
            <tbody>
              {overview.sessions.map((s) => (
                <tr key={s.id} className="border-b border-slate-200">
                  <td className="py-2">{s.levelName}</td>
                  <td className="py-2 capitalize">{s.status}</td>
                  <td className="py-2">{s.attempts}</td>
                  <td className="py-2">{s.passes}</td>
                  <td className="py-2 text-right">
                    <a className="text-sky-800 underline" href={`/dashboard/sessions/${s.id}`}>
                      Open
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <FeedbackLink context="/dashboard" />
        </section>
      </section>
    </main>
  );
}
