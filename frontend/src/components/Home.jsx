import { useRef, useState } from 'react';
import {
  BarChart3,
  Cloud,
  Cpu,
  Database,
  HeartPulse,
  Landmark,
  Radio,
  ShoppingBag,
  Factory,
} from 'lucide-react';
import homeVideo from '../../Video/SKILLED GLOBAL HOME PAGE.mov';

const accelerators = [
  {
    category: 'AI Accelerator',
    title: 'SkilledAI Enterprise Copilot Suite',
    description:
      'A turnkey, SOC2-aligned Retrieval-Augmented Generation (RAG) framework that connects your internal SharePoint, Confluence, ERP, and ticketing systems into a secure conversational assistant.',
    deliverables: [
      'Private VPC LLM Deployment & Vector Indexing',
      'Role-Based Access Control (RBAC) & Audit Logging',
      'Custom Domain Evaluation & Hallucination Guardrails'
    ],
    outcome: 'Deploy in 6 Weeks • 60% Faster Support Resolution',
    icon: Cpu
  },
  {
    category: 'Cloud Blueprint',
    title: 'CloudVelocity Landing Zone & FinOps',
    description:
      'Pre-engineered Infrastructure-as-Code (Terraform) blueprints for AWS and Azure that establish compliant networking, Zero-Trust security, and automated cost governance from day one.',
    deliverables: [
      'Automated Multi-Account Security Guardrails',
      'Real-Time FinOps Anomaly & Tagging Dashboards',
      'GitOps CI/CD Golden Pipelines'
    ],
    outcome: '50% Faster Cloud Onboarding • 30%+ Spend Savings',
    icon: Cloud
  },
  {
    category: 'Data Foundation',
    title: 'Unified Enterprise Data Mesh',
    description:
      'Modernize legacy on-premise warehouses into a governed, AI-ready cloud lakehouse capable of powering both executive analytics and real-time machine learning workloads.',
    deliverables: [
      'Automated Legacy Schema & ETL Migration',
      'Zero-Copy Data Sharing & Catalog Governance',
      'Executive KPI & Predictive Forecasting Suite'
    ],
    outcome: '99.9% Pipeline Reliability • Real-Time Insights',
    icon: Database
  }
];

const industries = [
  { name: 'Financial Services', icon: Landmark },
  { name: 'Healthcare & Life Sciences', icon: HeartPulse },
  { name: 'Retail & E-Commerce', icon: ShoppingBag },
  { name: 'Manufacturing & Supply Chain', icon: Factory },
  { name: 'Public Sector', icon: BarChart3 },
  { name: 'Telecommunications', icon: Radio }
];

const testimonials = [
  {
    initials: 'JV',
    quote:
      'Skilled Global USA transformed our fragmented legacy data estate into a unified Snowflake and AI platform in under five months. Their US architects and global engineering pods operated as a seamless extension of our own team.',
    name: 'Jonathan Vance-Kerr',
    role: 'Chief Information Officer, Meridian Bancorp North America'
  },
  {
    initials: 'DA',
    quote:
      'Their AI Consulting practice stood apart from every other vendor we evaluated. Instead of slideware, they delivered a secure enterprise copilot that cut our clinical support ticket resolution time by more than half.',
    name: 'Dr. Ananya Patel',
    role: 'VP of Digital Health & Innovation, Vanguard BioHealth Systems'
  },
  {
    initials: 'MR',
    quote:
      'Migrating 140+ mission-critical workloads to AWS with zero customer downtime seemed daunting until we partnered with Skilled Global USA. We also reduced our projected cloud run-rate by 34% through their FinOps framework.',
    name: 'Michael Rossiter',
    role: 'SVP of Enterprise Infrastructure, Apex Global Logistics'
  }
];

const caseStudies = [
  {
    category: 'Financial Services',
    client: 'Top-20 US Commercial Lender',
    title: 'Enterprise GenAI Underwriting & Compliance Copilot',
    description:
      'Deployed a private, SOC2-compliant RAG intelligence platform enabling 1,200+ underwriters to synthesize complex commercial loan documents in seconds.',
    metrics: [
      { value: '62% Faster', label: 'Underwriting Speed' },
      { value: '$4.2M', label: 'Annual Cost Savings' }
    ]
  },
  {
    category: 'Healthcare & Life Sciences',
    client: 'Multi-State Healthcare Network',
    title: 'Zero-Downtime Multi-Cloud Migration & FHIR Data Lakehouse',
    description:
      'Migrated 85+ clinical and patient-engagement applications to AWS while unifying 40M+ patient records into a real-time analytics lakehouse.',
    metrics: [
      { value: '34%', label: 'Cloud Spend Reduction' },
      { value: '99.99%', label: 'System Availability' }
    ]
  },
  {
    category: 'Retail & E-Commerce',
    client: 'Omnichannel Fortune 500 Retailer',
    title: 'AI-Driven Supply Chain Forecasting & Order Automation',
    description:
      'Replaced manual spreadsheet forecasting and brittle EDI workflows with ML demand models and automated fulfillment orchestration across 600+ stores.',
    metrics: [
      { value: '-41%', label: 'Stockout Reduction' },
      { value: '3.8x', label: 'Fulfillment ROI' }
    ]
  }
];

