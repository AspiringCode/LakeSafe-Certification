export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-950">
      <section className="mx-auto grid max-w-6xl gap-8 px-6 py-12 lg:grid-cols-[1.1fr_0.9fr] lg:py-20">
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-sky-800">
            LakeSafe Initiative
          </p>
          <h1 className="max-w-3xl text-4xl font-bold tracking-normal sm:text-5xl">
            Water-safety literacy certification for educators, volunteers, and
            student groups.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-700">
            A free, leveled online exam system that helps schools and community
            programs measure core water-safety knowledge, review topic gaps, and
            issue verifiable certificate records.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="bg-sky-800 px-4 py-3 font-semibold text-white" href="/login">
              Educator sign in
            </a>
            <a className="border border-slate-400 bg-white px-4 py-3 font-semibold" href="/exam">
              Enter exam code
            </a>
            <a className="border border-slate-400 bg-white px-4 py-3 font-semibold" href="/verify">
              Verify a certificate
            </a>
          </div>
        </div>
        <div className="border border-slate-300 bg-white p-5">
          <h2 className="text-xl font-semibold">Phase-1 flow</h2>
          <ol className="mt-5 space-y-4">
            {[
              "Educators create roster labels without child personal details.",
              "Learners enter a short access code and complete a timed exam.",
              "Results show topic-level feedback and study guide links.",
              "Passing attempts generate certificate records with public IDs.",
            ].map((item, index) => (
              <li key={item} className="flex gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center bg-slate-900 text-sm text-white">
                  {index + 1}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
          <a className="mt-6 inline-block text-sky-800 underline" href="/resources">
            Open study guide
          </a>
        </div>
      </section>
    </main>
  );
}
