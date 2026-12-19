import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const services = [
  {
    title: 'AI Services',
    description:
      'Private GPT assistants trained on your own data, intelligent chatbots, and practical AI consulting that shows you where AI genuinely fits in your business.'
  },
  {
    title: 'Business Intelligence',
    description:
      'Market research, feasibility studies, and custom prediction engines that replace guesswork with evidence.'
  },
  {
    title: 'Digital Growth',
    description:
      'Professional websites, search engine optimization, and targeted advertising that make you easy to find and easy to trust.'
  },
  {
    title: 'AI Video Production',
    description:
      'Training videos, explainers, and social media content produced with modern AI tools at a speed and cost that traditional production houses cannot match.'
  },
  {
    title: 'Tax & Advisory',
    description:
      'US tax preparation and planning, support with Pakistani tax matters through our alliance partner, and business advisory for founders building across borders business.'
  },
  {
    title: 'Healthcare',
    description:
      'We help pharmacies and healthcare practices open new locations, automate workflows with AI, and manage compliance and PBM relationships. Our support includes pharmacy licensing and registrations, software and workflow setup, prescription intake and refill automation, prior authorization tracking, inventory mangement, patients communications, and staff training.'
  }
];

const growthSteps = [
  {
    number: '01',
    title: 'Global Alliances',
    paragraphs: [
      <>
        We are forming strategic alliances with established companies in
        different countries, with local knowledge, trusted
        relationships, and expertise. Our first alliance is with{' '}
        <strong>Vohra Business Group</strong>, a Karachi-based tax and trade
        consultancy led by Co-Founder and CEO Shakeel Anjum Vohra. Together we
        help businesses move across borders with the right tax, compliance, and
        growth support in both the United States and Pakistan.
      </>,
      'This is a model we intend to repeat. Each new alliance extends our reach, strengthens our service offering, and gives clients in that region direct access to a global network.'
    ]
  },
  {
    number: '02',
    title: 'Skilled Talent Group',
    paragraphs: [
      <>
        We are creating the <strong>Skilled Talent Group</strong>, a portal
        where skilled professionals from every industry can join, build a
        profile, and become part of a vetted network. We are inviting AI
        engineers, developers, data analysts, designers, video producers,
        marketers, accountants, tax professionals, consultants, and specialists
        from many other fields.
      </>,
      'For professionals, the Skilled Talent Group offers visibility, access to international clients, and the chance to work on meaningful projects without needing to build a global brand alone. For companies, it will become a trusted source of qualified talent, introduced and backed by a team that stands behind its recommendations.'
    ]
  },
  {
    number: '03',
    title: 'Technical Projects Delivered by Our Own Network',
    paragraphs: [
      'As the portal grows, Skilled Global will pursue technical project contracts and deliver them through our own team of professionals drawn from the Skilled Talent Group. Clients get a single accountable partner, with project management, quality control, and the right specialists assembled for the job. Professionals get consistent, high-quality work. Everyone benefits from a model built on trust and accountability.'
    ]
  }
];

const differentiators = [
  {
    title: 'Global perspective, local understanding.',
    description:
      'We work across markets, and our alliances give us real knowledge of how business works in each region.'
  },
  {
    title: 'Practical expertise.',
    description:
      'Our people have hands-on experience in tax, technology, AI, digital media, and we focus on solutions that works in practice, not just in presentations.'
  },
  {
    title: 'Quality through selection.',
    description:
      'We invite and vet our talent carefully, because our reputation depends on the people we put forward.'
  },
  {
    title: 'One accountable partner.',
    description:
      'You deal with a single team that takes responsibility for outcomes, from the first conversation to the final delivery.'
  },
  {
    title: 'Honest advice.',
    description:
      'We tell clients what is realistic, including when something is not the right move.'
  }
];

const waysToWork = [
  {
    title: 'For Company Leaders and Business Owners',
    description:
      'If you lead a company in the UAE, Pakistan, or around the globe and you are interested in a strategic alliance, a referral partnership, or a joint venture, we would like to hear from you. We look for partners who value quality, integrity, and long-term relationships and who bring strengths that complement our own. Contact us with a short introduction about your company, your market, and the kind of collaboration you have in mind.'
  },
  {
    title: 'For Skilled Professionals',
    description:
      'If you are an AI engineer, developer, analyst, designer, producer, consultant, or specialist in any field and like to join the Skilled Talent Group, register with us. Tell us about your skills, your experience, and the nature of projects you want to work on. As the portal opens, you will be among the first invited to build your profile and be considered for our projects.'
  },
  {
    title: 'For Clients',
    description:
      'If you need support with AI, business intelligence, digital growth, video production, tax, or advisory services, or have a technical project that needs the right team, speak with us. We will understand your goals and recommend the clearest path to results.'
  }
];

