import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { CreditCard, Wallet, Banknote, CheckCircle, AlertCircle, Lock, ChevronRight } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import Button from '../components/Button';
import './Checkout.css';

export default function Checkout() {
  const navigate = useNavigate();
  const { cartItems, cartSubtotal, deliveryFee, cartTotal, clearCart } = useCart();

  const [step, setStep] = useState('checkout');
  const [orderNumber, setOrderNumber] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    paymentMethod: 'cod',
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  useEffect(() => {
    if (cartItems.length === 0) {
      navigate('/cart');
    }
  }, [cartItems.length, navigate]);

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
      case 'address':
        if (!value.trim()) return 'Delivery address is required';
        if (value.trim().length < 10) return 'Please enter a complete address';
        break;
      case 'city':
        if (!value.trim()) return 'City is required';
        break;
      case 'postalCode':
        if (!value.trim()) return 'Postal code is required';
        if (!/^[0-9]{6}$/.test(value)) return 'Please enter a valid 6-digit postal code';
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
      if (key !== 'paymentMethod') {
        const error = validateField(key, formData[key]);
        if (error) newErrors[key] = error;
      }
    });
    
    setTouched(Object.keys(formData).reduce((acc, key) => ({ ...acc, [key]: true }), {}));
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsProcessing(true);
    
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const newOrderNumber = 'SVR' + Date.now().toString().slice(-8);
    setOrderNumber(newOrderNumber);
    setStep('success');
    setIsProcessing(false);
    clearCart();
  };

  const paymentMethods = [
    {
      id: 'cod',
      label: 'Cash on Delivery',
      description: 'Pay with cash when your order arrives',
      icon: Banknote,
    },
    {
      id: 'card',
      label: 'Credit/Debit Card',
      description: 'Secure card payment (demo)',
      icon: CreditCard,
    },
    {
      id: 'wallet',
      label: 'Digital Wallet',
      description: 'UPI, Paytm, Google Pay (demo)',
      icon: Wallet,
    },
  ];

  const finalTotal = cartSubtotal >= 1000 ? cartSubtotal : cartTotal;

  if (step === 'success') {
    return (
      <div className="checkout-page">
        <section className="page-header" aria-labelledby="success-title">
          <div className="container">
            <SectionTitle 
              title="Order Confirmed" 
              subtitle="Your order has been placed successfully"
              alignment="center"
            />
          </div>
        </section>

        <section className="success-section section" aria-label="Order confirmation">
          <div className="container">
            <div className="success-card fade-in">
              <div className="success-header">
                <div className="success-icon" aria-hidden="true">
                  <CheckCircle size={64} />
                </div>
                <h2 id="success-title">Thank You for Your Order!</h2>
                <p>Your delicious meal is being prepared with care.</p>
              </div>

              <div className="order-reference">
                <span className="ref-label">Order Reference</span>
                <span className="ref-number">{orderNumber}</span>
              </div>

              <div className="order-details">
                <h3>Order Summary</h3>
                <dl className="order-summary">
                  <div><dt>Items</dt><dd>{cartItems.length} items</dd></div>
                  <div><dt>Subtotal</dt><dd>₹{cartSubtotal.toLocaleString()}</dd></div>
                  <div><dt>Delivery</dt><dd>{cartSubtotal >= 1000 ? 'Free' : `₹${deliveryFee.toLocaleString()}`}</dd></div>
                  <div className="total"><dt>Total Paid</dt><dd>₹{finalTotal.toLocaleString()}</dd></div>
                </dl>
              </div>

              <div className="delivery-info">
                <h3>Delivery Details</h3>
                <address>
                  <p><strong>{formData.fullName}</strong></p>
                  <p>{formData.address}</p>
                  <p>{formData.city} - {formData.postalCode}</p>
                  <p>{formData.phone}</p>
                  <p>{formData.email}</p>
                </address>
              </div>

              <div className="next-steps">
                <h3>What Happens Next?</h3>
                <ul>
                  <li>You will receive a confirmation SMS and email shortly</li>
                  <li>Our kitchen will start preparing your order</li>
                  <li>Track your order status via the link sent to your phone</li>
                  <li>Expected delivery within 45-60 minutes</li>
                </ul>
              </div>

              <p className="demo-notice">
                <AlertCircle size={16} aria-hidden="true" />
                This is a demo checkout. No actual payment was processed.
              </p>

              <div className="success-actions">
                <Button variant="primary" size="lg" onClick={() => navigate('/')}>
                  <ChevronRight size={20} aria-hidden="true" />
                  Back to Home
                </Button>
                <Button variant="secondary" size="lg" onClick={() => navigate('/menu')}>
                  Order Again
                </Button>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <section className="page-header" aria-labelledby="checkout-title">
        <div className="container">
          <SectionTitle 
            title="Checkout" 
            subtitle="Complete your order details below"
            alignment="left"
          />
        </div>
      </section>

      <section className="checkout-section section" aria-label="Checkout form">
        <div className="container">
          <div className="checkout-grid">
            <div className="checkout-form-wrapper fade-in">
              <form className="checkout-form" onSubmit={handleSubmit} noValidate>
                <div className="form-section">
                  <h3>Contact Information</h3>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="fullName">Full Name <span className="required" aria-hidden="true">*</span></label>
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
                      {touched.fullName && errors.fullName && (
                        <p id="fullName-error" className="error-message" role="alert">
                          <AlertCircle size={14} aria-hidden="true" />
                          {errors.fullName}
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

                  <div className="form-group">
                    <label htmlFor="phone">Phone Number <span className="required" aria-hidden="true">*</span></label>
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
                    {touched.phone && errors.phone && (
                      <p id="phone-error" className="error-message" role="alert">
                        <AlertCircle size={14} aria-hidden="true" />
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="form-section">
                  <h3>Delivery Address</h3>
                  <div className="form-group">
                    <label htmlFor="address">Full Address <span className="required" aria-hidden="true">*</span></label>
                    <textarea
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="House/Building number, Street name, Landmark"
                      rows={3}
                      required
                      aria-invalid={touched.address && !!errors.address}
                      aria-describedby={touched.address && errors.address ? 'address-error' : undefined}
                      autoComplete="street-address"
                    />
                    {touched.address && errors.address && (
                      <p id="address-error" className="error-message" role="alert">
                        <AlertCircle size={14} aria-hidden="true" />
                        {errors.address}
                      </p>
                    )}
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="city">City <span className="required" aria-hidden="true">*</span></label>
                      <input
                        type="text"
                        id="city"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="Sivaganga"
                        required
                        aria-invalid={touched.city && !!errors.city}
                        aria-describedby={touched.city && errors.city ? 'city-error' : undefined}
                        autoComplete="address-level2"
                      />
                      {touched.city && errors.city && (
                        <p id="city-error" className="error-message" role="alert">
                          <AlertCircle size={14} aria-hidden="true" />
                          {errors.city}
                        </p>
                      )}
                    </div>

                    <div className="form-group">
                      <label htmlFor="postalCode">Postal Code <span className="required" aria-hidden="true">*</span></label>
                      <input
                        type="text"
                        id="postalCode"
                        name="postalCode"
                        value={formData.postalCode}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="630561"
                        maxLength={6}
                        required
                        aria-invalid={touched.postalCode && !!errors.postalCode}
                        aria-describedby={touched.postalCode && errors.postalCode ? 'postalCode-error' : undefined}
                        autoComplete="postal-code"
                      />
                      {touched.postalCode && errors.postalCode && (
                        <p id="postalCode-error" className="error-message" role="alert">
                          <AlertCircle size={14} aria-hidden="true" />
                          {errors.postalCode}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="form-section">
                  <h3>Payment Method</h3>
                  <p className="section-hint">Select your preferred payment method</p>
                  <div className="payment-methods" role="radiogroup" aria-label="Payment methods">
                    {paymentMethods.map((method) => (
                      <label key={method.id} className={`payment-method ${formData.paymentMethod === method.id ? 'selected' : ''}`}>
                        <input
                          type="radio"
                          name="paymentMethod"
                          value={method.id}
                          checked={formData.paymentMethod === method.id}
                          onChange={handleChange}
                          aria-label={method.label}
                        />
                        <div className="payment-method-content">
                          <div className="payment-icon" aria-hidden="true">
                            <method.icon size={24} />
                          </div>
                          <div className="payment-info">
                            <span className="payment-label">{method.label}</span>
                            <span className="payment-desc">{method.description}</span>
                          </div>
                        </div>
                        <div className="payment-check" aria-hidden="true">
                          <CheckCircle size={20} />
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="form-actions">
                  <Button 
                    type="submit" 
                    variant="primary" 
                    size="lg"
                    fullWidth
                    loading={isProcessing}
                    leftIcon={!isProcessing ? <Lock size={20} aria-hidden="true" /> : null}
                  >
                    {isProcessing ? 'Processing...' : `Place Order - ₹${finalTotal.toLocaleString()}`}
                  </Button>
                  <p className="secure-note">
                    <Lock size={14} aria-hidden="true" />
                    Secure checkout • Your data is encrypted • Demo mode - no real payment
                  </p>
                </div>
              </form>
            </div>

            <div className="checkout-summary-wrapper fade-in stagger-1">
              <aside className="checkout-summary" aria-labelledby="summary-title">
                <h2 id="summary-title">Order Summary</h2>
                
                <ul className="summary-items" role="list">
                  {cartItems.map((item) => (
                    <li key={`${item.id}-${item.size || 'default'}`} className="summary-item">
                      <div className="summary-item-image">
                        <img src={item.image} alt="" loading="lazy" />
                      </div>
                      <div className="summary-item-details">
                        <h4>{item.name}</h4>
                        <p>Qty: {item.quantity} × ₹{item.price.toLocaleString()}</p>
                      </div>
                      <span className="summary-item-price">₹{(item.price * item.quantity).toLocaleString()}</span>
                    </li>
                  ))}
                </ul>

                <div className="summary-divider" aria-hidden="true"></div>

                <dl className="summary-breakdown">
                  <div className="summary-row">
                    <dt>Subtotal</dt>
                    <dd>₹{cartSubtotal.toLocaleString()}</dd>
                  </div>
                  <div className="summary-row">
                    <dt>Delivery Fee</dt>
                    <dd>
                      {cartSubtotal >= 1000 ? (
                        <span className="free-delivery">
                          <span className="free-badge">FREE</span>
                        </span>
                      ) : (
                        `₹${deliveryFee.toLocaleString()}`
                      )}
                    </dd>
                  </div>
                  {cartSubtotal >= 1000 && (
                    <div className="summary-row discount">
                      <dt>Free Delivery Discount</dt>
                      <dd>-₹{deliveryFee.toLocaleString()}</dd>
                    </div>
                  )}
                </dl>

                <div className="summary-divider total-divider" aria-hidden="true"></div>

                <div className="summary-row total">
                  <dt>Total</dt>
                  <dd>₹{finalTotal.toLocaleString()}</dd>
                </div>

                <p className="delivery-estimate">
                  Estimated delivery: 45-60 minutes
                </p>
              </aside>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}