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
        <label className="block">
          <span className="text-sm font-medium">Roster name</span>
          <input name="name" className="mt-1 w-full border border-slate-300 p-3" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Student labels</span>
          <textarea
            name="labels"
            rows={10}
            className="mt-1 w-full border border-slate-300 p-3"
            placeholder={"Table 1\nGroup A\nStudent 03"}
          />
        </label>
        <p className="text-sm text-slate-700">
          Use labels, not full names or other personal details.
        </p>
        <button className="bg-sky-800 px-4 py-2 font-semibold text-white">
          Create roster
        </button>
      </form>
    </main>
  );
}
