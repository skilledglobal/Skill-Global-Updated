import {
  Bot,
  BarChart3,
  TrendingUp,
  Video,
  Calculator,
  HeartPulse,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";

const serviceCategories = [
  {
    title: "AI Services",
    icon: Bot,
    services: [
      { label: "Private GPT", href: "/subservices/private-gpt" },
      { label: "Chatbots", href: "/subservices/chatbots" },
      { label: "Prediction Engines", href: "/subservices/prediction-engines" },
    ],
  },
  {
    title: "Business Consulting",
    icon: BarChart3,
    tagline: "From forming your company to growing it with confidence.",
    description:
      "Company formation in the USA and UK, market research, feasibility studies, and forecasting, all from one trusted team.",
    services: [
      { label: "Market Research", href: "/subservices/market-research" },
      {
        label: "Feasibility Studies",
        href: "/subservices/feasibility-studies",
      },
      {
        label: "Business Formation: USA",
        href: "/subservices/business-formation-usa",
      },
      {
        label: "Business Formation: UK",
        href: "/subservices/business-formation-uk",
      },
      { label: "Forecasting", href: "/subservices/prediction-engines" },
    ],
  },
  {
    title: "Digital Growth",
    icon: TrendingUp,
    services: [
      { label: "Websites", href: "/subservices/websites" },
      { label: "SEO", href: "/subservices/seo" },
      { label: "Advertising", href: "/subservices/advertising" },
    ],
  },
  {
    title: "AI Video Production",
    icon: Video,
    services: [
      { label: "Training", href: "/subservices/training" },
      { label: "Explainers", href: "/subservices/explainers" },
      {
        label: "Social Media Videos",
        href: "/subservices/social-media-videos",
      },
    ],
  },
  {
    title: "Tax & Advisory",
    icon: Calculator,
    services: [
      { label: "US Tax", href: "/subservices/us-tax" },
      { label: "Pakistan Tax", href: "/subservices/pakistan-tax" },
      { label: "Business Advisory", href: "/subservices/business-advisory" },
    ],
  },
  {
    title: "Healthcare",
    icon: HeartPulse,
    services: [
      {
        label: "New Pharmacy Development",
        href: "/subservices/new-pharmacy-development",
      },
      {
        label: "AI Workflow Solutions",
        href: "/subservices/ai-workflow-solutions",
      },
      {
        label: "Compliance & PBM Solutions",
        href: "/subservices/compliance-pbm-solutions",
      },
    ],
  },
];

export default function Services() {
  return (
    <main className="min-h-screen overflow-hidden bg-gradient-to-b from-slate-50 via-indigo-50 to-indigo-100 text-slate-900">
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 py-20 font-sans text-white sm:py-24">
        <div
          className="pointer-events-none absolute inset-0 opacity-30 "
          style={{
            backgroundImage:
              "radial-gradient(circle at 18% 20%, #22c55e 0%, transparent 45%), radial-gradient(circle at 82% 75%, #34d399 0%, transparent 45%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 text-left sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-300/10 px-3.5 py-1.5 text-sm font-semibold text-amber-300">
              <Sparkles className="h-4 w-4" />
              What We Do
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Skilled services built for your next venture.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-100">
              Practical AI, business, and digital services to help your
              organization work smarter and grow with confidence.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-widest text-blue-700">
              Our Services
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Six ways we help your business move forward
            </h2>
          </div>

          <div className="grid auto-rows-fr gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {serviceCategories.map((category) => {
              const CategoryIcon = category.icon;

              return (
                <div key={category.title} className="flex h-full flex-col">
                  <article className="flex min-h-[32rem] flex-col rounded-2xl border border-sky-300/30 bg-gradient-to-br from-sky-800 via-indigo-900 to-sky-950 p-6 text-white shadow-[0_14px_40px_rgba(0,0,0,0.28)] transition duration-300 hover:-translate-y-2 hover:border-sky-200/70 hover:shadow-[0_24px_65px_rgba(0,160,255,0.22)]">
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-400/15 text-blue-200 ring-1 ring-blue-300/30 shadow-[0_0_24px_rgba(232,181,46,0.16)]">
                      <CategoryIcon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="whitespace-pre-line text-2xl font-bold leading-tight text-white">
                      {category.title}
                    </h3>
                    {category.tagline && (
                      <p className="mt-3 font-semibold text-blue-200">
                        {category.tagline}
                      </p>
                    )}
                    {category.description && (
                      <p className="mt-3 leading-relaxed text-indigo-100">
                        {category.description}
                      </p>
                    )}
                    {category.services && (
                      <ul className="mt-5 space-y-3">
                        {category.services.map((service) => {
                          const isLink = typeof service !== "string";
                          const label = isLink ? service.label : service;

                          return (
                            <li
                              key={label}
                              className="flex items-center gap-3 text-indigo-100"
                            >
                              <span
                                className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400"
                                aria-hidden="true"
                              />
                              {isLink ? (
                                <Link
                                  to={service.href}
                                  className="cursor-pointer underline-offset-4 hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-blue-300"
                                >
                                  {label}
                                </Link>
                              ) : (
                                label
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </article>
                </div>
              );
            })}
          </div>

          <div className="mt-6 grid gap-8 sm:grid-cols-2 sm:mx-auto sm:max-w-2xl">
            <Link
              to="/partners"
              className="inline-flex items-center justify-center rounded-xl bg-blue-400 px-6 py-3.5 text-center font-semibold text-slate-950 shadow-lg transition hover:-translate-y-1 hover:bg-blue-300 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-4 focus-visible:outline-blue-300"
            >
              Partner With Us
            </Link>
            <Link
              to="/skilled-talent"
              className="inline-flex items-center justify-center rounded-xl mx-6 bg-blue-400 px-6 py-3.5 text-center font-semibold text-slate-950 shadow-lg transition hover:-translate-y-1 hover:bg-blue-300 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-4 focus-visible:outline-blue-300"
            >
              Join SKilled Portal
            </Link>
          </div>

        </div>
      </section>
    </main>
  );
}
