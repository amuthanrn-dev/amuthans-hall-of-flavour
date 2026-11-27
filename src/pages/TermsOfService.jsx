import { Link } from 'react-router-dom';
import { Shield, FileText, CreditCard, Calendar, Utensils, Users, Clock, Mail } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import './TermsOfService.css';

const sections = [
  {
    id: 'acceptance',
    icon: FileText,
    title: '1. Acceptance of Terms',
    content: `
      <p>By accessing and using the AMUTHAN'S HALL OF FLAVOUR website ("Website") and services ("Services"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, please do not use our Website or Services.</p>
      <p>We reserve the right to modify these Terms at any time. Changes will be effective upon posting to this page with an updated "Last Updated" date. Your continued use constitutes acceptance of the revised Terms.</p>
    `,
  },
  {
    id: 'services',
    icon: Utensils,
    title: '2. Services Provided',
    content: `
      <p>AMUTHAN'S HALL OF FLAVOUR provides the following services through this Website:</p>
      <ul>
        <li><strong>Restaurant Information:</strong> Menu display, hours, location, contact details</li>
        <li><strong>Table Reservations:</strong> Online booking system for dine-in reservations</li>
        <li><strong>Online Ordering:</strong> Takeaway and delivery order placement (where available)</li>
        <li><strong>Contact & Inquiry Forms:</strong> Communication channels for questions and feedback</li>
        <li><strong>Newsletter Subscription:</strong> Optional email updates (with consent)</li>
      </ul>
      <p>Service availability may vary by location, time, and capacity. We reserve the right to modify or discontinue services without prior notice.</p>
    `,
  },
  {
    id: 'menu-pricing',
    icon: FileText,
    title: '3. Menu, Pricing & Availability',
    content: `
      <p>All menu items, descriptions, and prices displayed on the Website are for informational purposes and are subject to change without notice.</p>
      <ul>
        <li><strong>Prices:</strong> Listed in Indian Rupees (₹), inclusive of applicable taxes unless stated otherwise</li>
        <li><strong>Availability:</strong> Menu items may be unavailable due to seasonal supply, demand, or kitchen capacity</li>
        <li><strong>Images:</strong> Food photography is for representation only; actual presentation may vary</li>
        <li><strong>Allergens:</strong> While we take precautions, our kitchen handles common allergens. Cross-contamination is possible.</li>
        <li><strong>Special Offers:</strong> Promotions, discounts, and combo deals have specific terms and expiration dates</li>
      </ul>
      <p>We make reasonable efforts to keep information accurate but do not guarantee error-free content.</p>
    `,
  },
  {
    id: 'reservations',
    icon: Calendar,
    title: '4. Reservation Terms',
    content: `
      <h4>Booking Process</h4>
      <ul>
        <li>Reservations can be made up to 3 months in advance</li>
        <li>Online bookings receive email/SMS confirmation</li>
        <li>Walk-ins are welcome subject to availability</li>
      </ul>

      <h4>Cancellation & Modification</h4>
      <ul>
        <li>Please cancel or modify at least <strong>4 hours</strong> before your reservation time</li>
        <li>Late cancellations (within 4 hours) and no-shows may affect future booking privileges</li>
        <li>For groups of 8+, 24-hour notice is required for changes</li>
      </ul>

      <h4>Seating & Timing</h4>
      <ul>
        <li>Tables are held for 15 minutes past the reserved time</li>
        <li>Dining duration may be limited during peak hours (typically 2 hours)</li>
        <li>Specific table requests are noted but not guaranteed</li>
        <li>Large parties may require a set menu or deposit</li>
      </ul>
    `,
  },
  {
    id: 'orders',
    icon: CreditCard,
    title: '5. Online Orders & Delivery',
    content: `
      <h4>Order Placement</h4>
      <ul>
        <li>Orders are confirmed upon payment authorization</li>
        <li>Minimum order values may apply for delivery</li>
        <li>Cut-off times exist for same-day orders</li>
      </ul>

      <h4>Delivery</h4>
      <ul>
        <li>Delivery radius and fees are configured per location (see Delivery Information page)</li>
        <li>Estimated times are approximate; delays may occur due to traffic, weather, or volume</li>
        <li>Orders above ₹1,000 qualify for free delivery (configurable threshold)</li>
        <li>Contactless delivery available on request</li>
      </ul>

      <h4>Cancellation & Refunds</h4>
      <ul>
        <li>Orders can be cancelled within 10 minutes of placement if not yet prepared</li>
        <li>Refunds for quality issues require contact within 2 hours of delivery</li>
        <li>Refunds are issued to the original payment method within 5-7 business days</li>
        <li>This is a demo website — no actual payments are processed</li>
      </ul>
    `,
  },
  {
    id: 'payments',
    icon: CreditCard,
    title: '6. Payments',
    content: `
      <ul>
        <li><strong>Accepted Methods:</strong> Cash, Credit/Debit Cards (Visa, Mastercard, RuPay, Amex), UPI, Digital Wallets (Paytm, Google Pay, PhonePe)</li>
        <li><strong>Security:</strong> Payments processed via PCI-DSS compliant third-party providers; we do not store full card details</li>
        <li><strong>Service Charge:</strong> 10% applies to dine-in bills (distributed to service team)</li>
        <li><strong>Authorization:</strong> By submitting payment, you authorize the charge and confirm sufficient funds</li>
        <li><strong>Demo Mode:</strong> This website operates in demo mode — no actual transactions occur</li>
      </ul>
    `,
  },
  {
    id: 'user-conduct',
    icon: Users,
    title: '7. User Conduct',
    content: `
      <p>You agree not to:</p>
      <ul>
        <li>Use the Website for unlawful purposes or in violation of these Terms</li>
        <li>Attempt to gain unauthorized access to systems or data</li>
        <li>Transmit viruses, malware, or harmful code</li>
        <li>Scrape, crawl, or extract data without permission</li>
        <li>Impersonate others or provide false information</li>
        <li>Interfere with other users' enjoyment of the Services</li>
        <li>Make fraudulent reservations or orders</li>
      </ul>
      <p>We reserve the right to refuse service, cancel reservations, or block access for violations.</p>
    `,
  },
  {
    id: 'intellectual-property',
    icon: Shield,
    title: '8. Intellectual Property',
    content: `
      <p>All content on this Website — including text, images, logos, graphics, menus, designs, and software — is the property of AMUTHAN'S HALL OF FLAVOUR or its licensors and is protected by copyright, trademark, and other intellectual property laws.</p>
      <ul>
        <li>You may view and download content for personal, non-commercial use only</li>
        <li>No reproduction, distribution, modification, or public display without written permission</li>
        <li>"AMUTHAN'S HALL OF FLAVOUR" name, logo, and branding are trademarks</li>
        <li>Third-party trademarks belong to their respective owners</li>
      </ul>
    `,
  },
  {
    id: 'disclaimers',
    icon: Shield,
    title: '9. Disclaimers & Limitation of Liability',
    content: `
      <h4>Service Availability</h4>
      <p>We strive for uninterrupted access but do not guarantee the Website will be error-free, secure, or available at all times. Services may be suspended for maintenance, updates, or emergencies.</p>

      <h4>Information Accuracy</h4>
      <p>While we endeavor to provide accurate information, we make no warranties regarding completeness, reliability, or timeliness of content, including menu items, prices, hours, or availability.</p>

      <h4>Limitation of Liability</h4>
      <p>To the maximum extent permitted by law, AMUTHAN'S HALL OF FLAVOUR shall not be liable for:</p>
      <ul>
        <li>Indirect, incidental, special, or consequential damages</li>
        <li>Loss of data, revenue, or business opportunities</li>
        <li>Service interruptions or technical failures</li>
        <li>Third-party actions or content</li>
        <li>Food allergies or adverse reactions (despite reasonable precautions)</li>
      </ul>
      <p>Our total liability shall not exceed the amount paid by you for the specific service giving rise to the claim.</p>

      <h4>Demo Website Notice</h4>
      <p><strong>This is a demonstration website for portfolio purposes.</strong> No actual restaurant services, payments, or data processing occur. All forms, bookings, and orders are simulated.</p>
    `,
  },
  {
    id: 'indemnification',
    icon: Shield,
    title: '10. Indemnification',
    content: `
      <p>You agree to indemnify, defend, and hold harmless AMUTHAN'S HALL OF FLAVOUR, its owners, officers, employees, and agents from and against any claims, damages, losses, liabilities, and expenses (including legal fees) arising from:</p>
      <ul>
        <li>Your use of the Website or Services</li>
        <li>Your violation of these Terms</li>
        <li>Your violation of any third-party rights</li>
        <li>Information you submit (reservations, orders, contact forms)</li>
      </ul>
    `,
  },
  {
    id: 'governing-law',
    icon: Shield,
    title: '11. Governing Law & Dispute Resolution',
    content: `
      <p>These Terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of courts in Sivaganga, Tamil Nadu.</p>
      <p>We encourage informal resolution first. Contact us at <a href="mailto:hello@amuthans-hall-of-flavour.example.com">hello@amuthans-hall-of-flavour.example.com</a> to discuss concerns.</p>
    `,
  },
  {
    id: 'changes',
    icon: FileText,
    title: '12. Changes to Terms',
    content: `
      <p>We may revise these Terms periodically. The "Last Updated" date reflects the current version. Material changes will be posted prominently on the Website. Continued use after changes constitutes acceptance.</p>
    `,
  },
  {
    id: 'contact',
    icon: Mail,
    title: '13. Contact Information',
    content: `
      <p>For questions about these Terms of Service:</p>
      <address className="policy-contact">
        <p><strong>AMUTHAN'S HALL OF FLAVOUR</strong></p>
        <p>96, SH 33, Near Sivagangai Bus Stand</p>
        <p>Aranmanai Vaasal, Sivaganga, Tamil Nadu 630561</p>
        <p>Phone: <a href="tel:+912212345678">+91 22 1234 5678</a></p>
        <p>Email: <a href="mailto:hello@amuthans-hall-of-flavour.example.com">hello@amuthans-hall-of-flavour.example.com</a></p>
      </address>
    `,
  },
];

export default function TermsOfService() {
  return (
    <div className="policy-page">
      <section className="page-header" aria-labelledby="terms-title">
        <div className="container">
          <SectionTitle
            title="Terms of Service"
            subtitle="Terms and conditions for using our website and services"
            alignment="center"
          />
          <p className="last-updated">Last Updated: November 2026</p>
        </div>
      </section>

      <section className="policy-section section" aria-label="Terms of service content">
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
            <p><strong>Note:</strong> This is a demonstration website for portfolio purposes. The terms above represent standard restaurant terms but no actual services, payments, or legal obligations are created. No real backend is configured.</p>
          </div>
        </div>
      </section>
    </div>
  );
}