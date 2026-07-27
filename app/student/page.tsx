import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";
import { db } from "@/db/client";
import { users } from "@/db/schema";
import { getStudentHome } from "@/server/student-home";
import { WindowStatus } from "@/components/student/WindowStatus";
import { FeedbackLink } from "@/components/FeedbackLink";
import { Badge } from "@/ui/Badge";
import { Card } from "@/ui/Card";
import { PageHeader } from "@/ui/PageHeader";

export default async function StudentHomePage() {
  const session = await auth();
  if (!session) redirect("/login");

  const [user] = await db.select().from(users).where(eq(users.id, session.user.id));
  if (!user || user.role !== "student") redirect("/dashboard");

  const home = await getStudentHome(session.user.id);

  return (
    <main className="min-h-screen bg-surface-base p-5 text-ink md:p-8">
      <section className="mx-auto max-w-4xl space-y-6">
        <PageHeader
          eyebrow="Student home"
          title="Open Water certification"
          description="Certification for the Open Water testing tier runs during scheduled testing windows. Study the resources below and start your exam when a window is open."
        />

        {home.levelSlug ? (
          <WindowStatus state={home.windowState} levelSlug={home.levelSlug} />
        ) : (
          <WindowStatus state={home.windowState} />
        )}

        <Card tone="muted">
          <h2 className="font-display text-xl font-semibold">Study material</h2>
          <p className="mt-2 text-sm leading-6 text-ink-soft">
            Review the study guide before your testing window opens.
          </p>
          <a
            className="mt-4 inline-flex min-h-11 items-center rounded-md border border-brand-200 bg-surface-raised px-4 font-semibold text-brand-900 shadow-low hover:bg-brand-50"
            href="/resources"
          >
            Open study resources
          </a>
        </Card>

        <Card tone="plain" className="space-y-4">
          <h2 className="font-display text-2xl font-semibold">Your past attempts</h2>
          {home.pastAttempts.length ? (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[32rem] text-left text-sm">
                <thead>
                  <tr className="border-b border-brand-100 text-ink-soft">
                    <th className="py-3 pr-4 font-semibold">Level</th>
                    <th className="py-3 pr-4 font-semibold">Band</th>
                    <th className="py-3 text-right font-semibold">Certificate</th>
                  </tr>
                </thead>
                <tbody>
                  {home.pastAttempts.map((a) => (
                    <tr key={a.id} className="border-b border-brand-100">
                      <td className="py-3 pr-4">{a.levelName}</td>
                      <td className="py-3 pr-4">
                        {a.band !== null ? <Badge tone="brand">Band {a.band}</Badge> : <Badge>Not scored</Badge>}
                      </td>
                      <td className="py-3 text-right">
                        {a.certificatePublicId ? (
                          <a
                            className="font-semibold text-brand-800 underline underline-offset-4"
                            href={`/verify/${a.certificatePublicId}`}
                          >
                            View certificate
                          </a>
                        ) : (
                          <span className="text-ink-soft">None</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="rounded-md bg-surface-muted p-4 text-sm leading-6 text-ink-soft">
              You have not attempted a testing window yet.
            </p>
          )}
          <FeedbackLink context="/student" />
        </Card>
      </section>
    </main>
  );
}
