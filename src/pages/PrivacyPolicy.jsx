import { Link } from 'react-router-dom';
import { Shield, Mail, Phone, Cookie, Database, User, Lock, FileText } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import Button from '../components/Button';
import './PrivacyPolicy.css';

const sections = [
  {
    id: 'introduction',
    icon: FileText,
    title: '1. Introduction',
    content: `
      <p>Welcome to AMUTHAN'S HALL OF FLAVOUR. We respect your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website, make a reservation, place an order, or interact with our restaurant.</p>
      <p>By using our services, you agree to the collection and use of information in accordance with this policy. If you do not agree with our policies, please do not use our services.</p>
    `,
  },
  {
    id: 'information-collected',
    icon: Database,
    title: '2. Information We Collect',
    content: `
      <h4>Personal Information</h4>
      <p>We collect information you provide directly to us, including:</p>
      <ul>
        <li><strong>Contact Details:</strong> Name, email address, phone number, delivery address</li>
        <li><strong>Reservation Data:</strong> Date, time, party size, special requests, occasion details</li>
        <li><strong>Order Information:</strong> Menu selections, dietary preferences, payment method (processed securely by third-party providers)</li>
        <li><strong>Communications:</strong> Messages sent through contact forms, email correspondence, phone calls</li>
      </ul>

      <h4>Automatically Collected Information</h4>
      <p>When you access our website, we may automatically collect:</p>
      <ul>
        <li><strong>Usage Data:</strong> Pages visited, time spent, clicks, referral source</li>
        <li><strong>Device Information:</strong> IP address, browser type, operating system, device identifiers</li>
        <li><strong>Cookies & Similar Technologies:</strong> See our Cookie Policy section below</li>
      </ul>
    `,
  },
  {
    id: 'use-of-information',
    icon: User,
    title: '3. How We Use Your Information',
    content: `
      <p>We use the information we collect for the following purposes:</p>
      <ul>
        <li><strong>Service Delivery:</strong> Process reservations, manage orders, coordinate deliveries, communicate booking confirmations and updates</li>
        <li><strong>Customer Service:</strong> Respond to inquiries, address feedback, resolve issues, provide support</li>
        <li><strong>Personalization:</strong> Remember preferences, dietary requirements, favorite dishes for future visits</li>
        <li><strong>Communications:</strong> Send order confirmations, reservation reminders, promotional offers (with consent), important updates</li>
        <li><strong>Operations:</strong> Improve website functionality, analyze trends, manage inventory, staff scheduling</li>
        <li><strong>Legal Compliance:</strong> Meet regulatory requirements, tax obligations, food safety regulations</li>
        <li><strong>Safety & Security:</strong> Prevent fraud, ensure premises security, protect rights and property</li>
      </ul>
    `,
  },
  {
    id: 'sharing-information',
    icon: Shield,
    title: '4. Information Sharing & Disclosure',
    content: `
      <p>We do not sell your personal information. We may share information in the following circumstances:</p>
      <ul>
        <li><strong>Service Providers:</strong> Third-party vendors who assist with payment processing, delivery logistics, email/SMS communications, website hosting, analytics (bound by confidentiality agreements)</li>
        <li><strong>Legal Requirements:</strong> When required by law, court order, government regulation, or to protect legal rights</li>
        <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets (with notice)</li>
        <li><strong>Emergency Situations:</strong> To protect the safety of guests, staff, or the public</li>
        <li><strong>With Your Consent:</strong> For any other purpose disclosed at the time of collection</li>
      </ul>
    `,
  },
  {
    id: 'cookies',
    icon: Cookie,
    title: '5. Cookies & Tracking Technologies',
    content: `
      <p>Our website uses cookies and similar technologies to enhance your experience:</p>
      <ul>
        <li><strong>Essential Cookies:</strong> Required for website functionality (session management, cart, form data)</li>
        <li><strong>Analytics Cookies:</strong> Help us understand visitor behavior (Google Analytics, anonymized)</li>
        <li><strong>Preference Cookies:</strong> Remember language, region, display settings</li>
        <li><strong>Marketing Cookies:</strong> Used with consent for relevant advertising</li>
      </ul>
      <p>You can manage cookie preferences through your browser settings. Disabling essential cookies may affect website functionality.</p>
    `,
  },
  {
    id: 'data-security',
    icon: Lock,
    title: '6. Data Security',
    content: `
      <p>We implement appropriate technical and organizational measures to protect your information:</p>
      <ul>
        <li>SSL/TLS encryption for data transmission</li>
        <li>Secure payment processing via PCI-DSS compliant providers (we do not store full card details)</li>
        <li>Access controls and staff training on data protection</li>
        <li>Regular security assessments and monitoring</li>
        <li>Data minimization — we only collect what is necessary</li>
      </ul>
      <p>While we strive to protect your data, no internet transmission or electronic storage is 100% secure.</p>
    `,
  },
  {
    id: 'data-retention',
    icon: Database,
    title: '7. Data Retention',
    content: `
      <p>We retain your personal information only as long as necessary:</p>
      <ul>
        <li><strong>Reservation & Order Data:</strong> 2 years for operational and tax purposes</li>
        <li><strong>Contact Form Submissions:</strong> 1 year for customer service reference</li>
        <li><strong>Marketing Communications:</strong> Until you unsubscribe or 2 years of inactivity</li>
        <li><strong>Website Analytics:</strong> Anonymized data retained for up to 26 months</li>
        <li><strong>Legal Obligations:</strong> As required by applicable laws</li>
      </ul>
    `,
  },
  {
    id: 'your-rights',
    icon: User,
    title: '8. Your Privacy Rights',
    content: `
      <p>Depending on your jurisdiction, you may have the following rights:</p>
      <ul>
        <li><strong>Access:</strong> Request a copy of your personal data</li>
        <li><strong>Rectification:</strong> Correct inaccurate or incomplete information</li>
        <li><strong>Erasure:</strong> Request deletion (subject to legal obligations)</li>
        <li><strong>Restriction:</strong> Limit processing of your data</li>
        <li><strong>Portability:</strong> Receive your data in a structured format</li>
        <li><strong>Objection:</strong> Object to processing for direct marketing</li>
        <li><strong>Withdraw Consent:</strong> Where processing is based on consent</li>
      </ul>
      <p>To exercise these rights, contact us at <a href="mailto:hello@amuthans-hall-of-flavour.example.com">hello@amuthans-hall-of-flavour.example.com</a> or call +91 22 1234 5678.</p>
    `,
  },
  {
    id: 'third-party-links',
    icon: Mail,
    title: '9. Third-Party Links',
    content: `
      <p>Our website may contain links to third-party websites (social media, delivery partners, payment processors). We are not responsible for the privacy practices of external sites. Please review their policies before providing information.</p>
    `,
  },
  {
    id: 'children',
    icon: Shield,
    title: '10. Children\'s Privacy',
    content: `
      <p>Our services are not directed to children under 13. We do not knowingly collect personal information from children. If you believe we have collected data from a minor, please contact us immediately for deletion.</p>
    `,
  },
  {
    id: 'changes',
    icon: FileText,
    title: '11. Changes to This Policy',
    content: `
      <p>We may update this Privacy Policy periodically. The "Last Updated" date at the top will reflect the most recent revision. Material changes will be communicated via website notice or email. Continued use after changes constitutes acceptance.</p>
    `,
  },
  {
    id: 'contact',
    icon: Mail,
    title: '12. Contact Us',
    content: `
      <p>If you have questions about this Privacy Policy or our data practices, please contact:</p>
      <address className="policy-contact">
        <p><strong>AMUTHAN'S HALL OF FLAVOUR</strong></p>
        <p>96, SH 33, Near Sivagangai Bus Stand</p>
        <p>Aranmanai Vaasal, Sivaganga, Tamil Nadu 630561</p>
        <p>Phone: <a href="tel:+912212345678">+91 22 1234 5678</a></p>
        <p>Email: <a href="mailto:hello@amuthans-hall-of-flavour.example.com">hello@amuthans-hall-of-flavour.example.com</a></p>
        <p>Data Protection Officer: privacy@amuthans-hall-of-flavour.example.com</p>
      </address>
    `,
  },
];

