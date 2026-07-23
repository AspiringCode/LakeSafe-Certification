import { ExamCodeForm } from "@/components/exam/ExamCodeForm";
import { Card } from "@/ui/Card";

export default function ExamCodePage() {
  return (
    <main className="min-h-screen bg-surface-base px-5 py-10 text-ink">
      <section className="mx-auto max-w-md">
        <Card tone="raised" className="space-y-5 p-6 md:p-8">
          <div>
            <p className="font-mono text-xs font-semibold uppercase text-brand-700">LakeSafe literacy exam</p>
            <h1 className="mt-3 font-display text-3xl font-semibold">Enter exam code</h1>
            <p className="mt-2 text-sm leading-6 text-ink-soft">
              Use the access code from your educator. Codes are short, single-use, and tied to the current session.
            </p>
          </div>
          <ExamCodeForm />
        </Card>
      </section>
    </main>
  );
}
