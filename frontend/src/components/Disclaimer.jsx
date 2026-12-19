import LegalPage from './LegalPage.jsx';

const sections = [
  {
    title: 'No Professional Relationship',
    paragraphs: [
      'Visiting this website, reading its content, or sending us a message does not create a client, advisory, or professional relationship. Such a relationship exists only when we agree in writing to provide specific services.'
    ]
  },
  {
    title: 'Not Legal Advice',
    paragraphs: [
      'Skilled Global is not a law firm and does not provide legal advice. Nothing on this website is legal advice. For legal matters, including licensing, regulatory, contract, and compliance questions, you should consult a licensed attorney. Where we give business or compliance direction, you remain responsible for your decisions and for instructing your own attorney and advisers.'
    ]
  },
  {
    title: 'Tax Information',
    paragraphs: [
      'Tax information on this website is general in nature and is not tailored to your circumstances. Tax laws in the United States, Pakistan, and other countries change frequently, and their application depends on individual facts. Pakistan tax services are provided through our alliance partner, Vohra Business Group, which is an independent firm. Please obtain advice specific to your situation before acting.'
    ]
  },
  {
    title: 'Healthcare and Pharmacy Services',
    paragraphs: [
      'Our healthcare services are business, operational, and compliance consulting services. They are not medical, clinical, pharmacy practice, or legal advice. Licensing, registrations, and approvals are decided by regulators and other third parties. Participation in PBM and insurance networks, contract terms, and reimbursement are decided by those organizations, and we cannot guarantee any particular outcome. Licensed professionals remain responsible for clinical and professional judgment.'
    ]
  },
  {
    title: 'AI Services and Outputs',
    paragraphs: [
      'AI tools can produce errors, omissions, or outdated information. Outputs from AI systems, including chatbots, assistants, and AI-produced videos, should be reviewed by a qualified person before being relied on, especially for legal, financial, health, or compliance matters.'
    ]
  },
  {
    title: 'Forecasts and Research',
    paragraphs: [
      'Market research, feasibility studies, and prediction models rely on data and assumptions that may prove inaccurate. They are estimates and are not guarantees of future results, and they are not investment advice.'
    ]
  },
  {
    title: 'No Guarantee of Results',
    paragraphs: [
      'Examples, case descriptions, and statements about outcomes on this website are illustrative. Results depend on many factors, and past results do not guarantee future results.'
    ]
  },
  {
    title: 'Alliance Partners and Skilled Talent Group Members',
    paragraphs: [
      'Our alliance partners and Skilled Talent Group members are independent businesses and professionals. They are not our employees or agents unless stated in a written agreement. Their appearance on our website is not a guarantee of their work, qualifications, or availability, and we are responsible for them only to the extent set out in a written agreement with you.'
    ]
  },
  {
    title: 'Third-Party Links',
    paragraphs: [
      'Our website may contain links to third-party websites. We do not control or endorse their content and are not responsible for it.'
    ]
  },
  {
    title: 'Accuracy and Liability',
    paragraphs: [
      'We try to keep the information on this website accurate and current, but we make no warranties about its completeness, accuracy, or suitability. To the fullest extent permitted by law, Skilled Global is not liable for any loss or damage arising from your use of, or reliance on, this website.'
    ]
  },
  {
    title: 'Contact',
    paragraphs: [
      'Questions about this Disclaimer can be sent to info@skilledglobalusa.com.'
    ]
  }
];

export default function Disclaimer() {
  return (
    <LegalPage
      title="Disclaimer"
      effectiveDate="November 27, 2026"
      intro="The information on the Skilled Global website is provided for general information purposes only. By using this website, you acknowledge and accept the points below."
      sections={sections}
    />
  );
}
