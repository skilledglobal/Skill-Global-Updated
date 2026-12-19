import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const subservices = {
  'private-gpt': {
    category: 'AI Services',
    title: 'Private GPT',
    paragraphs: [
      'Every business sits on a goldmine of knowledge: contracts, policies, manuals, reports, emails, and years of accumulated expertise. The problem is that nobody can find it quickly. Private GPT solves this by giving your organization its own AI assistant, trained on your documents and data and deployed in a secure environment that you control. Instead of digging through folders or interrupting colleagues, your team simply asks a question in plain language and receives an accurate, sourced answer in seconds.',
      'Unlike public AI tools, your information is never used to train external models and never leaves your controlled environment. That makes Private GPT ideal for firms handling confidential client data, financial records, legal material, or proprietary processes. We handle the full build: connecting your data sources, setting access permissions by role, tuning the assistant to your terminology, and training your staff to use it well.',
      'Typical uses include internal knowledge search, onboarding new employees, drafting reports from existing material, answering policy and compliance questions, and supporting customer-facing teams with consistent information. The result is faster decisions, less repetitive work, and a team that spends its time on judgment instead of searching. With Skilled Global, you get the power of modern AI with the privacy and governance your business requires.'
    ]
  },
  chatbots: {
    category: 'AI Services',
    title: 'Chatbots',
    paragraphs: [
      'Your customers expect answers instantly, at any hour, on the channel they already use. Our custom chatbots make that possible without growing your support team. We design and deploy intelligent assistants for your website or internal staff portals, each one trained on your own services, pricing, policies, and frequently asked questions so it speaks accurately and in your brand voice.',
      'A good chatbot does more than answer questions: it leads by asking the right questions, books appointments, collects customer details, routes complex issues to a human, and follows up with prospects who have gone quiet. For internal use, chatbots can help employees find HR policies, IT help, or process guidance without waiting for a reply.',
      'Every chatbot we build is tested against real customer scenarios before launch and refined afterward using actual conversation data, so it keeps getting better. You also get clear reporting on what customers are asking, which reveals gaps in your website, offers, and service. The outcome is shorter response times, lower support costs, more captured leads, and happier customers.'
    ]
  },
  'ai-consulting': {
    category: 'AI Services',
    title: 'AI Consulting',
    paragraphs: [
      'Most businesses know AI matters, but few know where to begin. Tools appear daily, vendors make bold promises, and it is hard to tell what will genuinely help and what will waste time and money. AI Consulting from Skilled Global cuts through the noise with clear, practical, business-first guidance.',
      'We start by understanding how your company actually works: your workflows, bottlenecks, data, and goals. From there, we identify the specific opportunities where AI can save time, reduce cost, or create revenue, and rank them by impact and effort so you know what to do first. We recommend the right tools for your situation, whether off-the-shelf products or custom solutions, and we are candid when AI is not the right answer.',
      'Our consulting also covers data privacy, security, responsible use, staff training, and change management. We help you write sensible AI usage policies, evaluate vendors, and design pilot projects that prove value before you scale. You finish with a realistic roadmap, measurable targets, and a team that is confident using AI.'
    ]
  },
  'market-research': {
    category: 'Business Consulting',
    title: 'Market Research',
    paragraphs: [
      'Successful decisions begin with an accurate picture of the market. Our Market Research service gives you that picture, grounded in real evidence rather than assumptions. We study your industry, your competitors, and your potential customers to show you where demand exists, who is already serving it, and where the gaps are.',
      'Depending on your needs, a project may include market sizing, competitor profiling, pricing analysis, customer segmentation, trend and regulatory review, and analysis of customer needs and buying behavior. We combine public data, industry sources, and modern AI-assisted analysis to work quickly without sacrificing depth, and we present findings in a clear report that highlights what matters and what to do about it.',
      'This work is valuable whenever you are launching a product, entering a new city or country, repositioning your brand, raising investment, or simply trying to understand why growth has slowed. Because we work across borders, with a growing network of partners across North America, the Middle East, and South Asia, we bring a genuinely international perspective, which is especially useful for businesses expanding across these regions. You receive actionable insights, not a pile of statistics: a clear view of your opportunity, your competition, and the smartest next step to take with confidence.'
    ]
  },
  'feasibility-studies': {
    category: 'Business Consulting',
    title: 'Feasibility Studies',
    paragraphs: [
      'Before you commit significant money, time, and reputation to a new venture, you deserve to know whether it can succeed. A Skilled Global feasibility study answers that question with rigor and honesty. We examine your idea from every angle that matters: market demand, financial projections, operational requirements, technical viability, legal and regulatory factors, and the risks that could derail it.',
      'Our reports include realistic cost and revenue models, break-even analysis, sensitivity scenarios showing what happens if assumptions change, and a clear assessment of competitive conditions. We do not simply tell you what you want to hear. If a project has weaknesses, we identify them and suggest ways to address them or advise you to reconsider. That candor can save you from expensive mistakes.',
      'Feasibility studies are essential for new products, business expansions, real estate and infrastructure projects, technology initiatives, and market entry plans. They are also widely used to support funding applications, because lenders and investors want to see a credible, well-documented case. You receive a professional, decision-ready document that gives you and your stakeholders a clear recommendation backed by evidence. The result is confidence: whether the answer is to proceed, adjust, or walk away, you will know exactly why.'
    ]
  },
  'business-consulting': {
    category: 'Business Consulting',
    title: 'Business Consulting',
    subheading: 'Start, structure, and grow your business with confidence.',
    paragraphs: [
      'Business Consulting brings together the services that help you start, shape, and grow a business: company formation in the United States and the United Kingdom, market research, feasibility studies, and forecasting. We combine practical experience with expertise, so every decision you make rests on facts rather than guesswork.'
    ],
    serviceLinks: [
      { label: 'Market Research', href: '/subservices/market-research' },
      { label: 'Feasibility Studies', href: '/subservices/feasibility-studies' },
      { label: 'Business Formation: USA', href: '/subservices/business-formation-usa' },
      { label: 'Business Formation: UK', href: '/subservices/business-formation-uk' },
      { label: 'Forecasting', href: '/subservices/prediction-engines' }
    ],
    closingHeading: 'Ready to Start?',
    closingText:
      'Whether you are forming a company, entering a new market, or testing a new idea, tell us about your goals and we will recommend the clearest path forward.',
    callToAction: 'Talk to Us'
  },
  'business-formation-usa': {
    category: 'Business Consulting',
    title: 'Business Formation: USA',
    paragraphs: [
      "Forming a US company opens the door to the world's largest market, and you do not need to live in the United States to do it. Our US Business Formation service helps founders, freelancers, online sellers, and international entrepreneurs set up a US company correctly from the start. We help you choose between an LLC and a corporation, select the state that fits your business, and structure ownership with your tax position and long-term goals in mind.",
      'We handle the formation filing with the state, a registered agent and business address, the EIN from the IRS, and an operating agreement or corporate bylaws. We also guide you through opening a US business bank account and payment tools, state and local registrations, and any licenses your business needs. For foreign-owned companies, we explain the annual obligations that often surprise new owners, including state annual reports and IRS information returns, so you avoid costly penalties.',
      'Because formation and tax go together, we connect you with our US tax and advisory team for ongoing compliance and planning. Skilled Global is not a law firm, so where legal advice is needed, we work alongside your own attorney. You finish with a properly formed company, clear records, and a team that stays with you as the business grows.'
    ]
  },
  'business-formation-uk': {
    category: 'Business Consulting',
    title: 'Business Formation: UK',
    paragraphs: [
      'The United Kingdom offers a respected, well-regulated base for trading in Britain and Europe, and founders from anywhere in the world can set up a private limited company. Our UK Business Formation service helps entrepreneurs, consultants, online sellers, and overseas businesses register a UK company and meet the requirements from day one. We advise on the right structure, the company name, and how to organize directors and shareholders.',
      'We prepare and file the incorporation with Companies House, arrange a UK registered office address, and draft the articles of association. Directors and people with significant control must verify their identity with Companies House, and we guide you through that step so your registration is not delayed. We also help you register the company with HMRC for corporation tax, and for VAT and payroll where your business needs them, and we explain the annual accounts and confirmation statement filings that follow.',
      'For founders based outside the UK, we also explain how a UK company interacts with the tax rules in your home country. We are building our UK tax support through trusted local partners, and we coordinate formation and ongoing compliance so you deal with one team. The result is a UK company that is properly registered, compliant, and ready to trade.'
    ]
  },
  'prediction-engines': {
    category: 'Business Intelligence',
    title: 'Prediction Engines',
    paragraphs: [
      'Your historical data holds clues about what will happen next. Prediction Engines turn those clues into reliable forecasts that help you plan with precision. We build custom machine learning models trained on your own data to predict sales, customer demand, churn, inventory needs, pricing responses, and campaign performance.',
      'The process begins with understanding the decision you want to improve. We gather and clean your data, test modeling approaches, and select the option that performs best for your situation. Each model is validated against real historical results so you know how accurate it is before relying on it.',
      'Businesses use prediction engines to reduce waste, avoid stockouts, target marketing spend, anticipate cash flow, and spot problems before they escalate. Where useful, we deliver results through a dashboard or integrate predictions directly into your existing systems.'
    ]
  },
  websites: {
    category: 'Digital Growth',
    title: 'Websites',
    paragraphs: [
      'Your website is often the first impression a potential client has of your business, and it needs to earn trust within seconds. Skilled Global designs and builds modern, fast, professional websites around your brand and audience, with clear messaging, intuitive navigation, and layouts that guide visitors toward action.',
      'We design mobile-first and focus on loading speed, accessibility, and security from the start. Each website is structured with search engines in mind. We can integrate contact forms, booking tools, payment systems, chatbots, and analytics so your site works as an active part of your business.',
      'Whether you need a corporate website, a service-based lead generation site, or an online store, we handle design, development, content, and launch. We also provide ongoing support and updates so your site stays current and secure.'
    ]
  },
  seo: {
    category: 'Digital Growth',
    title: 'SEO',
    paragraphs: [
      'If your potential customers cannot find you on Google, your competitors will win their business. Search Engine Optimization is the reliable way to attract people already looking for what you offer, and our SEO service is built to deliver steady, long-term growth.',
      'We begin with a thorough audit of your website, content, and competitors to identify what is holding you back and where the opportunities lie. We work on keyword research, technical improvements, mobile and speed performance, on-page optimization, high-quality content, local search visibility, and reputable links.',
      'We provide transparent monthly reporting that shows rankings, traffic, and, most importantly, leads and inquiries generated. Unlike paid advertising, SEO builds assets that continue working after the effort is made.'
    ]
  },
  advertising: {
    category: 'Digital Growth',
    title: 'Advertising',
    paragraphs: [
      'Great advertising puts the right message in front of the right person at the right moment. Our Advertising service creates and manages targeted campaigns across Google, Meta, LinkedIn, YouTube, and other platforms, designed to bring measurable results rather than empty clicks.',
      'We manage strategy, ad copy, visuals and video, audience setup, budget allocation, and conversion tracking. Using AI-assisted tools, we test multiple ad versions quickly, identify what performs best, and shift budget toward what works.',
      'You receive clear reporting that connects advertising spend to actual outcomes such as inquiries, bookings, and revenue. We also offer retargeting strategies that bring back visitors who did not convert the first time.'
    ]
  },
  training: {
    category: 'AI Video Production',
    title: 'Training',
    paragraphs: [
      'People learn better by seeing and hearing than by reading long manuals. Our AI-powered training videos help your team absorb information faster, remember it longer, and apply it correctly.',
      'We turn your policies, procedures, and expertise into clear video lessons covering employee onboarding, compliance, safety, software tutorials, customer service skills, and technical subjects. Modern AI production tools let us create professional results in a fraction of the time and cost of traditional filming.',
      'Training content is easy to update. When a policy changes, we revise the video instead of reshooting everything. We can structure content into short modules with quizzes so you can track understanding and completion.'
    ]
  },
  explainers: {
    category: 'AI Video Production',
    title: 'Explainers',
    paragraphs: [
      'If you cannot explain what you do quickly, potential customers will move on. An explainer video presents your product, service, or idea in a clear, memorable, and engaging way, usually in one to two minutes.',
      'We handle the process from start to finish: audience and message planning, scriptwriting, visual design, voiceover and music, and final delivery. Styles range from animated graphics to cinematic storytelling and are selected to match your brand and industry.',
      'Explainer videos work across marketing channels, from homepages and sales presentations to social media, email campaigns, and investor pitches. We also provide versions formatted for different platforms.'
    ]
  },
  'social-media-videos': {
    category: 'AI Video Production',
    title: 'Social Media Videos',
    paragraphs: [
      'Short-form video dominates social media, and consistently publishing it is one of the fastest ways to grow your audience and authority. Our Social Media Video service creates a steady stream of professional, attention-grabbing content for LinkedIn, YouTube, Instagram, TikTok, and Facebook.',
      'We plan content around your goals and audience, then handle scripting, visuals, voiceover, editing, captions, and formatting for each platform. Our team understands how to craft hooks, hold attention, and structure videos that people watch to the end.',
      'Whether you need educational content, promotional clips, or a monthly content calendar, we build it to match your brand voice. Consistent video presence increases visibility, builds trust, and keeps your business top of mind.'
    ]
  },
  'us-tax': {
    category: 'Tax & Advisory',
    title: 'US Tax',
    paragraphs: [
      'US tax rules are complex, and mistakes can be costly. Our US Tax service provides accurate, dependable support for individuals, businesses, and international owners who have American tax obligations.',
      'We prepare and file federal and state returns and help clients plan ahead. We support LLC and corporation owners, freelancers, consultants, and non-resident owners of US companies, including foreign-owned entity reporting and cross-border tax considerations.',
      'Beyond preparation, we provide year-round advice on entity structure, deductions, estimated payments, bookkeeping, notices, and compliance so you can operate with confidence.'
    ]
  },
  'pakistan-tax': {
    category: 'Tax & Advisory',
    title: 'Pakistan Tax',
    paragraphs: [
      'Navigating Pakistan\'s tax system requires up-to-date knowledge and careful attention to detail. Our Pakistan Tax service helps individuals, companies, and overseas Pakistanis meet their obligations correctly.',
      'We handle FBR registration, income tax return preparation and filing, sales tax matters, withholding compliance, and correspondence with tax authorities. For those with international income or assets, we explain how foreign earnings, remittances, and property are treated and reported.',
      'We also track changing rules and filing deadlines and help clients respond to notices or assessment queries. Our approach makes compliance simpler and reduces risk.'
    ]
  },
  'business-advisory': {
    category: 'Tax & Advisory',
    title: 'Business Advisory',
    paragraphs: [
      'Running a business means making difficult decisions about structure, finance, growth, and risk. Our Business Advisory service provides experienced, practical guidance to help owners and leadership teams move forward.',
      'Support can cover choosing the right entity structure, planning cross-border expansion, improving financial processes, setting up compliance systems, evaluating investments, and creating realistic growth strategies.',
      'Because Skilled Global also offers AI, digital growth, and video services, we can connect strategy to execution. Our approach is honest, collaborative, and focused on results you can measure.'
    ]
  },
  'new-pharmacy-development': {
    category: 'Healthcare',
    title: 'New Pharmacy Development',
    paragraphs: [
      'Opening a pharmacy is one of the most rewarding healthcare businesses, and one of the most demanding to launch. The path involves licensing, location, equipment, inventory, software, staffing, and insurance relationships, and a mistake in any of them can delay your opening by months. Our New Pharmacy Development service guides you through the entire journey, from the first idea to the first prescription filled.',
      'We start with a realistic plan: your market, your patient base, your competition, and your startup budget and cash flow. From there we support the practical steps, including state pharmacy licensing and related registrations, DEA registration where it applies, NPI registration, insurance and PBM network enrollment, wholesaler accounts, pharmacy management software selection, workflow and layout planning, and policies and procedures that are ready on opening day.',
      'We also manage the part that surprises many new owners: getting into the PBM and insurance networks your patients use, including CVS Caremark, Express Scripts, OptumRx, and others. Understanding those contracts before you open protects your margins from the start.',
      'Whether you are a pharmacist opening your first independent pharmacy, an investor entering healthcare, or an owner expanding to a new location, you get a clear roadmap, a single point of contact, and experienced guidance at every stage. The result is a pharmacy that opens on time, operates compliantly, and is built to be profitable.'
    ]
  },
  'ai-workflow-solutions': {
    category: 'Healthcare',
    title: 'AI Workflow Solutions',
    paragraphs: [
      'Pharmacies and healthcare practices lose hours every day to repetitive work: entering prescriptions, chasing prior authorizations, answering the same phone calls, reconciling claims, and tracking refills. Every hour spent on paperwork is an hour taken away from patients. Our AI Workflow Solutions for healthcare remove that burden by automating routine tasks while keeping your trained people in control of every clinical decision.',
      'We begin by mapping how work actually moves through your pharmacy or practice, from intake to dispensing to follow-up. Then we identify where automation delivers the biggest gains and build it. Typical solutions include prescription intake and data capture, refill and adherence reminders, prior authorization tracking, claim rejection triage, inventory forecasting, patient communication assistants, and staff task dashboards.',
      'Patient privacy comes first. We design every workflow with HIPAA requirements in mind, using role-based access, secure environments, and human review for anything sensitive. We also train your staff so the tools are used confidently and consistently.',
      'The outcome is faster turnaround, fewer errors, lower labor costs, and a team that can focus on counseling patients and growing the business. Whether you run one pharmacy or many locations, we build solutions that fit your systems and scale with you.'
    ]
  },
  'compliance-pbm-solutions': {
    category: 'Healthcare',
    title: 'Compliance & PBM Solutions',
    paragraphs: [
      'Every pharmacy depends on insurance coverage, and access to that coverage depends on relationships with pharmacy benefit managers, known as PBMs. Major PBMs such as CVS Caremark, Express Scripts, and OptumRx manage prescription benefits for millions of patients on behalf of insurers like UnitedHealthcare and Cigna. Without a place in their networks, a pharmacy cannot serve a large share of the patients in its community. Our Compliance and PBM Solutions help you get into the networks and stay there profitably.',
      'When a new pharmacy opens, we handle the enrollment and credentialing process with each PBM and insurance network: preparing applications, gathering the required documents, tracking submissions, and following up until you are active. We also review contract terms and reimbursement rates so you know what you are agreeing to before you sign. Every PBM makes its own decisions on network participation, and our role is to present your pharmacy in the strongest and most complete way.',
      'If you already operate a pharmacy and are facing a problem, we can help resolve it. That includes network access and credentialing delays, reimbursement and payment disputes, audits and recoupment notices, and contract questions. We prepare organized documentation, communicate with the PBM, and work toward a fair outcome.',
      'Beyond solving problems, we build the foundation that prevents them: written policies and procedures, staff training, record keeping, and regular internal reviews aligned with the state and federal requirements that apply to your pharmacy. You gain faster access to the networks your patients use, fewer unpleasant surprises, and an experienced partner who understands both the clinical and the business side of pharmacy.'
    ]
  }
};

