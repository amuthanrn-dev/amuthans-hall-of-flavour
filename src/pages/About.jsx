import { Link } from 'react-router-dom';
import { ArrowRight, ChefHat, Leaf, Heart, Award, Sparkles, User, MapPin, Calendar, Star } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import Button from '../components/Button';
import './About.css';

const journey = [
  { year: '2015', title: 'The Beginning', description: "AMUTHAN'S HALL OF FLAVOUR opens its doors in Sivaganga with a vision to redefine fine dining through authentic flavors and elegant presentation." },
  { year: '2017', title: 'First Expansion', description: 'Launch of our signature tandoor kitchen and introduction of wood-fired Neapolitan pizzas, earning critical acclaim.' },
  { year: '2019', title: 'Culinary Innovation', description: 'Introduction of seasonal tasting menus and farm-to-table partnerships with local organic farms.' },
  { year: '2021', title: 'Digital Transformation', description: 'Launch of online ordering, contactless dining, and curated meal kits for home dining experiences.' },
  { year: '2023', title: 'Award Recognition', description: 'Awarded "Best Fine Dining Restaurant" by Tamil Nadu Food Guide and featured in international culinary publications.' },
  { year: '2025', title: 'Today & Beyond', description: 'Continuing our legacy with new seasonal menus, sustainability initiatives, and expanding our culinary horizons.' },
];

const philosophy = [
  { icon: Leaf, title: 'Ingredients First', description: 'We source the finest seasonal ingredients from trusted local farmers and premium suppliers, ensuring every dish starts with excellence.' },
  { icon: ChefHat, title: 'Masterful Technique', description: 'Our chefs blend traditional cooking methods with modern innovation, creating dishes that honor heritage while surprising the palate.' },
  { icon: Heart, title: 'Cooked with Passion', description: 'Every plate is crafted with care and attention to detail, because we believe food made with love tastes better.' },
  { icon: Award, title: 'Uncompromising Quality', description: 'From kitchen to table, we maintain the highest standards of quality, consistency, and presentation in every dish we serve.' },
];

const chefs = [
  {
    name: 'Chef Arjun Mehta',
    role: 'Executive Chef',
    experience: '20+ years experience',
    speciality: 'Modern Indian & European Fusion',
    image: '/images/Chefs/Chef Arjun Mehta.png',
    bio: "Trained at Le Cordon Bleu Paris and worked at Michelin-starred restaurants across Europe before returning to India to lead AMUTHAN'S HALL OF FLAVOUR's culinary vision."
  },
  {
    name: 'Chef Priya Nair',
    role: 'Head Pastry Chef',
    experience: '15+ years experience',
    speciality: 'French Patisserie & Indian Desserts',
    image: '/images/Chefs/Head Pastry Chef.png',
    bio: 'Award-winning pastry artist who blends French techniques with Indian flavors, creating our signature desserts that have become city favorites.'
  },
  {
    name: 'Chef Vikram Singh',
    role: 'Sous Chef - Tandoor & Grill',
    experience: '12+ years experience',
    speciality: 'Traditional Tandoor & Grill Mastery',
    image: '/images/Chefs/Chef Vikram Singh.png',
    bio: 'Third-generation tandoor specialist preserving ancient cooking techniques while innovating with contemporary marinades and presentations.'
  },
];

const galleryImages = [
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&h=600&fit=crop',
];

const whyChoose = [
  { icon: Sparkles, title: 'Memorable Experiences', description: 'Every visit is crafted to be special, from intimate dinners to grand celebrations.' },
  { icon: Heart, title: 'Personalized Service', description: 'Our attentive team anticipates your needs, ensuring a seamless dining experience.' },
  { icon: Award, title: 'Consistent Excellence', description: 'Award-winning cuisine maintained at the highest standards since day one.' },
  { icon: Leaf, title: 'Sustainable Practices', description: 'Committed to responsible sourcing, waste reduction, and environmental stewardship.' },
];

