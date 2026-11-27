import { Link } from 'react-router-dom';
import { ArrowRight, Truck, MapPin, Clock, CreditCard, Phone, Mail, CheckCircle, Utensils, ShoppingCart, Search, User, MapPin as MapPinIcon, HelpCircle } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import Button from '../components/Button';
import './Delivery.css';

const steps = [
  {
    number: 1,
    icon: Search,
    title: 'Browse the Menu',
    description: 'Visit our Menu page to explore all categories — Starters, Soups, Indian Main Course, Rice & Biryani, Breads, Pizza & Pasta, Desserts, and Beverages. Use filters to find vegetarian, vegan, or gluten-free options.'
  },
  {
    number: 2,
    icon: ShoppingCart,
    title: 'Add Items to Cart',
    description: 'Click "Add to Cart" on any dish. Choose portion size or variants if available. Your selections appear in the cart sidebar (top-right cart icon). Adjust quantities or remove items as needed.'
  },
  {
    number: 3,
    icon: Utensils,
    title: 'Review Your Order',
    description: 'Open the cart to review items, quantities, and totals. Add special instructions for allergies or preferences. Ensure your order meets any minimum for delivery.'
  },
  {
    number: 4,
    icon: User,
    title: 'Enter Details',
    description: 'Proceed to checkout. Enter your delivery address, contact number, and any delivery instructions. Select a payment method — online (cards, UPI, wallets) or cash on delivery.'
  },
  {
    number: 5,
    icon: CreditCard,
    title: 'Place Order',
    description: 'Confirm your order. You\'ll receive an order reference number. For online payments, you\'ll be redirected to a secure payment gateway (demo mode — no real payment processed).'
  },
  {
    number: 6,
    icon: Truck,
    title: 'Delivery',
    description: 'Our kitchen prepares your order fresh. Estimated delivery time is shown at checkout. You\'ll receive a confirmation call/SMS. Contact us at +91 22 1234 5678 for any queries.'
  }
];

const deliveryInfo = [
  {
    icon: MapPinIcon,
    title: 'Delivery Availability',
    content: 'Delivery is available within a configured radius from our restaurant at 96, SH 33, Near Sivagangai Bus Stand, Aranmanai Vaasal, Sivaganga, Tamil Nadu 630561. Enter your address at checkout to verify if we deliver to your location. For areas outside our standard radius, please call us to discuss options.'
  },
  {
    icon: Clock,
    title: 'Estimated Delivery Time',
    content: 'Typical delivery times range from 30–60 minutes depending on distance, traffic, weather, and current order volume. The estimated time for your address is shown at checkout before you confirm. During peak hours (weekends, festivals), deliveries may take longer. We appreciate your patience.'
  },
  {
    icon: CreditCard,
    title: 'Delivery Charges',
    content: 'A delivery fee applies based on distance and order value. Free delivery is offered on orders above a minimum threshold (typically ₹1,000). The exact charge for your address is calculated and displayed at checkout before payment. No hidden fees.'
  },
  {
    icon: CheckCircle,
    title: 'Order Changes & Cancellations',
    content: 'To modify or cancel an order, call us immediately at +91 22 1234 5678. Changes are only possible if the order hasn\'t entered preparation (usually within 10 minutes). Online modification after checkout is not currently supported. Refunds for cancelled orders are processed to the original payment method within 5–7 business days.'
  },
  {
    icon: HelpCircle,
    title: 'Missing or Incorrect Items',
    content: 'If your delivery has missing, incorrect, or quality issues, please contact us within 2 hours of delivery at +91 22 1234 5678 or hello@amuthans-hall-of-flavour.example.com. Provide your order reference number and details. We will assess and arrange a replacement, partial refund, or full refund as appropriate.'
  },
  {
    icon: Phone,
    title: 'Contact & Support',
    content: 'For any delivery-related queries, reach us at:\n\n📞 Phone: +91 22 1234 5678\n✉️ Email: hello@amuthans-hall-of-flavour.example.com\n📍 Address: 96, SH 33, Near Sivagangai Bus Stand, Aranmanai Vaasal, Sivaganga, Tamil Nadu 630561\n\nOperating hours: Mon–Sun, 11:00 AM – 11:00 PM'
  }
];

