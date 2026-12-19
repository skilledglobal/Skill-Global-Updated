import React, { useState } from 'react';
import {
  Building2,
  CheckCircle2,
  ChevronDown,
  Mail,
  MessageCircle,
  Phone
} from 'lucide-react';
import { faqs } from '../data/faqs.js';
import { apiRequest } from '../lib/api.js';

const inquiryOptions = [
  {
    value: 'service',
    title: 'I need a service.',
    description:
      'AI services, business intelligence, digital growth, AI video production, or tax and advisory support.'
  },
  {
    value: 'partner',
    title: 'I want to partner with Skilled Global.',
    description:
      'For company leaders and business owners interested in an alliance, referral partnership, or joint venture.'
  },
  {
    value: 'talent',
    title: 'I want to join the Skilled Talent Group.',
    description:
      'For skilled professionals in any industry who want to be part of our talent network.'
  },
  {
    value: 'general',
    title: 'General inquiry.',
    description: 'Anything else you would like to ask.'
  }
];

const initialForm = {
  fullName: '',
  email: '',
  phone: '',
  company: '',
  country: '',
  helpOption: '',
  message: '',
  skill: '',
  experience: '',
  portfolio: '',
  _hp: '' // hidden spam trap, humans never fill it
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSending(true);
    setError('');
    try {
      await apiRequest('/contact', { json: form });
      setSubmitted(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  };

  const inputClass =
    'mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-100';

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 via-indigo-50 to-indigo-100 text-slate-900">
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 py-20 font-sans text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 text-left sm:px-6 lg:px-8">
          <p className="text-sm font-bold uppercase tracking-widest text-amber-300">
            Contact Skilled Global
          </p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Skilled Contacts 
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-100">
            Whether you need a service, want to partner with us, or would like
            to join our talent network, we would be glad to hear from you.
            Choose the option in the form below that fits best, or reach us
            directly using the details on this page.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.36fr_0.64fr] lg:px-8">
          <aside className="h-fit rounded-2xl border border-sky-300 bg-gradient-to-br from-sky-100 via-sky-50 to-indigo-100 p-6 shadow-sm sm:p-8">
            <h2 className="text-2xl font-extrabold">Contact Details</h2>

            <address className="mt-6 space-y-6 not-italic">
              <div className="flex gap-3">
                <Building2 className="mt-1 h-5 w-5 shrink-0 text-blue-700" />
                <div>
                  <p className="font-bold">Skilled Global LLC</p>
                  <p className="mt-1 leading-relaxed text-slate-600">
                    345 Webster Avenue #1N
                    <br />
                    Brooklyn, New York 11230
                    <br />
                    U.S.A.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <Mail className="mt-1 h-5 w-5 shrink-0 text-blue-700" />
                <div>
                  <p className="font-bold">Email</p>
                  <p className="mt-1 text-sm font-semibold text-slate-700">
                    General inquiries, partnerships, and talent applications
                  </p>
                  <a className="mt-1 block text-blue-700 hover:underline" href="mailto:info@skilledglobalusa.com">
                    info@skilledglobalusa.com
                  </a>
                  <p className="mt-3 text-sm font-semibold text-slate-700">
                    Projects, services, and operations
                  </p>
                  <a className="mt-1 block text-blue-700 hover:underline" href="mailto:operations@skilledglobalusa.com">
                    operations@skilledglobalusa.com
                  </a>
                </div>
              </div>

              <div className="flex gap-3">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-blue-700" />
                <div>
                  <p className="font-bold">Phone</p>
                  <a className="mt-1 block text-blue-700 hover:underline" href="tel:+12243868092">
                    +1 224 386 8092
                  </a>
                </div>
              </div>

              <div className="flex gap-3">
                <MessageCircle className="mt-1 h-5 w-5 shrink-0 text-blue-700" />
                <div>
                  <p className="font-bold">WhatsApp</p>
                  <a
                    className="mt-1 block text-blue-700 hover:underline"
                    href="https://wa.me/19293702356"
                    target="_blank"
                    rel="noreferrer"
                  >
                    +1 929 370 2356
                  </a>
                </div>
              </div>
            </address>
          </aside>

          <div className="rounded-2xl border border-sky-300 bg-gradient-to-br from-sky-100 via-sky-50 to-indigo-100 p-6 shadow-sm sm:p-8">
            {submitted ? (
              <div className="flex min-h-[520px] flex-col items-center justify-center text-center">
                <CheckCircle2 className="h-16 w-16 text-green-600" />
                <h2 className="mt-5 text-2xl font-extrabold">
                  Thank you for contacting Skilled Global.
                </h2>
                <p className="mt-3 max-w-xl text-slate-600">
                  We have received your message and will get back to you as soon
                  as possible.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setForm(initialForm);
                    setSubmitted(false);
                  }}
                  className="mt-7 rounded-xl bg-blue-400 px-5 py-3 font-semibold text-slate-950 transition-colors hover:bg-blue-300"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h2 className="text-2xl font-extrabold">Contact Form</h2>

                <div className="mt-7 grid gap-5 sm:grid-cols-2">
                  <label className="text-sm font-semibold">
                    Full name
                    <input name="fullName" value={form.fullName} onChange={handleChange} required className={inputClass} />
                  </label>
                  <label className="text-sm font-semibold">
                    Email address
                    <input type="email" name="email" value={form.email} onChange={handleChange} required className={inputClass} />
                  </label>
                  <label className="text-sm font-semibold">
                    Phone or WhatsApp number <span className="font-normal text-slate-500">(optional)</span>
                    <input type="tel" name="phone" value={form.phone} onChange={handleChange} className={inputClass} />
                  </label>
                  <label className="text-sm font-semibold">
                    Company name <span className="font-normal text-slate-500">(optional)</span>
                    <input name="company" value={form.company} onChange={handleChange} className={inputClass} />
                  </label>
                  <label className="text-sm font-semibold sm:col-span-2">
                    Country
                    <input name="country" value={form.country} onChange={handleChange} required className={inputClass} />
                  </label>
                </div>

                <fieldset className="mt-7">
                  <legend className="text-lg font-extrabold">How Can We Help?</legend>
                  <p className="mt-1 text-sm text-slate-600">
                    Select the option that best describes your inquiry.
                  </p>
                  <div className="mt-4 grid gap-3">
                    {inquiryOptions.map((option) => (
                      <label
                        key={option.value}
                        className={`flex cursor-pointer gap-3 rounded-xl border p-4 transition ${
                          form.helpOption === option.value
                            ? 'border-blue-600 bg-blue-50'
                            : 'border-slate-200 hover:border-blue-300'
                        }`}
                      >
                        <input
                          type="radio"
                          name="helpOption"
                          value={option.value}
                          checked={form.helpOption === option.value}
                          onChange={handleChange}
                          className="mt-1 accent-blue-700"
                          required
                        />
                        <span>
                          <span className="block font-bold">{option.title}</span>
                          <span className="mt-1 block text-sm leading-relaxed text-slate-600">
                            {option.description}
                          </span>
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                {form.helpOption === 'talent' && (
                  <fieldset className="mt-7 rounded-xl border border-blue-200 bg-blue-50/60 p-5">
                    <legend className="px-2 text-sm font-bold text-blue-900">
                      Skilled Talent Group details <span className="font-normal">(optional)</span>
                    </legend>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <label className="text-sm font-semibold">
                        Your main skill or field
                        <input name="skill" value={form.skill} onChange={handleChange} className={inputClass} />
                      </label>
                      <label className="text-sm font-semibold">
                        Years of experience
                        <input name="experience" value={form.experience} onChange={handleChange} className={inputClass} />
                      </label>
                      <label className="text-sm font-semibold sm:col-span-2">
                        LinkedIn or portfolio link
                        <input type="url" name="portfolio" value={form.portfolio} onChange={handleChange} className={inputClass} />
                      </label>
                    </div>
                  </fieldset>
                )}

                <label className="mt-7 block text-sm font-semibold">
                  Your message
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    className={inputClass}
                  />
                </label>

                <input type="text" name="_hp" value={form._hp} onChange={handleChange} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

                {error && (
                  <p role="alert" className="mt-4 rounded-lg bg-red-50 p-4 text-sm leading-relaxed text-red-900">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={sending}
                  className="mt-6 w-full rounded-xl bg-blue-400 px-5 py-3.5 font-semibold text-slate-950 transition hover:bg-blue-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {sending ? 'Sending...' : 'Send Message'}
                </button>
                <p className="mt-4 text-center text-sm text-slate-500">
                  Your information is kept confidential and is used only to respond to your inquiry.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-r from-sky-100 via-sky-50 to-indigo-100 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr]">
            <div className="rounded-2xl bg-indigo-950 p-7 text-white sm:p-9">
              <p className="text-sm font-bold uppercase tracking-widest text-blue-300">
                Prefer to Talk First?
              </p>
              <h2 className="mt-3 text-3xl font-extrabold">
                Book a free introductory call
              </h2>
              <p className="mt-4 leading-relaxed text-indigo-100">
                Tell us about your goals. We will listen, ask the right
                questions, and suggest the clearest path forward.
              </p>
              <a
                href="mailto:operations@skilledglobalusa.com?subject=Book%20a%20Free%20Consultation"
                className="mt-7 inline-flex items-center justify-center rounded-xl bg-blue-400 px-5 py-3 font-semibold text-slate-950 transition-colors hover:bg-blue-300"
              >
                Book a Free Consultation
              </a>
            </div>

            <div>
              <h2 className="text-3xl font-extrabold">Frequently Asked Questions</h2>
              <div className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
                {faqs.map((faq) => (
                  <details key={faq.question} className="group py-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-slate-950">
                      {faq.question}
                      <ChevronDown className="h-5 w-5 shrink-0 transition group-open:rotate-180" />
                    </summary>
                    <p className="mt-3 pr-8 leading-relaxed text-slate-600">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
