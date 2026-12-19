import { useState } from 'react';
import { apiRequest } from '../lib/api.js';
import { Link } from 'react-router-dom';
import { ArrowRight, Globe2, Handshake, UsersRound } from 'lucide-react';

const benefits = [
  {
    title: 'Reach new markets.',
    description:
      'Connect with clients and opportunities in other countries through a trusted network.',
    icon: Globe2
  },
  {
    title: 'Offer more to your clients.',
    description:
      'Give your clients access to AI, business intelligence, digital growth, AI video production, healthcare, and tax and advisory services without building them yourself.',
    icon: ArrowRight
  },
  {
    title: 'Tap into skilled talent.',
    description:
      'As the Skilled Talent Group grows, partners gain access to vetted professionals for projects and hiring needs.',
    icon: UsersRound
  },
  {
    title: 'Grow through trust.',
    description:
      'We build long-term relationships based on quality, integrity, and shared success.',
    icon: Handshake
  }
];

const partnershipTypes = [
  'Strategic alliance',
  'Referral partnership',
  'Joint venture',
  'Not sure yet'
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

const inputClass =
  'mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-100';
const labelClass = 'text-sm font-semibold text-slate-800';

function Field({ id, label, required = false, children }) {
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
        {required && <span className="text-red-600"> *</span>}
      </label>
      {children}
    </div>
  );
}

