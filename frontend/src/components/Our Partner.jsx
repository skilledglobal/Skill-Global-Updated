export default function OurPartner() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 via-indigo-50 to-indigo-100 text-slate-900">
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 py-20 font-sans text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 text-left sm:px-6 lg:px-8">
          {/* <p className="text-sm font-bold uppercase tracking-widest text-blue-300">
            Our Partner
          </p> */}
          <h1 className="mt-3 text-left text-4xl font-extrabold tracking-tight sm:text-5xl">
            Skilled Global Partners
          </h1>
          {/* <p className="mt-4 text-lg text-slate-300">Karachi, Pakistan</p> */}
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            <article className="rounded-2xl border border-blue-300/25 bg-gradient-to-br from-indigo-900 to-indigo-800 p-6 shadow-lg shadow-indigo-900/15 sm:p-8">
              <p className="text-sm font-bold uppercase tracking-widest text-indigo-100">
                Strategic Alliance
              </p>
              <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
                Vohra Business Group
              </h2>
              <p className="mt-4 leading-relaxed text-indigo-50">
                Based in Karachi, Pakistan, Vohra Business Group is a tax and
                trade consultancy.
              </p>
              <a
                href="https://www.vohrabusiness.com/"
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center justify-center rounded-xl bg-blue-400 px-6 py-3.5 font-semibold text-slate-950 transition hover:bg-blue-300 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-4 focus-visible:outline-blue-300"
              >
                Explore Vohra Business Group
              </a>
            </article>

            <article className="rounded-2xl border border-blue-300/25 bg-gradient-to-br from-indigo-900 to-indigo-800 p-6 shadow-lg shadow-indigo-900/15 sm:p-8">
              <p className="text-sm font-bold uppercase tracking-widest text-indigo-100">
                Vohra Business Group Partner
              </p>
              <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
                DTX Ignite Technologies
              </h2>
              <p className="mt-4 leading-relaxed text-indigo-50">
                DTX Ignite Technologies partners with Vohra Business Group.
              </p>
              <a
                href="https://www.dtxignite.com/"
                target="_blank"
                rel="noreferrer"
                className="mt-13 inline-flex items-center justify-center rounded-xl bg-blue-400 px-6 py-3.5 font-semibold text-slate-950 transition hover:bg-blue-300 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-4 focus-visible:outline-blue-300"
              >
                Explore Ignite Technologies
              </a>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