export default function AboutUs() {
  return (
    <main className="min-h-screen overflow-x-clip bg-gradient-to-b from-slate-50 via-indigo-50 to-indigo-100 text-slate-900">
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 py-20 font-sans text-white sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full bg-green-400/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          classNam e="pointer-events-none absolute -bottom-48 left-1/4 h-80 w-80 rounded-full bg-green-500/20 blur-3xl"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 text-left sm:px-6 lg:px-8">
          <p className="text-sm font-bold uppercase tracking-widest text-amber-300">
            Who We Are
          </p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-green-50 sm:text-5xl lg:text-6xl">
            Skilled Global
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-green-50">
            A US-based consulting company helping businesses grow and
            compete across borders.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-5xl space-y-16 px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        {/* Who We Are Full-Width Colored Band */}
        <section className="relative left-1/2 -ml-[50vw] w-screen bg-gradient-to-r from-sky-100 via-sky-50 to-indigo-100 py-12 sm:py-14">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Who We Are
            </h2>
            <div className="mt-6 max-w-4xl space-y-4 text-lg leading-relaxed text-slate-700">
              <p>
                Skilled Global is a US-based consulting comapny helping businesses grow and compete across borders. We
                combine practical expertise in artificial intelligence,
                business intelligence, digital media and AI video production, We proivde tax and advisory services, delivered by professionals who
                understand both the technical and the commercial realities and obstacles 
                of running a business.
              </p>
              <p>
                We started with a simple belief: talent and opportunities are
                spread across the globe, but they rarely find each other
                efficiently. Companies struggle to find reliable porfessionals.
                Skilled individuals struggle to reach clients beyond their
                own market. Skilled Global exists to close that gap.
              </p>
            </div>
          </div>
        </section>

        {/* Service Cards - Rich Indigo Gradient */}
        <section>
          <div className="max-w-3xl">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              What We Do Today
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-700">
              Our services are built to help ambitious businesses and founders
               to move faster with confidence.
            </p>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {services.map((service) => (
              <article
                key={service.title}
                className="rounded-2xl border border-sky-300/30 bg-gradient-to-br from-sky-800 via-indigo-900 to-sky-950 p-6 text-white shadow-lg shadow-black/20 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-sky-900/25"
              >
                <h3 className="text-xl font-extrabold tracking-tight text-white">
                  {service.title}
                </h3>
                <p className="mt-3 leading-relaxed text-indigo-100">
                  {service.description}
                </p>
              </article>
            ))}
          </div>
          <p className="mt-6 text-lg leading-relaxed text-slate-700">
            Every service is delivered with the same approach: clear
            communication, honest advice, and results you can measure.
          </p>
        </section>

        {/* Where We Are Going - Soft Indigo Tinted Cards */}
        <section className="relative left-1/2 -ml-[50vw] w-screen bg-gradient-to-r from-sky-200/70 via-sky-100/80 to-sky-200/70 py-12 sm:py-14">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Where are we heading
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-slate-700">
                Our ambition is larger than any single service line. Skilled
                Global is growing into a{' '}
                <strong className="text-slate-950">
                  global hub for skilled people
                </strong>
                , a network where talented professionals, trusted partner
                companies, and clients with real projects are connected under
                one reliable name.
              </p>
              <p className="mt-3 text-lg leading-relaxed text-slate-700">
                We are building this in three connected steps.
              </p>
            </div>
            <div className="mt-8 space-y-5">
              {growthSteps.map((step) => (
                <article
                  key={step.number}
                  className="rounded-2xl border border-sky-300/30 bg-gradient-to-br from-sky-800 via-indigo-900 to-sky-950 p-6 text-white shadow-lg shadow-black/20 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-sky-900/25 sm:p-8"
                >
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-sm font-bold text-indigo-700 shadow-sm">
                      {step.number}
                    </span>
                    <div>
                      <h3 className="text-xl font-bold text-white sm:text-2xl">
                        {step.title}
                      </h3>
                      <div className="mt-4 space-y-4 leading-relaxed text-indigo-100">
                        {step.paragraphs.map((paragraph, index) => (
                          <p key={index}>{paragraph}</p>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Differentiators - Dark Slate Cards */}
        <section>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Why Skilled Global
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {differentiators.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-sky-300/30 bg-gradient-to-br from-sky-800 via-indigo-900 to-sky-950 p-6 text-white shadow-lg shadow-black/20 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-sky-900/25"
              >
                <h3 className="text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 leading-relaxed text-indigo-100">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Work With Us - Sky & Indigo Gradient Cards */}
        <section>
          <div className="max-w-3xl">
            {/* <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Work With Us
            </h2> */}
            <p className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              There are three ways to be a part of what we are building.
            </p>
          </div>
          <div className="mt-8 space-y-5">
            {waysToWork.map((option) => (
              <article
                key={option.title}
                className="rounded-2xl border border-sky-300/30 bg-gradient-to-r from-sky-800 via-indigo-900 to-sky-950 p-6 text-white shadow-lg shadow-black/20 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-sky-900/25 sm:p-8"
              >
                <h3 className="text-xl font-bold text-white">
                  {option.title}
                </h3>
                <p className="mt-3 leading-relaxed text-indigo-100">
                  {option.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="rounded-3xl border border-sky-300/30 bg-gradient-to-r from-sky-800 via-indigo-900 to-sky-950 px-6 py-10 text-white shadow-xl shadow-black/20 sm:px-10 sm:py-12">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Let&apos;s Build Something Together
          </h2>
          <p className="mt-5 max-w-4xl text-lg leading-relaxed text-indigo-100">
            Skilled Global is growing with partners and professionals who
            believe that skills, integrity, and collaboration can cross any
            border. Whether you want to partner with us, join our talent
            network, or like to built a project with us, get in touch through our contact page and tell
            us how we can work together.
          </p>
          <Link
            to="/partners"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-blue-300"
          >
            Partner With Us
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>

          <Link
            to="/skilled-talent"
            className="mx-3 mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-blue-300"
          >
            Skilled Talent
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>  
          
        </section>
      </div>
    </main>
  );
}