import LegalPage from './LegalPage.jsx';

const sections = [
  {
    title: 'Who We Are',
    paragraphs: [
      'Skilled Global LLC, 345 Webster Avenue #1N, Brooklyn, New York 11230, U.S.A. Email: info@skilledglobalusa.com'
    ]
  },
  {
    title: 'Information We Collect',
    paragraphs: [
      'Information you give us: When you contact us, request a service, apply to the Skilled Talent Group, or send a partnership inquiry, we collect the details you submit. Depending on the form, this may include your name, email address, phone or WhatsApp number, company name, website, country, job title, skills, work experience, CV or resume, LinkedIn or portfolio links, availability, rate preferences, and the content of your message.',
      'Information from our communications: We keep records of emails, calls, and messages between you and us, including any conversations with our website chatbot, if one is in use.',
      'Information collected automatically: When you visit our website, we and our service providers may collect technical information such as your IP address, browser type, device, pages visited, time spent, and referring website, using cookies and similar technologies.'
    ]
  },
  {
    title: 'How We Use Your Information',
    paragraphs: ['We use your information to:'],
    bullets: [
      'Respond to your inquiries and provide the services you request.',
      'Review Skilled Talent Group applications and match professionals with opportunities.',
      'Evaluate and manage partnership inquiries and alliances.',
      'Send confirmations and service-related messages, and, where permitted, updates about our services that you can opt out of at any time.',
      'Operate, secure, and improve our website and services.',
      'Comply with legal obligations and protect our rights.'
    ]
  },
  {
    title: 'How We Share Your Information',
    paragraphs: ['We do not sell your personal information. We may share it with:'],
    bullets: [
      'Service providers that help us run our business, such as website hosting, email, form and scheduling tools, analytics, customer management, and AI tools, who may use it only to provide services to us.',
      'Alliance partners and prospective clients, but only as described below for Skilled Talent Group members or when needed to deliver a service you requested.',
      'Authorities, when required by law or to protect our rights, and our professional advisers.',
      'A successor business, if Skilled Global is involved in a merger, sale, or reorganization.'
    ]
  },
  {
    title: 'Skilled Talent Group Profiles',
    paragraphs: [
      'If you join the Skilled Talent Group and give your consent, we may share your professional profile, such as your skills, experience, and work history, with prospective clients and partners for project and hiring opportunities. We do not share your contact details without your permission.'
    ]
  },
  {
    title: 'Cookies',
    paragraphs: [
      'Cookies are small files stored on your device. We use them to make the website work, understand how visitors use it, and improve it. You can control or delete cookies through your browser settings. Blocking some cookies may affect how the website works.'
    ]
  },
  {
    title: 'AI Tools',
    paragraphs: [
      'We may use AI-powered tools, including chatbots and automated assistants, to help us respond to inquiries and operate our business. Please do not enter sensitive information, such as government ID numbers, financial account numbers, or health records, into website forms or chat.'
    ]
  },
  {
    title: 'How Long We Keep Information',
    paragraphs: [
      'We keep personal information only as long as needed for the purposes described in this policy, to meet legal, tax, or accounting requirements, and to resolve disputes. Skilled Talent Group applications are kept while you remain in our network or until you ask us to delete them.'
    ]
  },
  {
    title: 'Security',
    paragraphs: [
      'We use reasonable administrative, technical, and organizational measures to protect your information. However, no website or electronic system is completely secure, and we cannot guarantee absolute security.'
    ]
  },
  {
    title: 'International Visitors',
    paragraphs: [
      'Skilled Global is based in the United States, and your information will be processed and stored in the United States and possibly other countries where our service providers operate. If you are visiting from outside the United States, you understand that your information will be transferred to and handled in countries that may have different data protection laws from your own.'
    ]
  },
  {
    title: 'Your Choices and Rights',
    paragraphs: [
      'Depending on where you live, you may have the right to access, correct, or delete your personal information, withdraw your consent, object to or restrict certain uses, or ask for a copy of your data. You can also opt out of marketing messages at any time using the unsubscribe link or by contacting us. To make a request, email info@skilledglobalusa.com. We may need to verify your identity before responding.'
    ]
  },
  {
    title: 'Children',
    paragraphs: [
      'Our website and services are intended for businesses and professionals and are not directed to anyone under 18. We do not knowingly collect personal information from children.'
    ]
  },
  {
    title: 'Third-Party Links',
    paragraphs: [
      'Our website may link to other websites, such as LinkedIn or YouTube, or to our partners’ websites. We are not responsible for their privacy practices, and we encourage you to read their policies.'
    ]
  },
  {
    title: 'Changes to This Policy',
    paragraphs: [
      'We may update this Privacy Policy from time to time. The updated version will be posted on this page with a new effective date.'
    ]
  },
  {
    title: 'Contact Us',
    paragraphs: [
      'Skilled Global LLC, 345 Webster Avenue #1N, Brooklyn, New York 11230, U.S.A. Email: info@skilledglobalusa.com. Phone: +1 224 386 8092'
    ]
  }
];

export default function PrivacyPolicy() {
  return (
    <LegalPage
      title="Privacy Policy"
      effectiveDate="November 27, 2026"
      intro="Skilled Global LLC (&quot;Skilled Global,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) respects your privacy. This Privacy Policy explains what information we collect through our website, how we use it, who we share it with, and the choices you have."
      sections={sections}
    />
  );
}