export default function Subservices() {
  const { slug } = useParams();
  const service = subservices[slug];

  if (!service) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-slate-50 via-indigo-50 to-indigo-100 px-4 py-20 text-slate-900">
        <div className="mx-auto max-w-3xl rounded-2xl border border-blue-300/25 bg-gradient-to-br from-indigo-900 to-indigo-800 p-8 text-center text-white shadow-lg">
          <h1 className="text-3xl font-extrabold">Service not found</h1>
          <Link to="/services" className="mt-6 inline-flex items-center gap-2 font-semibold text-indigo-100 hover:text-white">
            <ArrowLeft className="h-4 w-4" />
            Back to Services
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 via-indigo-50 to-indigo-100 text-slate-900">
      <section className="bg-slate-950 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link to="/services" className="inline-flex items-center gap-2 text-sm font-semibold text-blue-200 hover:text-white">
            <ArrowLeft className="h-4 w-4" />
            All Services
          </Link>
          <p className="mt-8 text-sm font-bold uppercase tracking-widest text-blue-300">
            {service.category}
          </p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
            {service.title}
          </h1>
          {service.subheading && (
            <p className="mt-4 max-w-3xl text-xl leading-relaxed text-slate-300">
              {service.subheading}
            </p>
          )}
        </div>
      </section>

      <article className="py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-5 text-lg leading-relaxed text-slate-600">
            {service.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          {service.serviceLinks && (
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {service.serviceLinks.map((item) => (
                <Link
                  key={item.label}
                  to={item.href}
                  className="rounded-2xl border border-indigo-800 bg-indigo-900 p-5 font-semibold text-white shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg"
                >
                  {item.label}
                  <ArrowRight className="ml-2 inline h-4 w-4" aria-hidden="true" />
                </Link>
              ))}
            </div>
          )}
          {service.closingText && (
            <section className="mt-10 rounded-2xl border border-indigo-800 bg-indigo-900 p-6 text-white shadow-sm sm:p-8">
              <h2 className="text-2xl font-extrabold sm:text-3xl">
                {service.closingHeading}
              </h2>
              <p className="mt-4 max-w-3xl text-lg leading-relaxed text-indigo-100">
                {service.closingText}
              </p>
            </section>
          )}
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-400 px-6 py-3.5 font-semibold text-slate-950 transition-colors hover:bg-blue-300"
            >
              {service.callToAction || 'Discuss Your Project'}
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center justify-center rounded-xl bg-blue-400 px-6 py-3.5 font-semibold text-slate-950 transition-colors hover:bg-blue-300"
            >
              View All Services
            </Link>
          </div>
        </div>
      </article>
    </main>
  );
}
