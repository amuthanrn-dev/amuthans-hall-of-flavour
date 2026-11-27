import { Link } from 'react-router-dom';
import { ArrowRight, ChefHat, Truck, Award, Star, Wine, Music, UtensilsCrossed } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import Button from '../components/Button';
import FoodCard from '../components/FoodCard';
import { menuItems } from '../data/menuData';
import './Home.css';

export default function Home() {
  const featuredDishes = menuItems.slice(0, 4);
  const testimonials = [
    {
      id: 1,
      name: 'Priya Sharma',
      role: 'Food Critic',
      text: "AMUTHAN'S HALL OF FLAVOUR delivers an exceptional dining experience. The Butter Chicken is simply the best I've ever tasted - rich, authentic, and perfectly balanced.",
      rating: 5,
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
    },
    {
      id: 2,
      name: 'Rahul Mehta',
      role: 'Regular Customer',
      text: "Every visit to AMUTHAN'S HALL OF FLAVOUR is memorable. The ambiance is elegant, service impeccable, and the Tiramisu transports you straight to Italy. Highly recommended!",
      rating: 5,
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
    },
    {
      id: 3,
      name: 'Anita Desai',
      role: 'Event Planner',
      text: "Hosted my daughter's birthday here and it was flawless. The team customized everything perfectly. The Paneer Tikka and Margherita Pizza were huge hits!",
      rating: 5,
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
    },
  ];

  const features = [
    { icon: ChefHat, title: 'Expert Chefs', description: 'Our culinary team brings decades of experience from world-class kitchens globally.' },
    { icon: Award, title: 'Fresh Ingredients', description: 'Sourced daily from local farms and premium suppliers for unmatched quality.' },
    { icon: Truck, title: 'Quick Delivery', description: 'Hot, fresh meals delivered to your doorstep within 45 minutes across the city.' },
    { icon: Star, title: 'Fine Dining', description: 'Elegant ambiance with attentive service for memorable celebrations and gatherings.' },
  ];

  const experiences = [
    {
      id: 1,
      icon: Wine,
      title: 'Wine Pairing Dinners',
      description: 'Curated multi-course menus perfectly paired with premium wines from renowned vineyards. Our sommelier guides you through each pairing, explaining the art of flavor harmony.',
      image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&h=600&fit=crop',
    },
    {
      id: 2,
      icon: Music,
      title: 'Live Music Evenings',
      description: 'Enjoy soulful acoustic performances and classical Indian music every Friday and Saturday evening. An intimate atmosphere where melody meets gastronomy.',
      image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&h=600&fit=crop',
    },
    {
      id: 3,
      icon: UtensilsCrossed,
      title: 'Chef\'s Table Experience',
      description: 'An exclusive front-row seat to culinary theater. Watch our executive chef craft a personalized tasting menu while sharing techniques, stories, and the inspiration behind each dish.',
      image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=800&h=600&fit=crop',
    },
  ];

  const specialOffers = [
    {
      id: 1,
      title: 'Weekend Brunch Special',
      description: 'Enjoy unlimited mimosas with our signature brunch menu every Saturday & Sunday, 11 AM - 3 PM.',
      price: '₹899',
      originalPrice: '₹1,299',
      image: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=600&h=400&fit=crop',
    },
    {
      id: 2,
      title: 'Family Feast Deal',
      description: 'Feed the whole family with 2 main courses, 2 starters, 4 naans, rice, and dessert.',
      price: '₹1,599',
      originalPrice: '₹2,199',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop',
    },
    {
      id: 3,
      title: 'Early Bird Discount',
      description: 'Dine before 7 PM and get 20% off on all main courses. Perfect for early dinners.',
      price: '20% OFF',
      image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop',
    },
  ];

  return (
    <div className="home-page">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-background" aria-hidden="true">
          <img 
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&h=1080&fit=crop" 
            alt="" 
            loading="eager"
          />
          <div className="hero-overlay" />
        </div>
        <div className="container hero-content">
          <div className="hero-text">
            <div className="hero-logo fade-in" aria-hidden="true">
              <img 
                src="/images/Amuthan Luxury Flavours Emblem.png" 
                alt="" 
                width="120" 
                height="120"
                style={{ objectFit: 'contain', borderRadius: '50%', filter: 'drop-shadow(0 8px 24px rgba(210, 180, 119, 0.25))' }}
              />
            </div>
            <span className="hero-badge fade-in stagger-1">Where Taste Meets Tradition Since 2015</span>
            <h1 id="hero-title" className="fade-in stagger-2">
              AMUTHAN'S<br />
              <span style={{ display: 'block', marginTop: '0.25em' }}>HALL OF FLAVOUR</span>
            </h1>
            <p className="fade-in stagger-3">
              Experience authentic flavors in an elegant atmosphere. 
              Premium ingredients, masterful preparation, and unforgettable dining moments await you.
            </p>
            <div className="hero-buttons fade-in stagger-4">
              <Link to="/menu" className="btn btn-primary btn-lg">
                Explore Our Menu
                <ArrowRight size={20} aria-hidden="true" />
              </Link>
              <Link to="/reservation" className="btn btn-outline-white btn-lg">
                Reserve a Table
              </Link>
            </div>
            <div className="hero-stats fade-in stagger-5">
              <div className="stat">
                <span className="stat-number">150+</span>
                <span className="stat-label">Signature Dishes</span>
              </div>
              <div className="stat">
                <span className="stat-number">50+</span>
                <span className="stat-label">Expert Chefs</span>
              </div>
              <div className="stat">
                <span className="stat-number">10K+</span>
                <span className="stat-label">Happy Customers</span>
              </div>
              <div className="stat">
                <span className="stat-number">8</span>
                <span className="stat-label">Years Excellence</span>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-scroll" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14M19 12l-7 7-7-7" />
          </svg>
        </div>
      </section>

      <section className="intro section" aria-labelledby="intro-title">
        <div className="container">
          <div className="intro-grid">
            <div className="intro-image fade-in">
              <img 
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop" 
                alt="AMUTHAN'S HALL OF FLAVOUR restaurant interior with elegant dining setup"
                loading="lazy"
              />
            </div>
            <div className="intro-content fade-in stagger-1">
              <span className="section-tag">Our Story</span>
              <h2 id="intro-title">A Legacy of Culinary Excellence</h2>
              <p>
                Founded in 2015, AMUTHAN'S HALL OF FLAVOUR began with a simple vision: to create a dining destination 
                where exceptional food meets unforgettable experiences. Our journey started in a 
                modest kitchen with a passionate team dedicated to the art of fine dining.
              </p>
              <p>
                Today, we pride ourselves on serving meticulously crafted dishes that honor 
                traditional techniques while embracing contemporary flavors. Every plate that 
                leaves our kitchen tells a story of dedication, creativity, and the finest ingredients.
              </p>
              <Link to="/about" className="btn btn-primary mt-4">
                Discover Our Journey
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="featured-dishes section" aria-labelledby="featured-title">
        <div className="container">
          <SectionTitle 
            title="Featured Dishes" 
            subtitle="Our most loved creations, crafted with passion and the finest ingredients"
          />
          <div className="dishes-grid" role="list">
            {featuredDishes.map((dish, index) => (
              <FoodCard 
                key={dish.id} 
                item={dish} 
                variant="default"
                showCategory
              />
            ))}
          </div>
          <div className="section-cta fade-in">
            <Link to="/menu" className="btn btn-secondary btn-lg">
              View Full Menu
              <ArrowRight size={20} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="features section section-alt" aria-labelledby="features-title">
        <div className="container">
          <SectionTitle 
            title="Why Choose AMUTHAN'S HALL OF FLAVOUR?" 
            subtitle="We go beyond ordinary dining to create extraordinary experiences"
          />
          <div className="features-grid" role="list">
            {features.map((feature, index) => (
              <article key={feature.title} className="feature-card fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="feature-icon" aria-hidden="true">
                  <feature.icon size={28} />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="experiences section" aria-labelledby="experiences-title">
        <div className="container">
          <SectionTitle 
            title="Our Signature Experiences" 
            subtitle="Elevate your dining with curated experiences designed to delight all your senses"
          />
          <div className="experiences-grid" role="list">
            {experiences.map((experience, index) => (
              <article key={experience.id} className="experience-card fade-in" style={{ animationDelay: `${index * 0.1}s` }} role="listitem">
                <div className="experience-image">
                  <img 
                    src={experience.image} 
                    alt="" 
                    loading="lazy"
                  />
                  <div className="experience-overlay">
                    <div className="experience-icon" aria-hidden="true">
                      <experience.icon size={32} />
                    </div>
                  </div>
                </div>
                <div className="experience-content">
                  <h3>{experience.title}</h3>
                  <p>{experience.description}</p>
                  <Link to="/reservation" className="btn btn-gold btn-sm experience-cta">
                    Reserve Your Spot
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="special-offers section" aria-labelledby="offers-title">
        <div className="container">
          <SectionTitle 
            title="Special Offers" 
            subtitle="Exclusive deals crafted for our valued guests"
          />
          <div className="offers-grid" role="list">
            {specialOffers.map((offer, index) => (
              <article key={offer.id} className="offer-card fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="offer-image">
                  <img 
                    src={offer.image} 
                    alt="" 
                    loading="lazy"
                  />
                  {offer.originalPrice && (
                    <span className="offer-badge">Save {Math.round((1 - offer.price.replace(/[^0-9]/g, '') / offer.originalPrice.replace(/[^0-9]/g, '')) * 100)}%</span>
                  )}
                </div>
                <div className="offer-content">
                  <h3>{offer.title}</h3>
                  <p>{offer.description}</p>
                  <div className="offer-price">
                    <span className="current-price">{offer.price}</span>
                    {offer.originalPrice && <span className="original-price">{offer.originalPrice}</span>}
                  </div>
                  <Link to="/reservation" className="btn btn-gold btn-sm">Book Now</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="testimonials section section-alt" aria-labelledby="testimonials-title">
        <div className="container">
          <SectionTitle 
            title="What Our Guests Say" 
            subtitle="Real experiences from our valued patrons"
          />
          <div className="testimonials-grid" role="list">
            {testimonials.map((testimonial, index) => (
              <article key={testimonial.id} className="testimonial-card fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="testimonial-rating" aria-label={`${testimonial.rating} out of 5 stars`}>
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} className={i < testimonial.rating ? 'filled' : ''} aria-hidden="true" />
                  ))}
                </div>
                <p className="testimonial-text">"{testimonial.text}"</p>
                <div className="testimonial-author">
                  <img 
                    src={testimonial.image} 
                    alt="" 
                    className="author-image"
                    loading="lazy"
                  />
                  <div className="author-info">
                    <span className="author-name">{testimonial.name}</span>
                    <span className="author-role">{testimonial.role}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="hours-location section" aria-labelledby="hours-title">
        <div className="container">
          <div className="hours-grid">
            <div className="hours-card fade-in">
              <SectionTitle 
                title="Opening Hours" 
                subtitle="We're here to serve you seven days a week"
                alignment="left"
              />
              <dl className="hours-list">
                <div className="hours-item">
                  <dt>Monday - Thursday</dt>
                  <dd>11:00 AM - 11:00 PM</dd>
                </div>
                <div className="hours-item">
                  <dt>Friday - Saturday</dt>
                  <dd>11:00 AM - 12:00 AM</dd>
                </div>
                <div className="hours-item">
                  <dt>Sunday</dt>
                  <dd>10:00 AM - 10:00 PM</dd>
                </div>
                <div className="hours-item">
                  <dt>Last Orders</dt>
                  <dd>30 minutes before closing</dd>
                </div>
              </dl>
            </div>
            <div className="location-card fade-in stagger-1">
              <SectionTitle 
                title="Visit Us" 
                subtitle="Find us in the heart of the city"
                alignment="left"
              />
              <address className="location-info">
                <div className="location-item">
                  <span className="location-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  </span>
                  <p>96, SH 33, Near Sivagangai Bus Stand<br />Aranmanai Vaasal, Sivaganga, Tamil Nadu 630561</p>
                </div>
                <div className="location-item">
                  <span className="location-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                  </span>
                  <p>
                    <a href="tel:+912212345678">+91 22 1234 5678</a><br />
                    <a href="mailto:hello@amuthans-hall-of-flavour.example.com">hello@amuthans-hall-of-flavour.example.com</a>
                  </p>
                </div>
              </address>
              <div className="map-placeholder" aria-label="Map showing AMUTHAN'S HALL OF FLAVOUR location">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3943.5!2d78.4856!3d9.8472!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b00c3f5b5f5f5f5%3A0x5f5f5f5f5f5f5f5f!2sAranmanai%20Vaasal%2C%20Sivaganga%2C%20Tamil%20Nadu%20630561!5e0!3m2!1sen!2sin!4v1"
                  width="100%" 
                  height="200" 
                  style={{ border: 0 }} 
                  allowFullScreen="" 
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="AMUTHAN'S HALL OF FLAVOUR Restaurant Location - Sivaganga"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="newsletter section" aria-labelledby="newsletter-title">
        <div className="container">
          <div className="newsletter-card fade-in">
            <div className="newsletter-content">
              <h2 id="newsletter-title">Stay Updated</h2>
              <p>Subscribe to our newsletter for exclusive offers, new menu launches, and culinary stories.</p>
            </div>
            <form className="newsletter-form" onSubmit={(e) => { e.preventDefault(); showToast('Thank you for subscribing!', 'success'); }}>
              <div className="form-group">
                <label htmlFor="email" className="visually-hidden">Email address</label>
                <input 
                  type="email" 
                  id="email" 
                  placeholder="Enter your email" 
                  required
                  autoComplete="email"
                />
                <Button type="submit" variant="primary" rightIcon={<ArrowRight size={18} aria-hidden="true" />}>
                  Subscribe
                </Button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

function showToast(message, type = 'success') {
  const existingToast = document.querySelector('.toast');
  if (existingToast) existingToast.remove();

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  toast.setAttribute('role', 'alert');
  toast.setAttribute('aria-live', 'polite');
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'slideIn 0.3s ease reverse';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}