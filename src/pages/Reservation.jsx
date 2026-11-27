import { useState } from 'react';
import { Calendar, Clock, Users, Mail, Phone, CheckCircle, AlertCircle } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import Button from '../components/Button';
import './Reservation.css';

export default function Reservation() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    requests: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [touched, setTouched] = useState({});

  const today = new Date().toISOString().split('T')[0];
  const maxDate = new Date();
  maxDate.setMonth(maxDate.getMonth() + 3);
  const maxDateStr = maxDate.toISOString().split('T')[0];

  const timeSlots = [
    '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM',
    '01:00 PM', '01:30 PM', '02:00 PM', '02:30 PM',
    '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM',
    '05:00 PM', '05:30 PM', '06:00 PM', '06:30 PM',
    '07:00 PM', '07:30 PM', '08:00 PM', '08:30 PM',
    '09:00 PM', '09:30 PM', '10:00 PM', '10:30 PM',
  ];

  const validateField = (name, value) => {
    switch (name) {
      case 'fullName':
        if (!value.trim()) return 'Full name is required';
        if (value.trim().length < 2) return 'Name must be at least 2 characters';
        break;
      case 'email':
        if (!value.trim()) return 'Email is required';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Please enter a valid email address';
        break;
      case 'phone':
        if (!value.trim()) return 'Phone number is required';
        if (!/^[\+]?[(]?[0-9]{1,4}[)]?[-\s\.]?[(]?[0-9]{1,4}[)]?[-\s\.]?[0-9]{4,6}$/.test(value)) return 'Please enter a valid phone number';
        break;
      case 'date':
        if (!value) return 'Reservation date is required';
        if (value < today) return 'Cannot book for past dates';
        if (value > maxDateStr) return 'Reservations available up to 3 months in advance';
        break;
      case 'time':
        if (!value) return 'Reservation time is required';
        break;
      case 'guests':
        if (!value) return 'Number of guests is required';
        if (parseInt(value) < 1) return 'At least 1 guest required';
        if (parseInt(value) > 12) return 'Maximum 12 guests per reservation';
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
    
    const orderNumber = 'SVR' + Date.now().toString().slice(-8);
    setSubmitStatus({ success: true, orderNumber });
    setIsSubmitting(false);
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      date: '',
      time: '',
      guests: '2',
      requests: '',
    });
    setTouched({});
    setErrors({});
  };

  const inputFields = [
    { name: 'fullName', label: 'Full Name', type: 'text', placeholder: 'Enter your full name', icon: Users },
    { name: 'email', label: 'Email Address', type: 'email', placeholder: 'your@email.com', icon: Mail },
    { name: 'phone', label: 'Phone Number', type: 'tel', placeholder: '+91 98765 43210', icon: Phone },
    { name: 'date', label: 'Reservation Date', type: 'date', min: today, max: maxDateStr, icon: Calendar },
    { name: 'time', label: 'Reservation Time', type: 'select', options: timeSlots, icon: Clock },
    { name: 'guests', label: 'Number of Guests', type: 'select', options: Array.from({ length: 12 }, (_, i) => (i + 1).toString()), icon: Users },
  ];

  return (
    <div className="reservation-page">
      <section className="page-header" aria-labelledby="reservation-title">
        <div className="container">
          <SectionTitle 
            title="Table Reservation" 
            subtitle="Reserve your table for an unforgettable dining experience"
            alignment="left"
          />
        </div>
      </section>

      <section className="reservation-section section" aria-labelledby="form-title">
        <div className="container">
          <div className="reservation-grid">
            <div className="reservation-info fade-in">
              <h2 id="form-title">Reserve Your Table</h2>
              <p>Fill in the details below and we'll confirm your reservation shortly. For parties larger than 12, please contact us directly.</p>
              
              <div className="info-cards">
                <div className="info-card">
                  <div className="info-icon" aria-hidden="true">
                    <Calendar size={24} />
                  </div>
                  <div className="info-content">
                    <h4>Flexible Booking</h4>
                    <p>Reserve up to 3 months in advance. Changes allowed up to 4 hours before.</p>
                  </div>
                </div>
                <div className="info-card">
                  <div className="info-icon" aria-hidden="true">
                    <Clock size={24} />
                  </div>
                  <div className="info-content">
                    <h4>Dining Hours</h4>
                    <p>Lunch: 11:00 AM - 3:00 PM<br />Dinner: 6:00 PM - 11:00 PM</p>
                  </div>
                </div>
                <div className="info-card">
                  <div className="info-icon" aria-hidden="true">
                    <Users size={24} />
                  </div>
                  <div className="info-content">
                    <h4>Group Dining</h4>
                    <p>Private dining available for 8+ guests. Custom menus on request.</p>
                  </div>
                </div>
              </div>

              <div className="contact-note">
                <p>
                  <strong>Questions?</strong> Call us at <a href="tel:+912212345678">+91 22 1234 5678</a> or email <a href="mailto:reservations@amuthans-hall-of-flavour.example.com">reservations@amuthans-hall-of-flavour.example.com</a>
                </p>
              </div>
            </div>

            <div className="reservation-form-wrapper fade-in stagger-1">
              {submitStatus?.success ? (
                <div className="success-message" role="alert">
                  <div className="success-icon" aria-hidden="true">
                    <CheckCircle size={64} />
                  </div>
                  <h3>Reservation Confirmed!</h3>
                  <p>Thank you for booking with AMUTHAN'S HALL OF FLAVOUR. Your table has been reserved.</p>
                  <div className="booking-details">
                    <h4>Booking Reference</h4>
                    <p className="reference-number">{submitStatus.orderNumber}</p>
                    <p className="reference-note">Please save this reference for any modifications.</p>
                  </div>
                  <div className="booking-summary">
                    <h4>Booking Summary</h4>
                    <dl>
                      <div><dt>Name</dt><dd>{formData.fullName || 'Guest'}</dd></div>
                      <div><dt>Date</dt><dd>{formData.date ? new Date(formData.date).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : '-'}</dd></div>
                      <div><dt>Time</dt><dd>{formData.time || '-'}</dd></div>
                      <div><dt>Guests</dt><dd>{formData.guests || '-'}</dd></div>
                    </dl>
                  </div>
                  <p className="demo-notice">
                    <AlertCircle size={16} aria-hidden="true" />
                    This is a demo reservation system. No actual booking has been made.
                  </p>
                  <Button variant="primary" onClick={() => setSubmitStatus(null)}>
                    Make Another Reservation
                  </Button>
                </div>
              ) : (
                <form className="reservation-form" onSubmit={handleSubmit} noValidate>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="fullName">Full Name <span className="required" aria-hidden="true">*</span></label>
                      <div className="input-wrapper">
                        <Users size={20} aria-hidden="true" />
                        <input
                          type="text"
                          id="fullName"
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          placeholder="Enter your full name"
                          required
                          aria-invalid={touched.fullName && !!errors.fullName}
                          aria-describedby={touched.fullName && errors.fullName ? 'fullName-error' : undefined}
                          autoComplete="name"
                        />
                      </div>
                      {touched.fullName && errors.fullName && (
                        <p id="fullName-error" className="error-message" role="alert">
                          <AlertCircle size={14} aria-hidden="true" />
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div className="form-group">
                      <label htmlFor="email">Email Address <span className="required" aria-hidden="true">*</span></label>
                      <div className="input-wrapper">
                        <Mail size={20} aria-hidden="true" />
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
                      </div>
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
                      <label htmlFor="phone">Phone Number <span className="required" aria-hidden="true">*</span></label>
                      <div className="input-wrapper">
                        <Phone size={20} aria-hidden="true" />
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          placeholder="+91 98765 43210"
                          required
                          aria-invalid={touched.phone && !!errors.phone}
                          aria-describedby={touched.phone && errors.phone ? 'phone-error' : undefined}
                          autoComplete="tel"
                        />
                      </div>
                      {touched.phone && errors.phone && (
                        <p id="phone-error" className="error-message" role="alert">
                          <AlertCircle size={14} aria-hidden="true" />
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div className="form-group">
                      <label htmlFor="guests">Number of Guests <span className="required" aria-hidden="true">*</span></label>
                      <div className="input-wrapper">
                        <Users size={20} aria-hidden="true" />
                        <select
                          id="guests"
                          name="guests"
                          value={formData.guests}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          required
                          aria-invalid={touched.guests && !!errors.guests}
                          aria-describedby={touched.guests && errors.guests ? 'guests-error' : undefined}
                        >
                          {Array.from({ length: 12 }, (_, i) => (
                            <option key={i + 1} value={i + 1}>{i + 1} {i === 0 ? 'Guest' : 'Guests'}</option>
                          ))}
                        </select>
                      </div>
                      {touched.guests && errors.guests && (
                        <p id="guests-error" className="error-message" role="alert">
                          <AlertCircle size={14} aria-hidden="true" />
                          {errors.guests}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="date">Reservation Date <span className="required" aria-hidden="true">*</span></label>
                      <div className="input-wrapper">
                        <Calendar size={20} aria-hidden="true" />
                        <input
                          type="date"
                          id="date"
                          name="date"
                          value={formData.date}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          min={today}
                          max={maxDateStr}
                          required
                          aria-invalid={touched.date && !!errors.date}
                          aria-describedby={touched.date && errors.date ? 'date-error' : undefined}
                        />
                      </div>
                      {touched.date && errors.date && (
                        <p id="date-error" className="error-message" role="alert">
                          <AlertCircle size={14} aria-hidden="true" />
                          {errors.date}
                        </p>
                      )}
                    </div>

                    <div className="form-group">
                      <label htmlFor="time">Reservation Time <span className="required" aria-hidden="true">*</span></label>
                      <div className="input-wrapper">
                        <Clock size={20} aria-hidden="true" />
                        <select
                          id="time"
                          name="time"
                          value={formData.time}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          required
                          aria-invalid={touched.time && !!errors.time}
                          aria-describedby={touched.time && errors.time ? 'time-error' : undefined}
                        >
                          <option value="">Select a time</option>
                          {timeSlots.map((slot) => (
                            <option key={slot} value={slot}>{slot}</option>
                          ))}
                        </select>
                      </div>
                      {touched.time && errors.time && (
                        <p id="time-error" className="error-message" role="alert">
                          <AlertCircle size={14} aria-hidden="true" />
                          {errors.time}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="requests">Special Requests</label>
                    <div className="input-wrapper textarea-wrapper">
                      <textarea
                        id="requests"
                        name="requests"
                        value={formData.requests}
                        onChange={handleChange}
                        placeholder="Dietary restrictions, seating preferences, occasion, etc."
                        rows={4}
                        aria-describedby="requests-hint"
                      />
                    </div>
                    <p id="requests-hint" className="form-hint">Optional: Let us know about allergies, celebrations, or seating preferences.</p>
                  </div>

                  <div className="form-actions">
                    <Button 
                      type="submit" 
                      variant="primary" 
                      size="lg"
                      fullWidth
                      loading={isSubmitting}
                      leftIcon={isSubmitting ? null : <Calendar size={20} aria-hidden="true" />}
                    >
                      {isSubmitting ? 'Confirming...' : 'Confirm Reservation'}
                    </Button>
                    <p className="form-disclaimer">
                      This is a demo reservation system. No actual booking will be made.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}