export default function PrivacyPolicy() {
  return (
    <div className="policy-page">
      <section className="page-header" aria-labelledby="policy-title">
        <div className="container">
          <SectionTitle
            title="Privacy Policy"
            subtitle="How we protect and handle your personal information"
            alignment="center"
          />
          <p className="last-updated">Last Updated: November 2026</p>
        </div>
      </section>

      <section className="policy-section section" aria-label="Privacy policy content">
        <div className="container">
          <div className="policy-layout">
            <nav className="policy-toc" aria-label="Table of contents">
              <h3>Contents</h3>
              <ul>
                {sections.map((section) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`}>{section.title}</a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="policy-content">
              {sections.map((section, index) => (
                <article
                  key={section.id}
                  id={section.id}
                  className="policy-article fade-in"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <header className="policy-header">
                    <section.icon size={28} aria-hidden="true" className="policy-icon" />
                    <h2>{section.title}</h2>
                  </header>
                  <div className="policy-body" dangerouslySetInnerHTML={{ __html: section.content }} />
                </article>
              ))}
            </div>
          </div>

          <div className="policy-notice fade-in">
            <p><strong>Note:</strong> This is a demonstration website for portfolio purposes. The privacy policy above represents standard practices but no actual data processing occurs. No real backend or database is configured.</p>
          </div>
        </div>
      </section>
    </div>
  );
}