const sectionHeadingClass =
  'text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl';

export default function Home() {
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);

  const toggleAudio = () => {
    const video = videoRef.current;

    if (!video) return;

    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  return (
    <main className="bg-slate-50 text-slate-900">
      <section className="home-blue-background bg-gradient-to-br from-slate-950 via-indigo-950 to-green-950 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-6 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            Skilled Global USA
          </h2>
          <div className="overflow-hidden rounded-2xl shadow-xl">
            <video
              ref={videoRef}
              className="aspect-video w-full"
              src={homeVideo}
              autoPlay
              muted={isMuted}
              loop
              playsInline
              preload="metadata"
            />
          </div>
          <button
            type="button"
            onClick={toggleAudio}
            className="mt-3 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {isMuted ? 'Unmute Audio' : 'Mute Audio'}
          </button>
        </div>
      </section>

      {/* <section
        id="featured-solutions"
        className="scroll-mt-20 pb-16 pt-[calc(5rem+5vh)] sm:pb-20 sm:pt-[calc(6rem+5vh)] lg:pb-24 lg:pt-[calc(7rem+5vh)]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-widest text-blue-700">
                Featured Solutions &amp; Accelerators
              </p>
              <h2 className={`mt-3 ${sectionHeadingClass}`}>
                Pre-Engineered Frameworks to De-Risk &amp; Accelerate Delivery
              </h2>
            </div>
            <a
              href="mailto:operations@skilledglobalusa.com?subject=Request%20Architecture%20Walkthrough"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 font-semibold text-white transition hover:bg-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
            >
              Request Architecture Walkthrough
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {accelerators.map((accelerator) => {
              const Icon = accelerator.icon;

              return (
                <article
                  key={accelerator.title}
                  className="flex flex-col rounded-2xl border border-blue-300/25 bg-gradient-to-br from-indigo-900 to-indigo-800 p-6 shadow-lg shadow-indigo-900/15 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-900/25 sm:p-7"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-indigo-700">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <p className="mt-5 text-sm font-bold uppercase tracking-widest text-indigo-100">
                    {accelerator.category}
                  </p>
                  <h3 className="mt-2 text-xl font-bold leading-snug text-white">
                    {accelerator.title}
                  </h3>
                  <p className="mt-4 leading-relaxed text-indigo-50">
                    {accelerator.description}
                  </p>
                  <h4 className="mt-6 text-sm font-bold text-white">
                    Key Deliverables
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-indigo-50">
                    {accelerator.deliverables.map((deliverable) => (
                      <li key={deliverable} className="flex gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-200"
                          aria-hidden="true"
                        />
                        <span>{deliverable}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-auto border-t border-blue-300/25 pt-6 font-semibold text-white">
                    {accelerator.outcome}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="industry-expertise"
        className="scroll-mt-20 bg-white py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <p className="text-sm font-bold uppercase tracking-widest text-blue-700">
              Industry Expertise
            </p>
            <h2 className={`mt-3 ${sectionHeadingClass}`}>
              Deep Domain Mastery Across Regulated &amp; High-Growth Sectors
            </h2>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-600">
              We combine technical excellence with industry-specific
              compliance, data standards, and operational workflows.
            </p>
          </div>

          <ul className="mt-8 flex flex-wrap gap-3">
            {industries.map((industry) => {
              const Icon = industry.icon;
              return (
                <li
                  key={industry.name}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-700"
                >
                  <Icon className="h-4 w-4 text-blue-700" aria-hidden="true" />
                  {industry.name}
                </li>
              );
            })}
          </ul>

          <article className="mt-10 grid overflow-hidden rounded-3xl bg-slate-950 text-white lg:grid-cols-[0.9fr_1.1fr]">
            <div className="bg-gradient-to-br from-indigo-800 to-indigo-950 p-7 sm:p-10">
              <p className="text-sm font-bold uppercase tracking-widest text-blue-200">
                Financial Services
              </p>
              <p className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl">
                99.995% Uptime
              </p>
              <p className="mt-2 text-blue-100">
                on Mission-Critical FinTech Workloads
              </p>
            </div>
            <div className="p-7 sm:p-10">
              <h3 className="text-2xl font-bold leading-snug sm:text-3xl">
                Resilient Core Modernization, Fraud AI &amp; Regulatory
                Compliance
              </h3>
              <p className="mt-4 leading-relaxed text-slate-300">
                We partner with retail banks, wealth managers, and FinTech
                innovators to modernize legacy core systems, deploy real-time
                AI fraud detection, and maintain strict PCI-DSS, SOC2, and SOX
                compliance.
              </p>
              <h4 className="mt-6 font-bold">High-Impact Industry Solutions</h4>
              <ul className="mt-3 space-y-2 text-slate-300">
                <li>Real-time AI transaction anomaly &amp; AML detection</li>
                <li>Cloud-native digital banking &amp; open API ecosystems</li>
                <li>Automated regulatory reporting &amp; risk modeling</li>
              </ul>
              <a
                href="mailto:operations@skilledglobalusa.com?subject=Financial%20Services%20Practice%20Lead"
                className="mt-7 inline-flex items-center gap-2 font-semibold text-blue-300 transition hover:text-white"
              >
                Speak with a Practice Lead
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>
      </section> */}

      {/* <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-bold uppercase tracking-widest text-blue-700">
            Client Testimonials
          </p>
          <h2 className={`mt-3 ${sectionHeadingClass}`}>
            Trusted by Enterprise Technology &amp; Business Leaders
          </h2>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <figure
                key={testimonial.initials}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7"
              >
                <blockquote className="flex-1 text-lg leading-relaxed text-slate-700">
                  “{testimonial.quote}”
                </blockquote>
                <figcaption className="mt-7 flex items-center gap-4 border-t border-slate-100 pt-5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-indigo-900 font-bold text-white">
                    {testimonial.initials}
                  </span>
                  <span>
                    <span className="block font-bold text-slate-950">
                      {testimonial.name}
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-slate-500">
                      {testimonial.role}
                    </span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section> */}

      {/* <section
        id="case-studies"
        className="scroll-mt-20 bg-white py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-bold uppercase tracking-widest text-blue-700">
            Case Studies Preview
          </p>
          <h2 className={`mt-3 ${sectionHeadingClass}`}>
            Proven Enterprise Outcomes &amp; Measurable ROI
          </h2>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-600">
            Explore how Skilled Global USA partners with industry leaders to
            solve complex cloud, AI, and operational challenges.
          </p>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {caseStudies.map((caseStudy) => (
              <article
                key={caseStudy.title}
                className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-7"
              >
                <div className="flex flex-wrap gap-x-2 gap-y-1 text-sm font-semibold text-blue-800">
                  <span>{caseStudy.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{caseStudy.client}</span>
                </div>
                <h3 className="mt-4 text-xl font-bold leading-snug text-slate-950">
                  {caseStudy.title}
                </h3>
                <details className="mt-4">
                  <summary className="cursor-pointer font-semibold text-blue-700 hover:text-blue-900">
                    Read Full Case Study
                  </summary>
                  <p className="mt-3 leading-relaxed text-slate-600">
                    {caseStudy.description}
                  </p>
                </details>
                <div className="mt-auto grid grid-cols-2 gap-4 border-t border-slate-200 pt-6">
                  {caseStudy.metrics.map((metric) => (
                    <div key={metric.label}>
                      <p className="text-2xl font-extrabold text-indigo-900">
                        {metric.value}
                      </p>
                      <p className="mt-1 text-sm leading-snug text-slate-600">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section> */}

      {/* <section id="transformation" className="scroll-mt-20 px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-3xl bg-indigo-950 px-6 py-10 text-white sm:px-10 sm:py-14 lg:px-14">
          <p className="text-sm font-bold uppercase tracking-widest text-blue-300">
            Start Your Transformation Journey
          </p>
          <h2 className="mt-3 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-4xl">
            Ready to Accelerate Your AI &amp; Cloud Roadmap?
          </h2>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-indigo-100">
            Schedule a complimentary 30-minute executive discovery session with
            our US principal architects to evaluate high-ROI use cases and
            build a custom delivery roadmap.
          </p>
          <a
            href="mailto:operations@skilledglobalusa.com?subject=Complimentary%20Executive%20Discovery%20Session"
            className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 font-semibold text-indigo-950 transition hover:bg-blue-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Schedule a Complimentary Discovery Session
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </a>
        </div>
      </section> */}
    </main>
  );
}
