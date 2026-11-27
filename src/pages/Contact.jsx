import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, AlertCircle, MapPin as MapPinIcon } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import Button from '../components/Button';
import './Contact.css';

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

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const subjects = [
    { value: 'general', label: 'General Inquiry' },
    { value: 'reservation', label: 'Reservation Query' },
    { value: 'catering', label: 'Catering & Events' },
    { value: 'feedback', label: 'Feedback & Complaints' },
    { value: 'careers', label: 'Career Opportunities' },
    { value: 'other', label: 'Other' },
  ];

  const validateField = (name, value) => {
    switch (name) {
      case 'name':
        if (!value.trim()) return 'Name is required';
        if (value.trim().length < 2) return 'Name must be at least 2 characters';
        break;
      case 'email':
        if (!value.trim()) return 'Email is required';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Please enter a valid email address';
        break;
      case 'phone':
        if (value.trim() && !/^[\+]?[(]?[0-9]{1,4}[)]?[-\s\.]?[(]?[0-9]{1,4}[)]?[-\s\.]?[0-9]{4,6}$/.test(value)) return 'Please enter a valid phone number';
        break;
      case 'subject':
        if (!value) return 'Please select a subject';
        break;
      case 'message':
        if (!value.trim()) return 'Message is required';
        if (value.trim().length < 20) return 'Message must be at least 20 characters';
        break;
    }
    return '';
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    if (touched[name]) {
      const error = validateField(name, value);
      setErrors(prev => ({ ...prev, [name]: error }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    const error = validateField(name, value);
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const newErrors = {};
    Object.keys(formData).forEach(key => {
      const error = validateField(key, formData[key]);
      if (error) newErrors[key] = error;
    });
    
    setTouched(Object.keys(formData).reduce((acc, key) => ({ ...acc, [key]: true }), {}));
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setSubmitStatus({ success: true });
    setIsSubmitting(false);
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    setTouched({});
    setErrors({});
  };

  const contactInfo = [
    { icon: MapPin, title: 'Visit Us', details: '96, SH 33, Near Sivagangai Bus Stand, Aranmanai Vaasal, Sivaganga, Tamil Nadu 630561' },
    { icon: Phone, title: 'Call Us', details: '+91 22 1234 5678\n+91 98765 43210 (WhatsApp)', phones: ['tel:+912212345678', 'tel:+919876543210'] },
    { icon: Mail, title: 'Email Us', details: 'hello@amuthans-hall-of-flavour.example.com\nreservations@amuthans-hall-of-flavour.example.com', emails: ['mailto:hello@amuthans-hall-of-flavour.example.com', 'mailto:reservations@amuthans-hall-of-flavour.example.com'] },
    { icon: Clock, title: 'Opening Hours', details: 'Mon-Thu: 11:00 AM - 11:00 PM\nFri-Sat: 11:00 AM - 12:00 AM\nSun: 10:00 AM - 10:00 PM' },
  ];

  const socialLinks = [
    { icon: SocialIcons.Facebook, label: 'Facebook', href: 'https://facebook.com' },
    { icon: SocialIcons.Instagram, label: 'Instagram', href: 'https://instagram.com' },
    { icon: SocialIcons.Twitter, label: 'Twitter', href: 'https://twitter.com' },
  ];

  return (
    <div className="contact-page">
      <section className="page-header" aria-labelledby="contact-title">
        <div className="container">
          <SectionTitle 
            title="Contact Us" 
            subtitle="We'd love to hear from you. Get in touch for any inquiries or feedback."
            alignment="left"
          />
        </div>
      </section>

      <section className="contact-section section" aria-label="Contact information and form">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info fade-in">
              <h2>Get in Touch</h2>
              <p>Whether you have a question about our menu, want to book a private event, or just want to say hello, we're here to help.</p>

              <div className="contact-cards">
                {contactInfo.map((item, index) => (
                  <div key={item.title} className="contact-card fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                    <div className="contact-card-icon" aria-hidden="true">
                      <item.icon size={24} />
                    </div>
                    <div className="contact-card-content">
                      <h3>{item.title}</h3>
                      {item.phones ? (
                        <div className="contact-details">
                          {item.details.split('\n').map((detail, i) => (
                            <a key={i} href={item.phones[i]} className="contact-detail-link">
                              {detail}
                            </a>
                          ))}
                        </div>
                      ) : item.emails ? (
                        <div className="contact-details">
                          {item.details.split('\n').map((detail, i) => (
                            <a key={i} href={item.emails[i]} className="contact-detail-link">
                              {detail}
                            </a>
                          ))}
                        </div>
                      ) : (
                        <p>{item.details}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="social-section">
                <h3>Follow Us</h3>
                <p>Stay updated with our latest offerings and behind-the-scenes moments.</p>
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
            </div>

            <div className="contact-form-wrapper fade-in stagger-1">
              {submitStatus?.success ? (
                <div className="success-message" role="alert">
                  <div className="success-icon" aria-hidden="true">
                    <CheckCircle size={64} />
                  </div>
                  <h3>Message Sent Successfully!</h3>
                  <p>Thank you for reaching out to us. We've received your message and will get back to you within 24 hours.</p>
                  <p className="demo-notice">
                    <AlertCircle size={16} aria-hidden="true" />
                    This is a demo contact form. No actual email was sent.
                  </p>
                  <Button variant="primary" onClick={() => setSubmitStatus(null)}>
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit} noValidate>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name">Your Name <span className="required" aria-hidden="true">*</span></label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="Enter your name"
                        required
                        aria-invalid={touched.name && !!errors.name}
                        aria-describedby={touched.name && errors.name ? 'name-error' : undefined}
                        autoComplete="name"
                      />
                      {touched.name && errors.name && (
                        <p id="name-error" className="error-message" role="alert">
                          <AlertCircle size={14} aria-hidden="true" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div className="form-group">
                      <label htmlFor="email">Email Address <span className="required" aria-hidden="true">*</span></label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="your@email.com"
                        required
                        aria-invalid={touched.email && !!errors.email}
                        aria-describedby={touched.email && errors.email ? 'email-error' : undefined}
                        autoComplete="email"
                      />
                      {touched.email && errors.email && (
                        <p id="email-error" className="error-message" role="alert">
                          <AlertCircle size={14} aria-hidden="true" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="phone">Phone Number</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="+91 98765 43210"
                        aria-invalid={touched.phone && !!errors.phone}
                        aria-describedby={touched.phone && errors.phone ? 'phone-error' : undefined}
                        autoComplete="tel"
                      />
                      {touched.phone && errors.phone && (
                        <p id="phone-error" className="error-message" role="alert">
                          <AlertCircle size={14} aria-hidden="true" />
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div className="form-group">
                      <label htmlFor="subject">Subject <span className="required" aria-hidden="true">*</span></label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        required
                        aria-invalid={touched.subject && !!errors.subject}
                        aria-describedby={touched.subject && errors.subject ? 'subject-error' : undefined}
                      >
                        <option value="">Select a subject</option>
                        {subjects.map((s) => (
                          <option key={s.value} value={s.value}>{s.label}</option>
                        ))}
                      </select>
                      {touched.subject && errors.subject && (
                        <p id="subject-error" className="error-message" role="alert">
                          <AlertCircle size={14} aria-hidden="true" />
                          {errors.subject}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">Message <span className="required" aria-hidden="true">*</span></label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Tell us how we can help you..."
                      rows={6}
                      required
                      aria-invalid={touched.message && !!errors.message}
                      aria-describedby={touched.message && errors.message ? 'message-error' : 'message-hint'}
                    />
                    {touched.message && errors.message ? (
                      <p id="message-error" className="error-message" role="alert">
                        <AlertCircle size={14} aria-hidden="true" />
                        {errors.message}
                      </p>
                    ) : (
                      <p id="message-hint" className="form-hint">Minimum 20 characters. Please be as detailed as possible.</p>
                    )}
                  </div>

                  <div className="form-actions">
                    <Button 
                      type="submit" 
                      variant="primary" 
                      size="lg"
                      fullWidth
                      loading={isSubmitting}
                      leftIcon={!isSubmitting ? <Send size={20} aria-hidden="true" /> : null}
                    >
                      {isSubmitting ? 'Sending...' : 'Send Message'}
                    </Button>
                    <p className="form-disclaimer">
                      This is a demo contact form. No actual message will be sent.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="map-section section section-alt" aria-label="Location map">
        <div className="container">
          <SectionTitle 
            title="Find Us" 
            subtitle="Visit our restaurant in Sivaganga, Tamil Nadu"
            alignment="center"
          />
          <div className="map-wrapper fade-in">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3943.5!2d78.4856!3d9.8472!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b00c3f5b5f5f5f5%3A0x5f5f5f5f5f5f5f5f!2sAranmanai%20Vaasal%2C%20Sivaganga%2C%20Tamil%20Nadu%20630561!5e0!3m2!1sen!2sin!4v1"
              width="100%" 
              height="400" 
              style={{ border: 0, borderRadius: 'var(--radius-lg)' }} 
              allowFullScreen="" 
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="AMUTHAN'S HALL OF FLAVOUR Restaurant Location - Sivaganga"
            ></iframe>
          </div>
          <div className="map-address fade-in stagger-1">
            <MapPinIcon size={20} aria-hidden="true" />
            <span>96, SH 33, Near Sivagangai Bus Stand, Aranmanai Vaasal, Sivaganga, Tamil Nadu 630561</span>
          </div>
        </div>
      </section>
    </div>
  );
}