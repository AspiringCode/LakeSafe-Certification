import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { createRoster } from "@/server/rosters";
import { Button } from "@/ui/Button";
import { Card } from "@/ui/Card";
import { Field } from "@/ui/Field";
import { Input, Textarea } from "@/ui/Input";
import { PageHeader } from "@/ui/PageHeader";

async function createRosterAction(formData: FormData) {
  "use server";
  const session = await auth();
  if (!session) redirect("/login");
  const name = String(formData.get("name") ?? "").trim();
  const labels = String(formData.get("labels") ?? "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  if (name) {
    await createRoster(session.user.id, name, labels);
  }
  redirect("/dashboard");
}

export default async function NewRosterPage() {
  const session = await auth();
  if (!session) redirect("/login");

  return (
    <main className="min-h-screen bg-surface-base p-5 text-ink md:p-8">
      <section className="mx-auto max-w-4xl space-y-6">
        <PageHeader
          eyebrow="New roster"
          title="Create a label-only roster"
          description="Rosters generate the rows and access codes you distribute during a classroom testing session."
          actions={
            <a className="font-semibold text-brand-800 underline underline-offset-4" href="/dashboard">
              Back to dashboard
            </a>
          }
        />
        <form action={createRosterAction} className="grid gap-6 lg:grid-cols-[1fr_22rem]">
          <Card tone="plain" className="space-y-5">
            <Field label="Roster name" htmlFor="name" helper="Use a classroom or group label you recognize, such as Period 3 or Swim Camp July.">
              <Input id="name" name="name" required />
            </Field>
            <Field
              label="Student labels, one per line"
              htmlFor="labels"
              helper="The number of labels controls how many single-use access codes are created when you start a session."
            >
              <Textarea id="labels" name="labels" rows={10} placeholder={"Seat 01\nSeat 02\nSchool ID 1047"} />
            </Field>
            <Button type="submit">Create roster</Button>
          </Card>
          <Card tone="muted" className="space-y-3 self-start">
            <h2 className="font-display text-xl font-semibold">What labels mean</h2>
            <p className="text-sm leading-6 text-ink-soft">
              Add one label per learner who should receive an exam code. Labels are what you will see in results and certificates. They can be seat numbers, school-issued IDs, or private classroom codes.
            </p>
            <p className="text-sm leading-6 text-ink-soft">
              Do not enter full student names or other child personal details. If you need to know who is who, keep that mapping in your own attendance sheet.
            </p>
          </Card>
        </form>
      </section>
    </main>
  );
}
