import { MapPin, Phone, Mail, Clock, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Footer.css';

const SocialIcons = {
  Facebook: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  ),
  Instagram: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
    </svg>
  ),
  Twitter: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>
    </svg>
  ),
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    quickLinks: [
      { label: 'Home', to: '/' },
      { label: 'Menu', to: '/menu' },
      { label: 'About Us', to: '/about' },
      { label: 'Reservation', to: '/reservation' },
      { label: 'Cart', to: '/cart' },
      { label: 'Contact', to: '/contact' },
    ],
    support: [
      { label: 'FAQs', to: '/faq' },
      { label: 'Privacy Policy', to: '/privacy' },
      { label: 'Terms of Service', to: '/terms' },
      { label: 'Delivery Info', to: '/delivery' },
    ],
    contact: [
      { icon: MapPin, text: '96, SH 33, Near Sivagangai Bus Stand, Aranmanai Vaasal, Sivaganga, Tamil Nadu 630561' },
      { icon: Phone, text: '+91 22 1234 5678', href: 'tel:+912212345678' },
      { icon: Mail, text: 'hello@amuthans-hall-of-flavour.example.com', href: 'mailto:hello@amuthans-hall-of-flavour.example.com' },
      { icon: Clock, text: 'Mon-Sun: 11:00 AM - 11:00 PM' },
    ],
  };

  const socialLinks = [
    { icon: SocialIcons.Facebook, label: 'Facebook', href: 'https://facebook.com' },
    { icon: SocialIcons.Instagram, label: 'Instagram', href: 'https://instagram.com' },
    { icon: SocialIcons.Twitter, label: 'Twitter', href: 'https://twitter.com' },
  ];

  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="footer-logo" aria-label="AMUTHAN'S HALL OF FLAVOUR Home">
              <span className="logo-icon">
                <img 
                  src="/images/Amuthan Luxury Flavours Emblem.png" 
                  alt="" 
                  width="40" 
                  height="40"
                  style={{ objectFit: 'contain', borderRadius: '50%' }}
                />
              </span>
              <span className="logo-text">
                <span className="logo-line">AMUTHAN'S</span>
                <span className="logo-line">HALL OF FLAVOUR</span>
              </span>
            </Link>
            <p className="footer-tagline">Where Taste Meets Tradition.</p>
            <p className="footer-description">
              Experience culinary excellence in an elegant atmosphere. 
              Premium ingredients, masterful preparation, unforgettable dining.
            </p>
            <div className="social-links" role="list" aria-label="Social media links">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label={social.label}
                  role="listitem"
                >
                  <social.icon size={20} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <nav className="footer-nav" aria-label="Quick links">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="footer-link">
                    <ChevronRight size={16} aria-hidden="true" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer-nav" aria-label="Support links">
            <h4 className="footer-heading">Support</h4>
            <ul className="footer-links">
              {footerLinks.support.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="footer-link">
                    <ChevronRight size={16} aria-hidden="true" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-contact" aria-label="Contact information">
            <h4 className="footer-heading">Contact Us</h4>
            <ul className="contact-list">
              {footerLinks.contact.map((item, index) => (
                <li key={index} className="contact-item">
                  <span className="contact-icon" aria-hidden="true">
                    <item.icon size={20} />
                  </span>
                  {item.href ? (
                    <a href={item.href} className="contact-text contact-link">
                      {item.text}
                    </a>
                  ) : (
                    <span className="contact-text">{item.text}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-divider" aria-hidden="true"></div>
          <div className="footer-copyright">
            <p>&copy; {currentYear} AMUTHAN'S HALL OF FLAVOUR. All rights reserved.</p>
            <p className="disclaimer">
              Demo website for portfolio purposes. Not a real restaurant.
            </p>
          </div>
          <div className="footer-credits">
            <p>Designed & Developed with passion</p>
          </div>
        </div>
      </div>
    </footer>
  );
}