export default function About() {
  return (
    <div className="about-page">
      <section className="page-header" aria-labelledby="about-title">
        <div className="container">
          <SectionTitle 
            title="About AMUTHAN'S HALL OF FLAVOUR" 
            subtitle="Our story, philosophy, and the people behind your memorable dining experiences"
            alignment="left"
          />
        </div>
      </section>

      <section className="story section" aria-labelledby="story-title">
        <div className="container">
          <div className="story-grid">
            <div className="story-content fade-in">
              <span className="section-tag">Our Story</span>
              <h2 id="story-title">A Legacy of Culinary Excellence</h2>
              <div className="story-text">
                <p>
                  Founded in 2015 by a group of passionate food enthusiasts, AMUTHAN'S HALL OF FLAVOUR was born from a simple 
                  belief: that dining should be an experience that engages all senses and creates lasting memories.
                </p>
                <p>
                  What started as a modest restaurant in Sivaganga's culinary district has grown into a celebrated 
                  destination for food lovers. Our journey has been marked by continuous innovation, unwavering 
                  commitment to quality, and a deep respect for culinary traditions.
                </p>
                <p>
                  Today, AMUTHAN'S HALL OF FLAVOUR stands as a testament to the power of passion-driven hospitality. 
                  Our team of expert chefs, dedicated service staff, and visionary leadership work in harmony 
                  to deliver experiences that go beyond mere meals.
                </p>
              </div>
              <Link to="/menu" className="btn btn-primary mt-4">
                Explore Our Creations
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
            <div className="story-image fade-in stagger-1">
              <img 
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=900&fit=crop" 
                alt="AMUTHAN'S HALL OF FLAVOUR restaurant elegant dining interior with warm lighting"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="journey section section-alt" aria-labelledby="journey-title">
        <div className="container">
          <SectionTitle 
            title="Our Journey" 
            subtitle="Milestones that shaped AMUTHAN'S HALL OF FLAVOUR into the culinary destination it is today"
          />
          <div className="timeline" role="list">
            {journey.map((milestone, index) => (
              <article key={milestone.year} className={`timeline-item fade-in`} style={{ animationDelay: `${index * 0.1}s` }} role="listitem">
                <div className="timeline-marker" aria-hidden="true">
                  <span className="timeline-year">{milestone.year}</span>
                </div>
                <div className="timeline-content">
                  <h3>{milestone.title}</h3>
                  <p>{milestone.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="philosophy section" aria-labelledby="philosophy-title">
        <div className="container">
          <SectionTitle 
            title="Our Philosophy" 
            subtitle="The principles that guide every dish we create and every guest we serve"
          />
          <div className="philosophy-grid" role="list">
            {philosophy.map((item, index) => (
              <article key={item.title} className="philosophy-card fade-in" style={{ animationDelay: `${index * 0.1}s` }} role="listitem">
                <div className="philosophy-icon" aria-hidden="true">
                  <item.icon size={28} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="chefs section section-alt" aria-labelledby="chefs-title">
        <div className="container">
          <SectionTitle 
            title="Meet Our Chefs" 
            subtitle="The culinary artists behind AMUTHAN'S HALL OF FLAVOUR's exceptional flavors"
          />
          <div className="chefs-grid" role="list">
            {chefs.map((chef, index) => (
              <article key={chef.name} className="chef-card fade-in" style={{ animationDelay: `${index * 0.1}s` }} role="listitem">
                <div className="chef-image">
                  <img 
                    src={chef.image} 
                    alt={chef.name}
                    loading="lazy"
                  />
                  <div className="chef-badge">
                    <span>{chef.experience}</span>
                  </div>
                </div>
                <div className="chef-info">
                  <span className="chef-role">{chef.role}</span>
                  <h3>{chef.name}</h3>
                  <p className="chef-speciality">{chef.speciality}</p>
                  <p className="chef-bio">{chef.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="owner section" aria-labelledby="owner-title">
        <div className="container">
          <div className="owner-content fade-in">
            <span className="section-tag">Meet the Owner</span>
            <h2 id="owner-title">Amuthan — Founder & Visionary</h2>
            <div className="owner-intro">
              <p>
                Born and raised in Sivaganga, Amuthan's journey from a passionate home cook to the founder 
                of one of Tamil Nadu's most celebrated fine dining establishments is a testament to his 
                unwavering dedication to culinary excellence.
              </p>
              <p>
                After completing his hospitality management studies and gaining valuable experience 
                at renowned hotels across India and abroad, Amuthan returned to his roots with a vision: 
                to create a restaurant that celebrates the rich culinary heritage of Tamil Nadu while 
                embracing global gastronomic trends.
              </p>
            </div>
            <div className="owner-highlights">
              <div className="highlight-item">
                <div className="highlight-icon" aria-hidden="true">
                  <Calendar size={24} />
                </div>
                <div className="highlight-text">
                  <h4>Founded AMUTHAN'S HALL OF FLAVOUR</h4>
                  <p>Established in 2015 with a mission to redefine fine dining in Sivaganga</p>
                </div>
              </div>
              <div className="highlight-item">
                <div className="highlight-icon" aria-hidden="true">
                  <MapPin size={24} />
                </div>
                <div className="highlight-text">
                  <h4>Local Roots, Global Vision</h4>
                  <p>Proudly Sivaganga-born, bringing world-class dining to his hometown</p>
                </div>
              </div>
              <div className="highlight-item">
                <div className="highlight-icon" aria-hidden="true">
                  <Award size={24} />
                </div>
                <div className="highlight-text">
                  <h4>Award-Winning Leadership</h4>
                  <p>Recognized as "Restaurateur of the Year" by Tamil Nadu Food Guide 2023</p>
                </div>
              </div>
            </div>
            <div className="owner-philosophy">
              <h3>Personal Philosophy</h3>
              <blockquote>
                <p>
                  "Food is more than sustenance — it's a bridge between cultures, a celebration of 
                  seasons, and a language of love. At AMUTHAN'S HALL OF FLAVOUR, every dish tells a story, 
                  and every guest becomes part of our family."
                </p>
                <cite>— Amuthan, Founder</cite>
              </blockquote>
            </div>
            <div className="owner-credentials">
              <h3>Background & Expertise</h3>
              <ul>
                <li><strong>Education:</strong> Hospitality Management, Institute of Hotel Management, Chennai</li>
                <li><strong>Experience:</strong> 15+ years in luxury hospitality across Taj, Oberoi, and international brands</li>
                <li><strong>Specialization:</strong> Menu engineering, sustainable sourcing, guest experience design</li>
                <li><strong>Passion Projects:</strong> Farm-to-table initiatives, culinary training for local youth, food waste reduction programs</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="gallery section" aria-labelledby="gallery-title">
        <div className="container">
          <SectionTitle 
            title="Restaurant Gallery" 
            subtitle="A glimpse into our elegant dining spaces and culinary theater"
          />
          <div className="gallery-grid" role="list">
            {galleryImages.map((image, index) => (
              <figure key={index} className="gallery-item fade-in" style={{ animationDelay: `${index * 0.05}s` }} role="listitem">
                <img 
                  src={image} 
                  alt={`AMUTHAN'S HALL OF FLAVOUR restaurant interior view ${index + 1}`}
                  loading="lazy"
                />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="why-choose section section-alt" aria-labelledby="why-title">
        <div className="container">
          <SectionTitle 
            title="Why Guests Love AMUTHAN'S HALL OF FLAVOUR" 
            subtitle="The reasons our patrons return time and again"
          />
          <div className="why-grid" role="list">
            {whyChoose.map((item, index) => (
              <article key={item.title} className="why-card fade-in" style={{ animationDelay: `${index * 0.1}s` }} role="listitem">
                <div className="why-icon" aria-hidden="true">
                  <item.icon size={28} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mission section" aria-labelledby="mission-title">
        <div className="container">
          <div className="mission-card fade-in">
            <div className="mission-content">
              <h2 id="mission-title">Our Mission & Vision</h2>
              <div className="mission-grid">
                <div className="mission-item">
                  <h3>Mission</h3>
                  <p>
                    To create unforgettable dining experiences through exceptional cuisine, 
                    genuine hospitality, and an unwavering commitment to quality. We strive to 
                    be the benchmark for fine dining in India.
                  </p>
                </div>
                <div className="mission-item">
                  <h3>Vision</h3>
                  <p>
                    To become India's most loved restaurant brand, celebrated for culinary innovation, 
                    sustainable practices, and the ability to turn every meal into a cherished memory 
                    for our guests.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section section section-alt" aria-labelledby="cta-title">
        <div className="container">
          <div className="cta-card fade-in">
            <div className="cta-content">
              <h2 id="cta-title">Experience AMUTHAN'S HALL OF FLAVOUR Today</h2>
              <p>Reserve your table or explore our menu to begin your culinary journey with us.</p>
            </div>
            <div className="cta-buttons">
              <Link to="/reservation" className="btn btn-primary btn-lg">
                Reserve a Table
              </Link>
              <Link to="/menu" className="btn btn-outline-white btn-lg">
                View Menu
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}