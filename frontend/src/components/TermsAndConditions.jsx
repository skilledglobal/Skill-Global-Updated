import LegalPage from './LegalPage.jsx';

const sections = [
  {
    title: '1. About Us',
    paragraphs: [
      'The website is operated by Skilled Global LLC, 345 Webster Avenue #1N, Brooklyn, New York 11230, U.S.A. You can contact us at info@skilledglobalusa.com.'
    ]
  },
  {
    title: '2. Our Services',
    paragraphs: [
      'The website describes our services and invites inquiries. Descriptions on the website are not offers. Services are provided only under a separate written agreement or accepted proposal that sets out the scope, fees, timelines, and other terms. If those terms conflict with these Terms, the written agreement for the service applies.'
    ]
  },
  {
    title: '3. Use of the Website',
    paragraphs: ['You agree to use the website lawfully and not to:'],
    bullets: [
      'Break any law or infringe anyone’s rights.',
      'Submit false, misleading, or fraudulent information.',
      'Attempt to gain unauthorized access to the website, our systems, or other users’ information.',
      'Introduce viruses or other harmful code, or interfere with the website’s operation.',
      'Copy, scrape, or collect data from the website by automated means without our permission.',
      'Pretend to be another person or company.'
    ]
  },
  {
    title: '4. Information You Submit',
    paragraphs: [
      'You are responsible for ensuring that the information you submit through any form is accurate and complete, and that you have the right to share it. We handle personal information as described in our Privacy Policy.'
    ]
  },
  {
    title: '5. Skilled Talent Group',
    bullets: [
      'Applying does not guarantee acceptance into the network or any project or offer of work.',
      'Membership does not create an employment, partnership, or agency relationship. Unless a written agreement says otherwise, members work as independent professionals.',
      'By applying, you confirm that your information is accurate, and, where you have given consent, you allow us to share your professional profile with prospective clients and partners.',
      'Members must respect client confidentiality and may be asked to sign a confidentiality agreement before taking part in projects.',
      'We may decline, suspend, or remove any applicant or member at our discretion, including for inaccurate information or conduct that harms clients or us.'
    ]
  },
  {
    title: '6. Partnership Inquiries',
    paragraphs: [
      'Submitting a partnership inquiry does not create a partnership, alliance, or any binding obligation on either side. A partnership exists only under a written agreement signed by both parties. We will not publish a company’s name, logo, or profile without its written approval.'
    ]
  },
  {
    title: '7. Fees and Payment for Services',
    paragraphs: [
      'Fees, payment terms, and responsibilities for each service are set out in the applicable written agreement or accepted proposal. Clients agree to provide accurate information, access, and timely responses needed for us to perform the services. Ownership of deliverables, confidentiality, and other project terms are governed by that agreement.'
    ]
  },
  {
    title: '8. Intellectual Property',
    paragraphs: [
      'The website and its content, including text, graphics, logos, videos, and design, belong to Skilled Global LLC or its licensors and are protected by intellectual property laws. You may view and share the content for personal or internal business purposes, but you may not copy, modify, distribute, or use it commercially without our written permission. Any materials you send us, such as a CV or portfolio, remain yours, and you give us permission to use them to review your application and operate the services described in the Privacy Policy.'
    ]
  },
  {
    title: '9. Third-Party Websites and Tools',
    paragraphs: [
      'The website may link to or use third-party websites and tools. We do not control them and are not responsible for their content, availability, or practices.'
    ]
  },
  {
    title: '10. Disclaimer of Warranties',
    paragraphs: [
      'The website is provided “as is” and “as available.” To the fullest extent permitted by law, we disclaim all warranties, express or implied, including warranties of merchantability, fitness for a particular purpose, and non-infringement. We do not guarantee that the website will be uninterrupted, secure, or error-free. Please also read our Disclaimer.'
    ]
  },
  {
    title: '11. Limitation of Liability',
    paragraphs: [
      'To the fullest extent permitted by law, Skilled Global and its owners, officers, employees, and partners are not liable for any indirect, incidental, special, consequential, or punitive damages, or for loss of profits, revenue, data, or business, arising from your use of the website. For services provided under a written agreement, our liability is limited as stated in that agreement. If none is stated, our total liability for any claim is limited to the fees you paid us for the service giving rise to the claim in the twelve months before the claim arose. Nothing in these Terms limits liability that cannot be limited by law.'
    ]
  },
  {
    title: '12. Indemnification',
    paragraphs: [
      'You agree to indemnify and hold harmless Skilled Global from claims, losses, and expenses, including reasonable legal fees, arising from your misuse of the website, your breach of these Terms, or your violation of any law or any third party’s rights.'
    ]
  },
  {
    title: '13. Suspension and Termination',
    paragraphs: [
      'We may suspend or restrict your access to the website at any time if we believe you have breached these Terms or misused the website.'
    ]
  },
  {
    title: '14. Governing Law and Disputes',
    paragraphs: [
      'These Terms are governed by the laws of the State of New York, United States, without regard to conflict of law rules. We encourage you to contact us first so we can try to resolve any dispute informally. If it cannot be resolved, the dispute will be brought in the state or federal courts located in the State of New York, and you agree to their jurisdiction.'
    ]
  },
  {
    title: '15. Changes to These Terms',
    paragraphs: [
      'We may update these Terms from time to time. The updated version will be posted on this page with a new effective date, and your continued use of the website means you accept the changes.'
    ]
  },
  {
    title: '16. General',
    paragraphs: [
      'If any part of these Terms is found unenforceable, the rest remains in effect. Our failure to enforce a provision is not a waiver of it. These Terms, together with our Privacy Policy and Disclaimer, are the entire agreement between us about your use of the website.'
    ]
  },
  {
    title: '17. Contact',
    paragraphs: [
      'Skilled Global LLC, 345 Webster Avenue #1N, Brooklyn, New York 11230, U.S.A. Email: info@skilledglobalusa.com. Phone: +1 224 386 8092'
    ]
  }
];

export default function TermsAndConditions() {
  return (
    <LegalPage
      title="Terms and Conditions"
      effectiveDate="November 27, 2026"
      intro='These Terms and Conditions ("Terms") govern your use of the Skilled Global website. By using the website, you agree to these Terms. If you do not agree, please do not use it.'
      sections={sections}
    />
  );
}