export default function PartnersWithUS() {
  const [submissionMessage, setSubmissionMessage] = useState('');
  const [submissionOk, setSubmissionOk] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget; // keep a reference: currentTarget is null after an await
    setSending(true);
    setSubmissionOk(false);
    setSubmissionMessage('');
    try {
      await apiRequest('/partners', { json: Object.fromEntries(new FormData(form)) });
      form.reset();
      setSubmissionOk(true);
      setSubmissionMessage('Thank you. Your partnership inquiry has been sent. Our team will contact you soon.');
    } catch (err) {
      setSubmissionMessage(err.message);
    } finally {
      setSending(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 via-indigo-50 to-indigo-100 text-slate-900">
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 py-20 font-sans text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl text-left">
            <p className="text-sm font-bold uppercase tracking-widest text-amber-300">
              Global Alliances
            </p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Skilled Global Alliance 
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-100">
              Skilled Global is building a network of alliances with trusted
              companies in different countries. Each partner brings local
              knowledge, strong relationships, and complementary expertise.
              Together, we offer clients one connected network, and we give
              partners access to new markets, new clients, and a growing
              community of skilled professionals.
            </p>
            {/* <a
              href="#partner-inquiry"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-400 px-6 py-3.5 font-semibold text-slate-950 transition hover:bg-blue-300"
            >
              Partner With Us
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </a> */}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-widest text-blue-700">
              Why Partner With Skilled Global
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Build more opportunities together
            </h2>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <article
                  key={benefit.title}
                  className="rounded-2xl border border-indigo-800 bg-indigo-900 p-6 shadow-sm"
                >
                  <Icon className="h-7 w-7 text-indigo-200" aria-hidden="true" />
                  <h3 className="mt-4 text-lg font-bold text-white">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-indigo-100">
                    {benefit.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-r from-sky-100 via-sky-50 to-indigo-100 py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-blue-700">
              Who We Partner With
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Trusted companies with complementary strengths
            </h2>
            <p className="mt-5 leading-relaxed text-slate-600">
              We look for established companies that have a good reputation
              and a real presence in their market, offer services that
              complement ours, care about quality and honest dealing with
              clients, and want a long-term relationship rather than a
              one-time arrangement.
            </p>
            <p className="mt-4 leading-relaxed text-slate-600">
              We welcome consultancies, accounting and tax firms, technology
              companies, marketing and media agencies, healthcare and pharmacy
              businesses, and other professional service firms.
            </p>
          </div>

          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-blue-700">
              Ways to Partner
            </p>
            <div className="mt-4 space-y-4">
              <article className="rounded-xl border border-blue-300/25 bg-gradient-to-r from-indigo-900 to-indigo-800 p-5 shadow-md">
                <h3 className="font-bold text-white">Strategic Alliance</h3>
                <p className="mt-2 leading-relaxed text-indigo-50">
                  A close, long-term relationship in which both companies
                  share clients, expertise, and opportunities. Our alliance
                  with Vohra Business Group is an example.
                </p>
              </article>
              <article className="rounded-xl border border-blue-300/25 bg-gradient-to-r from-indigo-900 to-indigo-800 p-5 shadow-md">
                <h3 className="font-bold text-white">Referral Partnership</h3>
                <p className="mt-2 leading-relaxed text-indigo-50">
                  A simpler arrangement in which each side introduces clients
                  to the other when there is a good fit.
                </p>
              </article>
              <article className="rounded-xl border border-blue-300/25 bg-gradient-to-r from-indigo-900 to-indigo-800 p-5 shadow-md">
                <h3 className="font-bold text-white">Joint Venture</h3>
                <p className="mt-2 leading-relaxed text-indigo-50">
                  A shared project or business created together, with shared
                  responsibility and shared returns.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-widest text-blue-700">
              How It Works
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
              From introduction to working together
            </h2>
          </div>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {[
              ['Introduce yourself.', 'Complete the short form below.'],
              ['Talk with us.', 'If there is a good fit, we arrange an introductory call to learn about your company and your goals.'],
              ['Review together.', 'Both sides review how the partnership would work.'],
              ['Agree.', 'We put the terms in a written agreement.'],
              ['Go live.', "Your company profile is published on our website, with your approval, and we start working together."]
            ].map(([title, description], index) => (
              <li key={title} className="rounded-2xl border border-indigo-800 bg-indigo-900 p-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-sm font-bold text-indigo-700">
                  {index + 1}
                </span>
                <h3 className="mt-4 font-bold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-indigo-100">
                  {description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-gradient-to-r from-sky-100 via-sky-50 to-indigo-100 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/our-partner"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-400 px-6 py-3.5 font-semibold text-slate-950 transition hover:bg-blue-300"
          >
            Our Alliance Partners
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
          {/* <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Building trusted connections across borders
          </h2>
          <article id="vohra-profile" className="mt-8 max-w-3xl rounded-2xl border border-blue-300/25 bg-gradient-to-br from-indigo-900 to-indigo-800 p-6 shadow-lg shadow-black/20 sm:p-8">
            <p className="text-sm font-bold uppercase tracking-widest text-indigo-100">
              Karachi, Pakistan
            </p>
            <h3 className="mt-2 text-2xl font-extrabold text-white">
              Vohra Business Group
            </h3>
            <p className="mt-3 leading-relaxed text-indigo-50">
              A tax and trade consultancy led by Co-Founder and CEO Shakeel
              Anjum Vohra. Together we support businesses working across the
              United States and Pakistan with one aligned team.
            </p>
            <details className="mt-5">
              <summary className="inline-flex cursor-pointer list-none items-center gap-2 rounded-xl bg-blue-400 px-5 py-3 font-semibold text-slate-950 hover:bg-blue-300">
                View profile
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </summary>
              <p className="mt-4 leading-relaxed text-indigo-50">
                Vohra Business Group is a Karachi-based tax and trade
                consultancy. Its alliance with Skilled Global combines
                Pakistan tax and trade expertise with US tax and business
                services for clients working across both countries.
              </p>
            </details>
          </article> */}
          {/* <p className="mt-6 text-sm text-slate-500">
            New partners will be added here as alliances are finalized.
          </p> */}
        </div>
      </section>

      <section id="partner-inquiry" className="scroll-mt-24 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-bold uppercase tracking-widest text-blue-700">
            Partner Inquiry Form
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Tell Us About Your Company
          </h2>
          <p className="mt-4 leading-relaxed text-slate-600">
            Share a few details and we will be in touch. We review every
            inquiry personally.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 rounded-2xl border border-sky-300 bg-gradient-to-br from-sky-100 via-sky-50 to-indigo-100 p-5 shadow-sm sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="companyName" label="Company name" required>
                <input id="companyName" name="companyName" required className={inputClass} />
              </Field>
              <Field id="companyWebsite" label="Company website" required>
                <input id="companyWebsite" name="companyWebsite" type="url" placeholder="https://" required className={inputClass} />
              </Field>
              <Field id="companyCountry" label="Country" required>
                <select id="companyCountry" name="companyCountry" defaultValue="" required className={inputClass}>
                  <option value="">Select a country</option>
                  {countries.map((country) => <option key={country}>{country}</option>)}
                </select>
              </Field>
              <Field id="contactName" label="Your full name" required>
                <input id="contactName" name="contactName" autoComplete="name" required className={inputClass} />
              </Field>
              <Field id="roleTitle" label="Your role or title" required>
                <input id="roleTitle" name="roleTitle" required className={inputClass} />
              </Field>
              <Field id="email" label="Email address" required>
                <input id="email" name="email" type="email" autoComplete="email" required className={inputClass} />
              </Field>
              <Field id="phone" label="Phone or WhatsApp number">
                <input id="phone" name="phone" type="tel" placeholder="Include country code" className={inputClass} />
              </Field>
              <Field id="partnershipType" label="Type of partnership" required>
                <select id="partnershipType" name="partnershipType" defaultValue="" required className={inputClass}>
                  <option value="">Select a partnership type</option>
                  {partnershipTypes.map((type) => <option key={type}>{type}</option>)}
                </select>
              </Field>
              <div className="sm:col-span-2">
                <Field id="industryServices" label="Industry and main services" required>
                  <input id="industryServices" name="industryServices" placeholder="For example: tax consultancy, IT services" required className={inputClass} />
                </Field>
              </div>
              <div className="sm:col-span-2">
                <Field
                  id="partnershipGoals"
                  label="Tell us what you are looking for, and what your company can bring to the partnership"
                  required
                >
                  <textarea id="partnershipGoals" name="partnershipGoals" rows="6" required className={inputClass} />
                </Field>
                <p className="mt-1 text-sm text-slate-500">About 100 words is enough.</p>
              </div>
            </div>

            <label className="mt-6 flex items-start gap-3 text-sm leading-relaxed text-slate-700">
              <input type="checkbox" name="contactConsent" required className="mt-1 accent-blue-700" />
              <span>
                I agree that Skilled Global may contact me about this inquiry
                and store the information I have provided for that purpose. <span className="text-red-600">*</span>
              </span>
            </label>

            <p className="mt-6 text-sm leading-relaxed text-slate-600">
              Your information will be used only to respond to your inquiry.
              See our{' '}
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
              {sending ? 'Sending...' : 'Send Partnership Inquiry'}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
