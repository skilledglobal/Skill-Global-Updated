import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { faqGroups } from '../data/faqs.js';

export default function FAQ() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 via-indigo-50 to-indigo-100 text-slate-900">
      <section className="bg-gradient-to-br from-green-700 via-green-800 to-green-900 py-16 font-sans text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-bold uppercase tracking-widest text-amber-300">
            Skilled Global
          </p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Skilled Global: Frequently Asked Questions
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-green-50">
            Website Q&amp;A: 15 questions in four groups.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-10">
            {faqGroups.map((group) => (
              <section key={group.title} className="rounded-2xl border border-sky-300 bg-gradient-to-br from-sky-100 via-sky-50 to-indigo-100 p-5 shadow-sm sm:p-6">
                <h2 className="mb-4 text-2xl font-extrabold text-slate-950">
                  {group.title}
                </h2>
                <div className="divide-y divide-slate-200 border-y border-slate-200">
                  {group.questions.map((faq) => (
                    <details key={faq.question} className="group py-5">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-slate-950">
                        {faq.question}
                        <ChevronDown
                          className="h-5 w-5 shrink-0 transition group-open:rotate-180"
                          aria-hidden="true"
                        />
                      </summary>
                      <p className="mt-3 whitespace-pre-line pr-8 leading-relaxed text-slate-600">
                        {faq.answer}
                      </p>
                    </details>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <div className="mt-10 rounded-2xl bg-indigo-950 p-7 text-white sm:p-9">
            <h2 className="text-2xl font-extrabold">
              Have another question?
            </h2>
            <p className="mt-3 leading-relaxed text-indigo-100">
              Get in touch and our team will be happy to help.
            </p>
            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-blue-300"
            >
              Contact Us
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
