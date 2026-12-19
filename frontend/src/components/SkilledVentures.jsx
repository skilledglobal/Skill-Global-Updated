import { useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../lib/api.js';

const ventures = [
  {
    name: 'StocTok',
    website: 'https://stoctok.com',
    displayWebsite: 'stoctok.com',
    description:
      'An educational financial portal for finance students and potential investors, helping them understand the microeconomics of finance and the financial world through articles and videos.'
  },
  {
    name: 'New York Handicrafts',
    website: 'https://newyorkhandicrafts.com',
    displayWebsite: 'newyorkhandicrafts.com',
    description:
      'An online marketplace for traditional arts and crafts from around the world, from leather and brass to many other handmade works. Artisans and sellers can list their own articles and use the platform as their storefront to reach buyers everywhere.'
  },
  {
    name: 'Gifffree',
    website: 'https://www.gifffree.com',
    displayWebsite: 'www.gifffree.com',
    description:
      'A creative marketplace where artists, illustrators, and photographers sell or license images and videos, hand-painted, AI-generated, or photographed. Buyers can purchase or license content, and a subscription gives video creators a steady source of visuals for their productions.'
  },
  {
    name: 'Theiffa',
    website: 'https://theiffa.com',
    displayWebsite: 'theiffa.com',
    description:
      'The International Forum for Film and Arts, a website that introduces audiences to the milestones of film and art from around the world through short stories, articles, and videos.'
  }
];

const countries = [
  'Australia',
  'Bangladesh',
  'Canada',
  'France',
  'Germany',
  'India',
  'Ireland',
  'Italy',
  'Malaysia',
  'Netherlands',
  'New Zealand',
  'Pakistan',
  'Philippines',
  'Qatar',
  'Saudi Arabia',
  'Singapore',
  'South Africa',
  'Spain',
  'Sri Lanka',
  'United Arab Emirates',
  'United Kingdom',
  'United States',
  'Other'
];

const services = [
  'Validate.',
  'Build.',
  'Launch.',
  'Grow.'
];

const helpOptions = [
  'Feasibility and research',
  'Website or platform',
  'AI solution',
  'Branding and content',
  'Marketing and video',
  'Company formation and tax',
  'Not sure yet'
];

const inputClass =
  'mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-100';
const labelClass = 'text-sm font-semibold text-slate-800';

function Field({ id, label, required = false, children, helpText }) {
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
        {required && <span className="text-red-600"> *</span>}
      </label>
      {children}
      {helpText && <p className="mt-1 text-sm text-slate-500">{helpText}</p>}
    </div>
  );
}

