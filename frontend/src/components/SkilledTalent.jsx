import { useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../lib/api.js';

const countries = [
  'Australia', 'Bangladesh', 'Canada', 'France', 'Germany', 'India', 'Ireland', 'Italy',
  'Malaysia', 'Netherlands', 'New Zealand', 'Pakistan', 'Philippines', 'Qatar',
  'Saudi Arabia', 'Singapore', 'South Africa', 'Spain', 'Sri Lanka',
  'United Arab Emirates', 'United Kingdom', 'United States', 'Other'
];

const timeZones = [
  'UTC', 'America/New_York', 'America/Chicago', 'America/Denver', 'America/Los_Angeles',
  'Europe/London', 'Europe/Paris', 'Asia/Dubai', 'Asia/Karachi', 'Asia/Kolkata',
  'Asia/Singapore', 'Australia/Sydney'
];

const professionalFields = [
  'AI and Machine Learning', 'Software Development', 'Data and Analytics', 'Cybersecurity',
  'Web and Digital Marketing', 'Video and Design', 'Tax and Accounting', 'Business Consulting',
  'Healthcare and Pharmacy', 'Legal', 'Engineering', 'Other'
];

const experienceLevels = ['Less than 1', '1 to 3', '3 to 5', '5 to 10', '10 or more'];

const workInterests = [
  'Project-based freelance work',
  'Long-term contracts',
  'Part-time work',
  'Full-time placement with a company',
  "Joining Skilled Global's delivery team"
];

const agreements = [
  'I confirm that the information I have provided is accurate.',
  'I am willing to sign a confidentiality agreement and to respect client confidentiality on any project.',
  'I agree that Skilled Global may store my information and contact me about opportunities.',
  'I agree that Skilled Global may share my professional profile, without my contact details, with prospective clients and partners for project and hiring opportunities.',
  'I understand that applying does not guarantee acceptance into the network or a project.'
];

const MAX_RESUME_BYTES = 2 * 1024 * 1024;
const SUMMARY_MAX = 1024;

const inputClass =
  'mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-100';
const labelClass = 'text-sm font-semibold text-slate-800';

// Cleans a phone number: removes a leading apostrophe (Excel artifact), spaces, dashes and brackets.
function normalizePhone(value) {
  return String(value || '').trim().replace(/^'+/, '').replace(/[\s\-().]/g, '');
}

// Turns "a,b ,  c" into "a, b, c" so skills are stored in one consistent format.
function normalizeList(value) {
  return String(value || '')
    .split(/[,\n;]+/)
    .map((item) => item.trim())
    .filter(Boolean)
    .join(', ');
}

function downloadTalentTemplate() {
  const headers = [
    'Full name',
    'Email address',
    'Phone or WhatsApp number',
    'Country of residence',
    'City',
    'Time zone',
    'LinkedIn profile link',
    'Primary field',
    'Professional title',
    'Years of professional experience',
    'Key skills',
    'Tools and technologies',
    'Certifications or licenses',
    'Education and qualifications',
    'Brief summary',
    'Projects',
    'Portfolio or website',
    'Languages',
    'Work interests',
    'Hours available per week',
    'Start date',
    'Preferred working hours',
    'Rate preference',
    'Expected rate and currency',
    'Comfortable with international clients',
    'Why join',
    'Project types',
    'How heard',
  ];

  const escapeXml = (value) => String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

  const headerCells = headers
    .map((header) => `<Cell><Data ss:Type="String">${escapeXml(header)}</Data></Cell>`)
    .join('');
  const spreadsheetXml = `<?xml version="1.0"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:o="urn:schemas-microsoft-com:office:office"
 xmlns:x="urn:schemas-microsoft-com:office:excel"
 xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
  <Styles>
    <Style ss:ID="Header">
      <Font ss:Bold="1"/>
      <Interior ss:Color="#fff3c4" ss:Pattern="Solid"/>
    </Style>
  </Styles>
  <Worksheet ss:Name="Talent Application">
    <Table>
      <Row ss:StyleID="Header">${headerCells}</Row>
      <Row>${headers.map(() => '<Cell><Data ss:Type="String"></Data></Cell>').join('')}</Row>
    </Table>
  </Worksheet>
</Workbook>`;

  const blob = new Blob([spreadsheetXml], { type: 'application/vnd.ms-excel;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Skilled-Talent-Application-Template.xls';
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

// Checks the first bytes of the file (PDF, DOCX or old DOC), not just the extension.
async function hasAllowedFileSignature(file) {
  const head = new Uint8Array(await file.slice(0, 8).arrayBuffer());
  const startsWith = (signature) => signature.every((byte, index) => head[index] === byte);
  return (
    startsWith([0x25, 0x50, 0x44, 0x46]) || // %PDF
    startsWith([0x50, 0x4b, 0x03, 0x04]) || // DOCX (zip)
    startsWith([0xd0, 0xcf, 0x11, 0xe0]) // DOC
  );
}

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

function SectionHeading({ number, title, description }) {
  return (
    <div className="mb-6">
      <p className="text-sm font-bold uppercase tracking-widest text-blue-700">
        Section {number}
      </p>
      <h2 className="mt-1 text-2xl font-extrabold text-slate-950">{title}</h2>
      {description && <p className="mt-2 text-sm text-slate-600">{description}</p>}
    </div>
  );
}

export default function SkilledTalent() {
  const [primaryField, setPrimaryField] = useState('');
  const [country, setCountry] = useState('');
  const [howHeard, setHowHeard] = useState('');
  const [summaryLength, setSummaryLength] = useState(0);
  const [interestError, setInterestError] = useState('');
  const [submissionMessage, setSubmissionMessage] = useState('');
  const [submissionOk, setSubmissionOk] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmissionOk(false);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const interests = formData.getAll('workInterests');
    const resume = formData.get('resume');

    if (interests.length === 0) {
      setInterestError('Select at least one way you would like to work.');
      return;
    }
    setInterestError('');

    // Resume checks
    if (!(resume instanceof File) || resume.size === 0) {
      setSubmissionMessage('Upload your CV or resume. Your application was not sent.');
      return;
    }
    if (resume.size > MAX_RESUME_BYTES) {
      setSubmissionMessage('Your CV or resume must be 2 MB or smaller. Your application was not sent.');
      return;
    }
    if (!/\.(pdf|doc|docx)$/i.test(resume.name) || !(await hasAllowedFileSignature(resume))) {
      setSubmissionMessage('Upload your CV or resume as a real PDF or Word document. Your application was not sent.');
      return;
    }

    // Phone check
    const phone = normalizePhone(formData.get('phone'));
    if (!/^\+[1-9]\d{7,14}$/.test(phone)) {
      setSubmissionMessage('Enter your phone number with the country code, for example +923001234567. Your application was not sent.');
      return;
    }

    setSubmissionMessage('');
    setSending(true);
    try {
      const payload = new FormData();
      for (const [key, value] of formData.entries()) {
        payload.append(key, typeof value === 'string' ? value.trim() : value);
      }
      payload.set('phone', phone);
      payload.set('skills', normalizeList(formData.get('skills')));
      payload.set('tools', normalizeList(formData.get('tools')));
      payload.set('languages', normalizeList(formData.get('languages')));

      await apiRequest('/talent', { formData: payload });

      form.reset();
      setPrimaryField('');
      setCountry('');
      setHowHeard('');
      setSummaryLength(0);
      setSubmissionOk(true);
      setSubmissionMessage('Thank you. Your application has been received. We will contact you if there is a suitable opportunity.');
    } catch (err) {
      setSubmissionMessage(err.message || 'Something went wrong. Please try again.');
    } finally {
      setSending(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 via-indigo-50 to-indigo-100 text-slate-900">
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 py-20 font-sans text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 text-left sm:px-6 lg:px-8">
          <p className="text-sm font-bold uppercase tracking-widest text-amber-300">
            Skilled Talent Group
          </p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Skilled Talent Hub  
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-100">
            Skilled Global is building a network of skilled professionals in
            every industry. If you have real expertise and want access to
            international clients and meaningful projects, tell us about
            yourself. We review every application personally and will contact
            you as the portal opens.
          </p>
          {/* <button
            type="button"
            onClick={downloadTalentTemplate}
            className="mt-6 inline-flex items-center rounded-xl border border-blue-300 bg-white px-5 py-3 font-semibold text-blue-800 shadow-sm transition hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Download XLS Template
          </button> */}
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <form onSubmit={handleSubmit} className="space-y-10">
            <section className="rounded-2xl border border-sky-300 bg-gradient-to-br from-sky-100 via-sky-50 to-indigo-100 p-5 shadow-sm sm:p-8">
              <SectionHeading number="1" title="About You" />
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="fullName" label="Full name" required>
                  <input id="fullName" name="fullName" autoComplete="name" required className={inputClass} />
                </Field>
                <Field id="email" label="Email address" required helpText="Used for all communication">
                  <input id="email" name="email" type="email" autoComplete="email" required className={inputClass} />
                </Field>
                <Field id="phone" label="Phone or WhatsApp number" required helpText="Include country code, for example +923001234567">
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    placeholder="+1 555 123 4567"
                    className={inputClass}
                  />
                </Field>
                <Field id="country" label="Country of residence" required>
                  <select
                    id="country"
                    name="country"
                    value={country}
                    onChange={(event) => setCountry(event.target.value)}
                    required
                    className={inputClass}
                  >
                    <option value="">Select a country</option>
                    {countries.map((item) => <option key={item}>{item}</option>)}
                  </select>
                </Field>
                {country === 'Other' && (
                  <Field id="countryOther" label="Please specify your country" required>
                    <input id="countryOther" name="countryOther" required className={inputClass} />
                  </Field>
                )}
                <Field id="city" label="City">
                  <input id="city" name="city" autoComplete="address-level2" className={inputClass} />
                </Field>
                <Field id="timeZone" label="Time zone" helpText="Optional; helps with project matching">
                  <select id="timeZone" name="timeZone" defaultValue="" className={inputClass}>
                    <option value="">Select a time zone</option>
                    {timeZones.map((zone) => <option key={zone}>{zone}</option>)}
                  </select>
                </Field>
                <Field id="linkedin" label="LinkedIn profile link" required helpText="The strongest way for us to verify your experience">
                  <input id="linkedin" name="linkedin" type="url" required placeholder="https://www.linkedin.com/in/your-profile" className={inputClass} />
                </Field>
              </div>
            </section>

            <section className="rounded-2xl border border-sky-300 bg-gradient-to-br from-sky-100 via-sky-50 to-indigo-100 p-5 shadow-sm sm:p-8">
              <SectionHeading number="2" title="Your Professional Profile" />
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="primaryField" label="Primary field" required>
                  <select
                    id="primaryField"
                    name="primaryField"
                    value={primaryField}
                    onChange={(event) => setPrimaryField(event.target.value)}
                    required
                    className={inputClass}
                  >
                    <option value="">Select your field</option>
                    {professionalFields.map((field) => <option key={field}>{field}</option>)}
                  </select>
                </Field>
                {primaryField === 'Other' && (
                  <Field id="otherField" label="If Other, please specify" required>
                    <input id="otherField" name="otherField" required className={inputClass} />
                  </Field>
                )}
                <Field id="professionalTitle" label="Professional title" required helpText="For example: Senior Data Analyst">
                  <input id="professionalTitle" name="professionalTitle" required className={inputClass} />
                </Field>
                <Field id="experience" label="Years of professional experience" required>
                  <select id="experience" name="experience" defaultValue="" required className={inputClass}>
                    <option value="">Select experience</option>
                    {experienceLevels.map((level) => <option key={level}>{level}</option>)}
                  </select>
                </Field>
                <Field id="skills" label="Key skills" required helpText="List your top skills, separated by commas">
                  <textarea id="skills" name="skills" rows="3" required className={inputClass} />
                </Field>
                <Field id="tools" label="Tools and technologies" helpText="Software, platforms, and languages you use, separated by commas">
                  <textarea id="tools" name="tools" rows="3" className={inputClass} />
                </Field>
                <Field id="certifications" label="Certifications or licenses" helpText="Optional; include the issuing body">
                  <textarea id="certifications" name="certifications" rows="3" className={inputClass} />
                </Field>
                <Field id="education" label="Education and qualifications">
                  <textarea id="education" name="education" rows="3" className={inputClass} />
                </Field>
              </div>
            </section>

            <section className="rounded-2xl border border-sky-300 bg-gradient-to-br from-sky-100 via-sky-50 to-indigo-100 p-5 shadow-sm sm:p-8">
              <SectionHeading number="3" title="Your Experience" />
              <div className="grid gap-5">
                <Field
                  id="summary"
                  label="Brief summary of your experience"
                  required
                  helpText={`About 150 words. ${summaryLength}/${SUMMARY_MAX} characters`}
                >
                  <textarea
                    id="summary"
                    name="summary"
                    rows="5"
                    required
                    maxLength={SUMMARY_MAX}
                    onChange={(event) => setSummaryLength(event.target.value.length)}
                    className={inputClass}
                  />
                </Field>
                <Field id="projects" label="Describe one or two projects you are proud of" required helpText="Tell us what you did, the result, and your role">
                  <textarea id="projects" name="projects" rows="5" required className={inputClass} />
                </Field>
                <Field id="portfolio" label="Portfolio, GitHub, or website link">
                  <input id="portfolio" name="portfolio" type="url" placeholder="https://" className={inputClass} />
                </Field>
                <Field id="resume" label="Upload your CV or resume" required helpText="PDF or Word document, up to 2 MB">
                  <input
                    id="resume"
                    name="resume"
                    type="file"
                    accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                    required
                    className={`${inputClass} file:mr-4 file:rounded-lg file:border-0 file:bg-blue-50 file:px-4 file:py-2 file:font-semibold file:text-blue-800`}
                  />
                </Field>
                <Field id="languages" label="Languages you speak" helpText="Include your level, separated by commas, for example English (fluent), Urdu (native)">
                  <textarea id="languages" name="languages" rows="3" className={inputClass} />
                </Field>
              </div>
            </section>

            <section className="rounded-2xl border border-sky-300 bg-gradient-to-br from-sky-100 via-sky-50 to-indigo-100 p-5 shadow-sm sm:p-8">
              <SectionHeading number="4" title="How You Want to Work" />
              <fieldset>
                <legend className={labelClass}>What are you interested in? <span className="text-red-600">*</span></legend>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {workInterests.map((interest) => (
                    <label key={interest} className="flex items-start gap-3 rounded-xl border border-indigo-200 bg-white/70 p-3 text-sm text-slate-700">
                      <input type="checkbox" name="workInterests" value={interest} onChange={() => setInterestError('')} className="mt-1 accent-blue-700" />
                      <span>{interest}</span>
                    </label>
                  ))}
                </div>
                {interestError && <p className="mt-2 text-sm text-red-700" role="alert">{interestError}</p>}
              </fieldset>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <Field id="hoursAvailable" label="Hours available per week" required>
                  <select id="hoursAvailable" name="hoursAvailable" defaultValue="" required className={inputClass}>
                    <option value="">Select availability</option>
                    <option>Under 10</option>
                    <option>10 to 20</option>
                    <option>20 to 40</option>
                    <option>Full time</option>
                  </select>
                </Field>
                <Field id="startDate" label="When can you start?" required>
                  <select id="startDate" name="startDate" defaultValue="" required className={inputClass}>
                    <option value="">Select start date</option>
                    <option>Immediately</option>
                    <option>Within 2 weeks</option>
                    <option>Within a month</option>
                    <option>More than a month</option>
                  </select>
                </Field>
                <Field id="preferredHours" label="Preferred working hours">
                  <input id="preferredHours" name="preferredHours" className={inputClass} />
                </Field>
                <Field id="ratePreference" label="Rate preference">
                  <select id="ratePreference" name="ratePreference" defaultValue="" className={inputClass}>
                    <option value="">Select a preference (optional)</option>
                    <option>Hourly</option>
                    <option>Per project</option>
                    <option>Monthly</option>
                  </select>
                </Field>
                <Field id="expectedRate" label="Expected rate and currency">
                  <input id="expectedRate" name="expectedRate" placeholder="Optional; can be discussed later" className={inputClass} />
                </Field>
              </div>

              <fieldset className="mt-6">
                <legend className={labelClass}>
                  Are you comfortable working with clients in other countries? <span className="text-red-600">*</span>
                </legend>
                <div className="mt-3 flex gap-6">
                  {['Yes', 'No'].map((answer) => (
                    <label key={answer} className="inline-flex items-center gap-2 text-sm text-slate-700">
                      <input type="radio" name="internationalClients" value={answer} required className="accent-blue-700" />
                      {answer}
                    </label>
                  ))}
                </div>
              </fieldset>
            </section>

            <section className="rounded-2xl border border-sky-300 bg-gradient-to-br from-sky-100 via-sky-50 to-indigo-100 p-5 shadow-sm sm:p-8">
              <SectionHeading number="5" title="About You and Skilled Global" />
              <div className="grid gap-5">
                <Field id="whyJoin" label="Why do you want to join the Skilled Talent Group?" required>
                  <textarea id="whyJoin" name="whyJoin" rows="4" required className={inputClass} />
                </Field>
                <Field id="projectTypes" label="What kind of projects are you looking for?">
                  <textarea id="projectTypes" name="projectTypes" rows="3" className={inputClass} />
                </Field>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field id="howHeard" label="How did you hear about us?" required>
                    <select
                      id="howHeard"
                      name="howHeard"
                      value={howHeard}
                      onChange={(event) => setHowHeard(event.target.value)}
                      required
                      className={inputClass}
                    >
                      <option value="">Select an option</option>
                      <option>LinkedIn</option>
                      <option>Referral</option>
                      <option>YouTube</option>
                      <option>Search engine</option>
                      <option>Other</option>
                    </select>
                  </Field>
                  {howHeard === 'Referral' && (
                    <Field id="referredBy" label="Referred by" helpText="Optional; name of the person who referred you">
                      <input id="referredBy" name="referredBy" className={inputClass} />
                    </Field>
                  )}
                  {howHeard === 'Other' && (
                    <Field id="heardOther" label="Please specify">
                      <input id="heardOther" name="heardOther" className={inputClass} />
                    </Field>
                  )}
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-sky-300 bg-gradient-to-br from-sky-100 via-sky-50 to-indigo-100 p-5 shadow-sm sm:p-8">
              <SectionHeading
                number="6"
                title="Agreements"
                description="All boxes below are required."
              />
              <div className="space-y-4">
                {agreements.map((agreement, index) => (
                  <label key={agreement} className="flex items-start gap-3 text-sm leading-relaxed text-slate-700">
                    <input
                      type="checkbox"
                      name="agreements"
                      value={`agreement-${index + 1}`}
                      required
                      className="mt-1 accent-blue-700"
                    />
                    <span>{agreement}</span>
                  </label>
                ))}
              </div>
            </section>

            <div className="rounded-xl border border-sky-300 bg-gradient-to-br from-sky-100 via-sky-50 to-indigo-100 p-5 shadow-sm sm:p-6">
              <p className="text-sm leading-relaxed text-slate-600">
                Your information will be used to review your application and
                match you with opportunities. See our{' '}
                <Link to="/privacy-policy" className="font-semibold text-blue-700 underline hover:text-blue-900">
                  Privacy Policy
                </Link>{' '}
                for details.
              </p>
              {submissionMessage && (
                <p className={`mt-4 rounded-lg p-4 text-sm leading-relaxed ${submissionOk ? 'bg-green-50 text-green-900' : 'bg-amber-50 text-amber-950'}`} role="alert">
                  {submissionMessage}
                </p>
              )}
              <input type="text" name="_hp" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
              <button
                type="submit"
                disabled={sending}
                className="mt-6 w-full rounded-xl bg-blue-400 px-5 py-3.5 font-semibold text-slate-950 transition hover:bg-blue-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {sending ? 'Sending...' : 'Submit Application'}
              </button>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}
