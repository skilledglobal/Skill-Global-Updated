export default function LegalPage({ title, effectiveDate, intro, sections }) {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 via-indigo-50 to-indigo-100 text-slate-900">
      <section className="bg-gradient-to-br from-green-700 via-green-800 to-green-900 py-16 font-sans text-white sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-bold uppercase tracking-widest text-amber-300">
            Skilled Global
          </p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
            {title}
          </h1>
          <p className="mt-5 text-green-50">Effective date: {effectiveDate}</p>
        </div>
      </section>

      <article className="mx-auto max-w-4xl space-y-6 rounded-2xl border border-sky-300 bg-gradient-to-br from-sky-100 via-sky-50 to-indigo-100 px-6 py-8 leading-relaxed text-slate-700 shadow-sm sm:px-8 sm:py-10 lg:my-12 lg:px-10">
        {intro && <p>{intro}</p>}
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-2xl font-extrabold text-slate-950">
              {section.title}
            </h2>
            <div className="mt-3 space-y-3">
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.bullets && (
                <ul className="list-disc space-y-2 pl-6">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        ))}
      </article>
    </main>
  );
}