export default function SkilledVentures() {
  const [helpError, setHelpError] = useState('');
  const [submissionMessage, setSubmissionMessage] = useState('');
  const [submissionOk, setSubmissionOk] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    const form = event.currentTarget; // keep a reference: currentTarget is null after an await
    const formData = new FormData(form);
    setSubmissionOk(false);
    if (formData.getAll('helpNeeded').length === 0) {
      setHelpError('Select at least one type of help.');
      return;
    }

    setHelpError('');
    setSubmissionMessage('');
    setSending(true);

    const body = Object.fromEntries(formData);
    body.helpNeeded = formData.getAll('helpNeeded'); // checkbox group -> array

    try {
      await apiRequest('/ventures', { json: body });
      form.reset();
      setSubmissionOk(true);
      setSubmissionMessage('Thank you. Your idea has been received. Our team will contact you about the next steps.');
    } catch (err) {
      setSubmissionMessage(err.message);
    } finally {
      setSending(false);
    }
  };

  return (
    <main className="min-h-screen overflow-hidden bg-gradient-to-b from-slate-50 via-indigo-50 to-indigo-100 text-slate-900">
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 py-20 font-sans text-white sm:py-24">
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'radial-gradient(circle at 18% 20%, #22c55e 0%, transparent 45%), radial-gradient(circle at 82% 75%, #34d399 0%, transparent 45%)'
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 text-left sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <span className="mb-5 inline-flex rounded-full border border-amber-300/30 bg-amber-300/10 px-3.5 py-1.5 text-sm font-semibold text-amber-300">
              Skilled Global Ventures
            </span>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Skilled Ventures
            </h1>
            <p className="mt-3 text-xl font-semibold text-white sm:text-2xl">
              Businesses we build, run, and grow.
            </p>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-100">
              Skilled Global is more than a consulting firm. We create and
              operate our own ventures, and we help other founders turn
              promising ideas into real businesses. Here are the ventures we
              own, run, or are developing.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-widest text-blue-700">
              What We&apos;re Building
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Our Ventures
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {ventures.map((venture) => (
              <article
                key={venture.name}
                className="flex flex-col rounded-2xl border border-blue-300/20 bg-gradient-to-br from-indigo-900 via-indigo-950 to-slate-900 text-white p-6 shadow-[0_14px_40px_rgba(0,0,0,0.28)] transition duration-300 hover:-translate-y-2 hover:border-blue-300/70 hover:shadow-[0_24px_65px_rgba(0,160,255,0.18)] sm:p-8"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <h3 className="text-2xl font-bold text-white">
                    {venture.name}
                  </h3>
                  {venture.name !== 'StocTok' && (
                    <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900">
                      In development
                    </span>
                  )}
                </div>
                <p className="mt-4 flex-1 leading-relaxed text-indigo-100">
                  {venture.description}
                </p>
                <p className="mt-5 text-sm text-indigo-100">
                  Website:{' '}
                  <a
                    href={venture.website}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-blue-300 underline hover:text-white"
                  >
                    {venture.displayWebsite}
                  </a>
                </p>
                <a
                  href={venture.website}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex w-fit rounded-xl bg-blue-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-blue-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300"
                >
                  Explore {venture.name}
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-indigo-200 bg-gradient-to-r from-sky-200/70 via-sky-100/80 to-sky-200/70 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <p className="text-sm font-bold uppercase tracking-widest text-blue-700">
              From Idea to Business
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Have a Business Idea? Build It with Us
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              Great ideas are everywhere, but turning an idea into a working
              business takes skills, time, and money which becomes the main hurdle in progression. If you have a business idea and lack the resources to build
              or market it, come join us. We will take care of your idea from
              development to deployment.
            </p>
          </div>

          <div className="mt-12">
            <h3 className="text-2xl font-bold text-slate-950">
              What We Can Do for Your Idea
            </h3>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {services.map((service) => {
                const descriptions = {
                  'Validate.':
                    'We test your idea with market research and a feasibility study, so you know whether it can work before you invest.',
                  'Build.':
                    'We design and develop your website, platform, or AI solution, along with your brand and content.',
                  'Launch.':
                    'We bring your idea to market with SEO, advertising, and video that introduces your business to the right audience.',
                  'Grow.':
                    'We help you set up the business properly, with company formation, tax, compliance, and the advice to scale.'
                };
                return (
                  <article
                    key={service}
                    className="rounded-2xl border border-blue-300/20 bg-gradient-to-br from-indigo-900 via-indigo-950 to-slate-900 text-white p-6 shadow-[0_14px_40px_rgba(0,0,0,0.28)] transition duration-300 hover:-translate-y-2 hover:border-blue-300/70 hover:shadow-[0_24px_65px_rgba(0,160,255,0.18)]"
                  >
                    <h4 className="text-xl font-bold text-blue-300">
                      {service}
                    </h4>
                    <p className="mt-3 leading-relaxed text-indigo-100">
                      {descriptions[service]}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            <article className="rounded-2xl border border-blue-300/20 bg-gradient-to-br from-indigo-900 via-indigo-950 to-slate-900 text-white p-6 shadow-[0_14px_40px_rgba(0,0,0,0.28)] transition duration-300 hover:-translate-y-2 hover:border-blue-300/70 hover:shadow-[0_24px_65px_rgba(0,160,255,0.18)] sm:p-8">
              <h3 className="text-2xl font-bold text-white">
                Who This Is For
              </h3>
              <p className="mt-4 leading-relaxed text-indigo-100">
                Founders with a new idea, professionals who want to start a
                business next to their career, domain experts who know a market
                well but not how to build for it, and creators who want to turn
                an audience into a business.
              </p>
            </article>
            <article className="rounded-2xl border border-blue-300/20 bg-gradient-to-br from-indigo-900 via-indigo-950 to-slate-900 text-white p-6 shadow-[0_14px_40px_rgba(0,0,0,0.28)] transition duration-300 hover:-translate-y-2 hover:border-blue-300/70 hover:shadow-[0_24px_65px_rgba(0,160,255,0.18)] sm:p-8">
              <h3 className="text-2xl font-bold text-white">
                How We Can Work Together
              </h3>
              <p className="mt-4 leading-relaxed text-indigo-100">
                Depending on the idea, we can work in different ways: a project
                fee to build and launch your business, a partnership in which
                we share ownership and effort, or a revenue-sharing
                arrangement. We agree on the model with you in writing before
                any work begins.
              </p>
            </article>
          </div>

          <div className="mt-12">
            <h3 className="text-2xl font-bold text-slate-900">How It Works</h3>
            <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {[
                ['Share your idea.', 'Complete the short form below.'],
                [
                  'Talk with us.',
                  'We review your idea and arrange a call to understand your goals.'
                ],
                [
                  'Plan together.',
                  'We outline the steps, timeline, and the best way to work together.'
                ],
                [
                  'Agree.',
                  'We put the terms, including confidentiality, in a written agreement.'
                ],
                [
                  'Build and launch.',
                  'Our team and network of skilled professionals take your idea from development to deployment.'
                ]
              ].map(([title, description], index) => (
                <li
                  key={title}
                  className="rounded-2xl border border-blue-300/20 bg-gradient-to-br from-indigo-900 via-indigo-950 to-slate-900 text-white p-5 shadow-[0_14px_40px_rgba(0,0,0,0.28)] transition duration-300 hover:-translate-y-2 hover:border-blue-300/70 hover:shadow-[0_24px_65px_rgba(0,160,255,0.18)]"
                >
                  <span className="text-sm font-bold uppercase tracking-widest text-blue-300">
                    Step {index + 1}
                  </span>
                  <h4 className="mt-2 font-bold text-white">{title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-indigo-100">
                    {description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="idea-submission" className="scroll-mt-24 border-t border-indigo-200 bg-gradient-to-r from-sky-200/70 via-sky-100/80 to-sky-200/70 py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-bold uppercase tracking-widest text-blue-700">
            Idea Submission Form
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Tell Us About Your Idea
          </h2>
          <p className="mt-4 leading-relaxed text-slate-600">
            Share an overview of your idea. Please keep it brief at this stage,
            and we will ask for details after we speak and agree on
            confidentiality.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-8 rounded-2xl border border-sky-300 bg-gradient-to-br from-sky-100 via-sky-50 to-indigo-100 p-5 shadow-sm sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="fullName" label="Full name" required>
                <input id="fullName" name="fullName" autoComplete="name" required className={inputClass} />
              </Field>
              <Field id="email" label="Email address" required>
                <input id="email" name="email" type="email" autoComplete="email" required className={inputClass} />
              </Field>
              <Field id="phone" label="Phone or WhatsApp number" helpText="Include your country code.">
                <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="+1 555 123 4567" className={inputClass} />
              </Field>
              <Field id="country" label="Country" required>
                <select id="country" name="country" defaultValue="" required className={inputClass}>
                  <option value="">Select a country</option>
                  {countries.map((country) => (
                    <option key={country} value={country}>{country}</option>
                  ))}
                </select>
              </Field>
              <Field id="ideaName" label="Name of your idea or business" required>
                <input id="ideaName" name="ideaName" required className={inputClass} />
              </Field>
              <Field id="ideaStage" label="What stage is it at?" required>
                <select id="ideaStage" name="ideaStage" defaultValue="" required className={inputClass}>
                  <option value="">Select a stage</option>
                  <option>Just an idea</option>
                  <option>Plan or prototype</option>
                  <option>Early customers</option>
                  <option>Already running</option>
                </select>
              </Field>
              <div className="sm:col-span-2">
                <Field
                  id="ideaDescription"
                  label="Describe your idea in a few sentences"
                  required
                  helpText="Overview only; please do not include confidential details."
                >
                  <textarea id="ideaDescription" name="ideaDescription" rows="4" required className={inputClass} />
                </Field>
              </div>
              <Field id="targetCustomers" label="Who is it for?">
                <input id="targetCustomers" name="targetCustomers" placeholder="Your target customers" className={inputClass} />
              </Field>
              <Field id="budgetRange" label="Budget range">
                <select id="budgetRange" name="budgetRange" defaultValue="" className={inputClass}>
                  <option value="">Select a range (optional)</option>
                  <option>Not sure yet</option>
                  <option>Under 5,000 USD</option>
                  <option>5,000 to 25,000 USD</option>
                  <option>Over 25,000 USD</option>
                </select>
              </Field>
              <Field id="startTime" label="When would you like to start?">
                <select id="startTime" name="startTime" defaultValue="" className={inputClass}>
                  <option value="">Select a timeframe (optional)</option>
                  <option>Immediately</option>
                  <option>Within a month</option>
                  <option>Within three months</option>
                  <option>Just exploring</option>
                </select>
              </Field>
              <Field id="howHeard" label="How did you hear about us?">
                <select id="howHeard" name="howHeard" defaultValue="" className={inputClass}>
                  <option value="">Select an option (optional)</option>
                  <option>LinkedIn</option>
                  <option>Referral</option>
                  <option>YouTube</option>
                  <option>Search engine</option>
                  <option>Other</option>
                </select>
              </Field>
              <fieldset className="sm:col-span-2">
                <legend className={labelClass}>
                  What help do you need?<span className="text-red-600"> *</span>
                </legend>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {helpOptions.map((option) => (
                    <label key={option} className="flex items-start gap-3 text-sm leading-relaxed text-slate-700">
                      <input
                        type="checkbox"
                        name="helpNeeded"
                        value={option}
                        onChange={() => setHelpError('')}
                        className="mt-1 accent-blue-700"
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
                {helpError && (
                  <p className="mt-2 text-sm text-red-700" role="alert">
                    {helpError}
                  </p>
                )}
              </fieldset>
            </div>

            <label className="mt-6 flex items-start gap-3 text-sm leading-relaxed text-slate-700">
              <input type="checkbox" name="contactConsent" required className="mt-1 accent-blue-700" />
              <span>
                I agree to be contacted by Skilled Global about this enquiry,
                and I understand that submitting an idea does not create any
                obligation on either side until we sign a written agreement.
                <span className="text-red-600"> *</span>
              </span>
            </label>

            <p className="mt-6 text-sm leading-relaxed text-slate-600">
              Your information is kept confidential and used only to respond to
              your enquiry. See our{' '}
              <Link to="/privacy-policy" className="font-semibold text-blue-700 underline hover:text-blue-900">
                Privacy Policy
              </Link>{' '}
              for details.
            </p>

            {submissionMessage && (
              <p role="alert" className={`mt-4 rounded-lg p-4 text-sm leading-relaxed ${submissionOk ? 'bg-green-50 text-green-900' : 'bg-amber-50 text-amber-950'}`}>
                {submissionMessage}
              </p>
            )}

            <input type="text" name="_hp" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

            <button
              type="submit"
              disabled={sending}
              className="mt-6 w-full rounded-xl bg-blue-400 px-5 py-3.5 font-semibold text-slate-950 transition hover:bg-blue-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {sending ? 'Sending...' : 'Submit Your Idea'}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
