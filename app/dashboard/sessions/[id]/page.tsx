import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { getTeacherOverview, getSessionResults } from "@/server/dashboard";
import { setSessionStatus, startSession } from "@/server/sessions";
import { Badge } from "@/ui/Badge";
import { Button } from "@/ui/Button";
import { Card } from "@/ui/Card";
import { PageHeader } from "@/ui/PageHeader";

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
    <main className="min-h-screen bg-surface-base p-5 text-ink md:p-8">
      <section className="mx-auto max-w-6xl space-y-6">
        <PageHeader
          eyebrow="Exam session"
          title={data.session.levelName}
          description={`${data.session.rosterName}. Closing the session stops new exam starts; learners already in an exam can still submit their current attempt.`}
          actions={
          <form action={setSessionStatusAction}>
            <input type="hidden" name="sessionId" value={data.session.id} />
            <input
              type="hidden"
              name="status"
              value={data.session.status === "open" ? "closed" : "open"}
            />
            <Button type="submit" variant={data.session.status === "open" ? "secondary" : "primary"}>
              {data.session.status === "open" ? "Close session" : "Reopen session"}
            </Button>
          </form>
          }
        />

        <Card tone="brand" className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-2xl font-semibold">Session is {data.session.status}</h2>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-brand-50">
              Give each learner the code on the row matching their private label.
            </p>
          </div>
          <Badge tone={data.session.status === "open" ? "success" : "neutral"} className="capitalize">
            {data.session.status}
          </Badge>
        </Card>

        <Card tone="plain" className="space-y-4">
          <h2 className="font-display text-2xl font-semibold">Access codes and results</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[48rem] text-left text-sm">
              <thead>
                <tr className="border-b border-brand-100 text-ink-soft">
                  <th className="py-3 pr-4 font-semibold">Label</th>
                  <th className="py-3 pr-4 font-semibold">Code</th>
                  <th className="py-3 pr-4 font-semibold">Status</th>
                  <th className="py-3 pr-4 font-semibold">Score</th>
                  <th className="py-3 font-semibold">Certificate</th>
                </tr>
              </thead>
              <tbody>
                {data.rows.map((row) => (
                  <tr key={row.memberId} className="border-b border-brand-100">
                    <td className="py-3 pr-4 font-semibold">{row.label}</td>
                    <td className="py-3 pr-4">
                      <span className="rounded-md bg-accent-100 px-2 py-1 font-mono font-semibold text-accent-900">
                        {row.code}
                      </span>
                    </td>
                    <td className="py-3 pr-4">{row.status}</td>
                    <td className="py-3 pr-4">{row.score ?? "-"}</td>
                    <td className="py-3">
                      {row.certificatePublicId ? (
                        <a className="font-semibold text-brand-800 underline underline-offset-4" href={`/verify/${row.certificatePublicId}`}>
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
          </div>
        </Card>

        <form
          action={startAnotherSessionAction}
          className="flex flex-wrap items-end gap-3 rounded-lg border border-brand-100 bg-surface-raised p-5 shadow-low"
        >
          <input type="hidden" name="rosterId" value={data.session.rosterId} />
          <label className="grid gap-2">
            <span className="block text-sm font-semibold">Start another level for this roster</span>
            <select name="levelId" className="min-h-11 rounded-md border border-brand-200 bg-surface-raised px-3 text-sm text-ink shadow-low">
              {overview.levels.map((level) => (
                <option key={level.id} value={level.id}>
                  {level.name}
                </option>
              ))}
            </select>
          </label>
          <Button type="submit">Start session</Button>
        </form>
      </section>
    </main>
  );
}
