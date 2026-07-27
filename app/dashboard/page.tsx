import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";
import { db } from "@/db/client";
import { users } from "@/db/schema";
import { FeedbackLink } from "@/components/FeedbackLink";
import { getTeacherOverview } from "@/server/dashboard";
import { startSession } from "@/server/sessions";
import { Badge } from "@/ui/Badge";
import { Button } from "@/ui/Button";
import { Card } from "@/ui/Card";
import { PageHeader } from "@/ui/PageHeader";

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

  const [user] = await db.select().from(users).where(eq(users.id, session.user.id));
  if (user?.role === "student") redirect("/student");

  const overview = await getTeacherOverview(session.user.id);

  return (
    <main className="min-h-screen bg-surface-base p-5 text-ink md:p-8">
      <section className="mx-auto max-w-6xl space-y-6">
        <PageHeader
          eyebrow="Teacher dashboard"
          title="Rosters and sessions"
          description="Create label-only rosters, start exam sessions, and monitor water-safety literacy progress."
          actions={
            <a
              className="inline-flex min-h-11 items-center rounded-md bg-brand-800 px-4 text-sm font-semibold text-ink-inverse shadow-low hover:bg-brand-700"
              href="/dashboard/rosters/new"
            >
              New roster
            </a>
          }
        />

        <Card tone="plain" className="space-y-5">
          <div className="space-y-2">
            <h2 className="font-display text-2xl font-semibold">Rosters</h2>
            <p className="max-w-3xl text-sm leading-6 text-ink-soft">
              A roster is a classroom list for one testing group. Each roster member is stored as a label only, such as seat numbers, school IDs, or your own short codes. Keep any real student-name mapping outside LakeSafe.
            </p>
          </div>
          <div className="space-y-4">
            {overview.rosters.map((roster) => (
              <form
                key={roster.id}
                action={startSessionAction}
                className="grid gap-3 rounded-md border border-brand-100 bg-surface-muted p-4 md:grid-cols-[1fr_16rem_auto]"
              >
                <input type="hidden" name="rosterId" value={roster.id} />
                <div>
                  <p className="font-semibold">{roster.name}</p>
                  <p className="text-sm text-ink-soft">{roster.memberCount} student labels</p>
                </div>
                <select
                  name="levelId"
                  className="min-h-11 rounded-md border border-brand-200 bg-surface-raised px-3 text-sm text-ink shadow-low"
                  aria-label={`Level for ${roster.name}`}
                >
                  {overview.levels.map((level) => (
                    <option key={level.id} value={level.id}>
                      {level.name}
                    </option>
                  ))}
                </select>
                <Button type="submit">Start session</Button>
              </form>
            ))}
            {!overview.rosters.length ? (
              <div className="rounded-md border border-dashed border-brand-200 bg-brand-50 p-5">
                <p className="font-semibold text-brand-900">No rosters yet</p>
                <p className="mt-2 text-sm leading-6 text-brand-800">
                  Create a roster with labels first. The labels become the rows you use to distribute access codes.
                </p>
                <a className="mt-4 inline-flex font-semibold text-brand-900 underline underline-offset-4" href="/dashboard/rosters/new">
                  Create the first roster
                </a>
              </div>
            ) : null}
          </div>
        </Card>

        <Card tone="plain" className="space-y-4">
          <h2 className="font-display text-2xl font-semibold">Recent sessions</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[42rem] text-left text-sm">
              <thead>
                <tr className="border-b border-brand-100 text-ink-soft">
                  <th className="py-3 pr-4 font-semibold">Level</th>
                  <th className="py-3 pr-4 font-semibold">Status</th>
                  <th className="py-3 pr-4 font-semibold">Attempts</th>
                  <th className="py-3 pr-4 font-semibold">Passes</th>
                  <th className="py-3 text-right font-semibold">Open</th>
                </tr>
              </thead>
              <tbody>
                {overview.sessions.map((s) => (
                  <tr key={s.id} className="border-b border-brand-100">
                    <td className="py-3 pr-4">{s.levelName}</td>
                    <td className="py-3 pr-4">
                      <Badge tone={s.status === "open" ? "success" : "neutral"}>{s.status}</Badge>
                    </td>
                    <td className="py-3 pr-4">{s.attempts}</td>
                    <td className="py-3 pr-4">{s.passes}</td>
                    <td className="py-3 text-right">
                      <a className="font-semibold text-brand-800 underline underline-offset-4" href={`/dashboard/sessions/${s.id}`}>
                        Open
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {!overview.sessions.length ? (
            <p className="rounded-md bg-surface-muted p-4 text-sm leading-6 text-ink-soft">
              Start a session from a roster to generate access codes and begin collecting results.
            </p>
          ) : null}
          <FeedbackLink context="/dashboard" />
        </Card>
      </section>
    </main>
  );
}
