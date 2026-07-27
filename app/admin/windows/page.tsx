import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { db } from "@/db/client";
import { users } from "@/db/schema";
import {
  createWindow,
  listLevelsAndQuestionSets,
  listWindows,
  setWindowStatus,
} from "@/server/admin-windows";
import { Badge } from "@/ui/Badge";
import { Button } from "@/ui/Button";
import { Card } from "@/ui/Card";
import { Field } from "@/ui/Field";
import { Input } from "@/ui/Input";
import { PageHeader } from "@/ui/PageHeader";

async function requireAdminSession() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const [user] = await db.select().from(users).where(eq(users.id, session.user.id));
  if (!user || user.role !== "admin") redirect("/dashboard");

  return { user: { id: user.id, role: user.role } };
}

async function createWindowAction(formData: FormData) {
  "use server";
  const adminSession = await requireAdminSession();

  const input = {
    name: String(formData.get("name") ?? "").trim(),
    levelId: String(formData.get("levelId") ?? ""),
    questionSetId: String(formData.get("questionSetId") ?? ""),
    opensAt: String(formData.get("opensAt") ?? ""),
    closesAt: String(formData.get("closesAt") ?? ""),
  };

  try {
    await createWindow(adminSession, input);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unable to create window";
    redirect(`/admin/windows?error=${encodeURIComponent(message)}`);
  }

  redirect("/admin/windows");
}

async function setWindowStatusAction(formData: FormData) {
  "use server";
  const adminSession = await requireAdminSession();

  const windowId = String(formData.get("windowId") ?? "");
  const status = String(formData.get("status") ?? "") as "scheduled" | "open" | "closed";

  try {
    await setWindowStatus(adminSession, windowId, status);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unable to update window status";
    redirect(`/admin/windows?error=${encodeURIComponent(message)}`);
  }

  redirect("/admin/windows");
}

const statusTone: Record<string, "neutral" | "success" | "warning"> = {
  scheduled: "warning",
  open: "success",
  closed: "neutral",
};

export default async function AdminWindowsPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const adminSession = await requireAdminSession();
  const { error } = await searchParams;

  const [windows, { levels, questionSets }] = await Promise.all([
    listWindows(adminSession),
    listLevelsAndQuestionSets(adminSession),
  ]);

  return (
    <main className="min-h-screen bg-surface-base p-5 text-ink md:p-8">
      <section className="mx-auto max-w-6xl space-y-6">
        <PageHeader
          eyebrow="Admin"
          title="Testing windows"
          description="Schedule and manage windowed testing periods for Level 3 Open Water."
        />

        {error ? (
          <div className="rounded-md border border-safety-red bg-red-50 p-4 text-sm font-medium leading-6 text-red-900" role="alert">
            {error}
          </div>
        ) : null}

        <Card tone="plain" className="space-y-5">
          <h2 className="font-display text-2xl font-semibold">Create a testing window</h2>
          <form action={createWindowAction} className="grid gap-4 md:grid-cols-2">
            <Field label="Name" htmlFor="name" className="md:col-span-2">
              <Input id="name" name="name" required placeholder="May 2027" />
            </Field>
            <Field label="Level" htmlFor="levelId">
              <select
                id="levelId"
                name="levelId"
                required
                className="min-h-11 w-full rounded-md border border-brand-200 bg-surface-raised px-3 text-sm text-ink shadow-low"
              >
                {levels.map((level) => (
                  <option key={level.id} value={level.id}>
                    {level.name}
                  </option>
                ))}
              </select>
            </Field>
            <Field
              label="Question set"
              htmlFor="questionSetId"
              helper={
                !questionSets.length
                  ? "No question sets are available yet for any level. Import Level 3 question-set content before creating a window."
                  : undefined
              }
            >
              {questionSets.length ? (
                <select
                  id="questionSetId"
                  name="questionSetId"
                  required
                  className="min-h-11 w-full rounded-md border border-brand-200 bg-surface-raised px-3 text-sm text-ink shadow-low"
                >
                  {levels.map((level) => {
                    const setsForLevel = questionSets.filter((qs) => qs.levelId === level.id);
                    if (!setsForLevel.length) return null;
                    return (
                      <optgroup key={level.id} label={level.name}>
                        {setsForLevel.map((qs) => (
                          <option key={qs.id} value={qs.id}>
                            {qs.label}
                          </option>
                        ))}
                      </optgroup>
                    );
                  })}
                </select>
              ) : (
                <p className="rounded-md border border-dashed border-brand-200 bg-surface-muted px-3 py-2.5 text-sm text-ink-soft">
                  No question sets available yet.
                </p>
              )}
            </Field>
            <Field label="Opens at" htmlFor="opensAt">
              <Input id="opensAt" name="opensAt" type="date" required />
            </Field>
            <Field label="Closes at" htmlFor="closesAt">
              <Input id="closesAt" name="closesAt" type="date" required />
            </Field>
            <div className="md:col-span-2">
              <Button type="submit" disabled={!questionSets.length}>
                Create window
              </Button>
            </div>
          </form>
        </Card>

        <Card tone="plain" className="space-y-4">
          <h2 className="font-display text-2xl font-semibold">Existing windows</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[48rem] text-left text-sm">
              <thead>
                <tr className="border-b border-brand-100 text-ink-soft">
                  <th className="py-3 pr-4 font-semibold">Name</th>
                  <th className="py-3 pr-4 font-semibold">Level</th>
                  <th className="py-3 pr-4 font-semibold">Opens</th>
                  <th className="py-3 pr-4 font-semibold">Closes</th>
                  <th className="py-3 pr-4 font-semibold">Question set</th>
                  <th className="py-3 pr-4 font-semibold">Status</th>
                  <th className="py-3 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {windows.map((w) => (
                  <tr key={w.id} className="border-b border-brand-100">
                    <td className="py-3 pr-4">{w.name}</td>
                    <td className="py-3 pr-4">{w.levelName}</td>
                    <td className="py-3 pr-4">{new Date(w.opensAt).toLocaleDateString()}</td>
                    <td className="py-3 pr-4">{new Date(w.closesAt).toLocaleDateString()}</td>
                    <td className="py-3 pr-4">{w.questionSetLabel ?? "None attached"}</td>
                    <td className="py-3 pr-4">
                      <Badge tone={statusTone[w.status] ?? "neutral"}>{w.status}</Badge>
                    </td>
                    <td className="py-3 text-right">
                      <div className="flex justify-end gap-2">
                        {w.status !== "open" ? (
                          <form action={setWindowStatusAction}>
                            <input type="hidden" name="windowId" value={w.id} />
                            <input type="hidden" name="status" value="open" />
                            <Button type="submit" variant="secondary" size="sm" disabled={!w.questionSetId}>
                              Open
                            </Button>
                          </form>
                        ) : null}
                        {w.status !== "closed" ? (
                          <form action={setWindowStatusAction}>
                            <input type="hidden" name="windowId" value={w.id} />
                            <input type="hidden" name="status" value="closed" />
                            <Button type="submit" variant="secondary" size="sm">
                              Close
                            </Button>
                          </form>
                        ) : null}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {!windows.length ? (
            <p className="rounded-md bg-surface-muted p-4 text-sm leading-6 text-ink-soft">
              No testing windows yet. Create one above once a question set is available.
            </p>
          ) : null}
        </Card>
      </section>
    </main>
  );
}