export default function Delivery() {
  return (
    <div className="delivery-page">
      <section className="page-header" aria-labelledby="delivery-title">
        <div className="container">
          <SectionTitle
            title="Delivery Information"
            subtitle="Everything you need to know about ordering and delivery"
            alignment="center"
          />
        </div>
      </section>

      <section className="delivery-overview section" aria-labelledby="overview-title">
        <div className="container">
          <div className="overview-grid">
            <div className="overview-content fade-in">
              <h2 id="overview-title">Order from the Comfort of Your Home</h2>
              <p className="lead">
                Enjoy AMUTHAN'S HALL OF FLAVOUR's signature dishes delivered fresh to your doorstep. 
                Our delivery service brings the same premium quality and attention to detail that defines our dine-in experience.
              </p>
              <p>
                This page covers how to place an order, delivery areas, charges, timing, and what to do if something isn't right. 
                For the most current delivery radius, fees, and minimum order values, please proceed to checkout with your address or call us directly.
              </p>
              <div className="overview-highlights">
                <div className="highlight">
                  <CheckCircle size={20} aria-hidden="true" />
                  <span>Freshly prepared to order</span>
                </div>
                <div className="highlight">
                  <CheckCircle size={20} aria-hidden="true" />
                  <span>Secure online & cash on delivery</span>
                </div>
                <div className="highlight">
                  <CheckCircle size={20} aria-hidden="true" />
                  <span>Real-time order confirmation</span>
                </div>
                <div className="highlight">
                  <CheckCircle size={20} aria-hidden="true" />
                  <span>Dedicated support line</span>
                </div>
              </div>
            </div>
            <div className="overview-image fade-in stagger-1">
              <img 
                src="https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&h=500&fit=crop" 
                alt="Food delivery packaging with AMUTHAN'S HALL OF FLAVOUR branding"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="ordering-guide section section-alt" aria-labelledby="guide-title">
        <div className="container">
          <SectionTitle
            title="How to Place an Order"
            subtitle="Step-by-step guide to ordering online"
            id="guide-title"
          />
          <ol className="steps-list" role="list">
            {steps.map((step, index) => (
              <li key={step.number} className="step-item fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="step-number" aria-hidden="true">{step.number}</div>
                <div className="step-content">
                  <div className="step-header">
                    <div className="step-icon" aria-hidden="true">
                      <step.icon size={24} />
                    </div>
                    <h3>{step.title}</h3>
                  </div>
                  <p>{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="guide-cta">
            <Link to="/menu" className="btn btn-primary btn-lg">
              Start Your Order
              <ArrowRight size={20} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="delivery-details section" aria-labelledby="details-title">
        <div className="container">
          <SectionTitle
            title="Delivery Details"
            subtitle="Important information about our delivery service"
            id="details-title"
          />
          <div className="details-grid">
            {deliveryInfo.map((item, index) => (
              <article key={item.title} className="detail-card fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="detail-icon" aria-hidden="true">
                  <item.icon size={28} />
                </div>
                <h3>{item.title}</h3>
                <div className="detail-content">
                  {item.content.split('\n').map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="important-notes section section-alt" aria-labelledby="notes-title">
        <div className="container">
          <SectionTitle
            title="Important Notes"
            subtitle="Please read before placing your order"
            id="notes-title"
          />
          <div className="notes-grid">
            <article className="note-card fade-in">
              <div className="note-icon" aria-hidden="true">
                <Info size={24} />
              </div>
              <h3>Demo Website Notice</h3>
              <p>
                <strong>This is a demonstration website for portfolio purposes.</strong> No actual restaurant services, payments, or deliveries are processed. 
                The ordering flow, cart, and checkout are simulated. No real backend or payment gateway is configured.
              </p>
            </article>
            <article className="note-card fade-in">
              <div className="note-icon" aria-hidden="true">
                <MapPinIcon size={24} />
              </div>
              <h3>Delivery Area Confirmation</h3>
              <p>
                Delivery availability, exact radius, fees, minimum order values, and time estimates must be confirmed at checkout by entering your address, 
                or by calling the restaurant directly at <a href="tel:+912212345678">+91 22 1234 5678</a>.
              </p>
            </article>
            <article className="note-card fade-in">
              <div className="note-icon" aria-hidden="true">
                <Clock size={24} />
              </div>
              <h3>No Live Tracking</h3>
              <p>
                Real-time order tracking is not available on this demo website. For order status updates after placing an order, 
                please call the restaurant directly.
              </p>
            </article>
            <article className="note-card fade-in">
              <div className="note-icon" aria-hidden="true">
                <CreditCard size={24} />
              </div>
              <h3>Payment Processing</h3>
              <p>
                Online payments are simulated. In a production environment, payments would be processed via PCI-DSS compliant 
                third-party providers. We do not store full card details.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="delivery-cta section" aria-labelledby="cta-title">
        <div className="container">
          <div className="cta-card fade-in">
            <div className="cta-content">
              <h2 id="cta-title">Ready to Order?</h2>
              <p>Browse our menu and place your first delivery order today.</p>
            </div>
            <div className="cta-actions">
              <Link to="/menu" className="btn btn-primary btn-lg">
                View Menu & Order
                <ArrowRight size={20} aria-hidden="true" />
              </Link>
              <a href="tel:+912212345678" className="btn btn-outline-white btn-lg">
                <Phone size={20} aria-hidden="true" />
                Call to Order
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Info({ size, ...props }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width={size} height={size} {...props} aria-hidden="true">
      <circle cx="12" cy="12" r="10"/>
      <path d="M12 16v-4"/>
      <path d="M12 8h.01"/>
    </svg>
  );
}