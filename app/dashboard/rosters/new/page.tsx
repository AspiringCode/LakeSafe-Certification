import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { createRoster } from "@/server/rosters";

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
    <main className="min-h-screen bg-slate-50 p-6 text-slate-950">
      <form
        action={createRosterAction}
        className="mx-auto max-w-xl space-y-4 border border-slate-300 bg-white p-6"
      >
        <p className="text-xs font-semibold uppercase tracking-wide text-sky-800">
          New roster
        </p>
        <h1 className="text-2xl font-bold">Create roster</h1>
        <div className="space-y-2 border border-sky-200 bg-sky-50 p-4 text-sm text-slate-800">
          <p className="font-semibold">What goes here?</p>
          <p>
            Add one label per learner who should receive an exam code. Labels are
            what you will see in results and certificates. They can be seat numbers,
            school-issued IDs, or private classroom codes.
          </p>
          <p>
            Do not enter full student names or other child personal details. If you
            need to know who is who, keep that mapping in your own attendance sheet.
          </p>
        </div>
        <label className="block">
          <span className="text-sm font-medium">Roster name</span>
          <input name="name" className="mt-1 w-full border border-slate-300 p-3" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Student labels, one per line</span>
          <textarea
            name="labels"
            rows={10}
            className="mt-1 w-full border border-slate-300 p-3"
            placeholder={"Seat 01\nSeat 02\nSchool ID 1047"}
          />
        </label>
        <p className="text-sm text-slate-700">
          The number of labels controls how many single-use access codes are created
          when you start a session.
        </p>
        <button className="bg-sky-800 px-4 py-2 font-semibold text-white">
          Create roster
        </button>
      </form>
    </main>
  );
}
