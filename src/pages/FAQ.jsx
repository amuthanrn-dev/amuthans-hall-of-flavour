import { useState, useMemo } from 'react';
import { ChevronDown, Search, X, Filter, Utensils, ShoppingCart, Calendar, Truck, CreditCard, RotateCcw, Mail, HelpCircle } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import './FAQ.css';

const faqCategories = [
  {
    id: 'general',
    label: 'General Questions',
    icon: HelpCircle,
    items: [
      {
        question: 'What type of restaurant is AMUTHAN\'S HALL OF FLAVOUR?',
        answer: 'AMUTHAN\'S HALL OF FLAVOUR is a fine dining restaurant in Sivaganga, Tamil Nadu, offering a curated blend of modern Indian cuisine, European fusion dishes, wood-fired pizzas, and artisanal desserts. We focus on premium ingredients, masterful technique, and an elegant dining atmosphere.'
      },
      {
        question: 'Where can I find the complete menu?',
        answer: 'Our full menu is available on the Menu page of this website. You can browse by category (Starters, Soups, Indian Main Course, Rice & Biryani, Breads, Pizza & Pasta, Desserts, Beverages) and filter by dietary preferences such as vegetarian, vegan, or gluten-free options.'
      },
      {
        question: 'What are your opening hours?',
        answer: 'We are open Monday through Sunday from 11:00 AM to 11:00 PM. Last orders are taken 30 minutes before closing. Hours may vary on public holidays — please check our social media or call ahead for holiday schedules.'
      },
      {
        question: 'Where are you located?',
        answer: 'AMUTHAN\'S HALL OF FLAVOUR is located at 96, SH 33, Near Sivagangai Bus Stand, Aranmanai Vaasal, Sivaganga, Tamil Nadu 630561. We are easily accessible from the main road with ample parking available.'
      },
      {
        question: 'Do you offer vegetarian and vegan options?',
        answer: 'Yes, our menu features a wide selection of vegetarian dishes, and we offer several vegan options as well. Each dish is clearly tagged. Our chefs are happy to accommodate dietary preferences — please inform your server or mention it when placing an online order.'
      },
      {
        question: 'Is there a dress code?',
        answer: 'We maintain a smart casual atmosphere. While there is no strict dress code, we recommend avoiding beachwear, athletic wear, and flip-flops for the best dining experience.'
      },
      {
        question: 'Can I customise my food?',
        answer: 'Yes, we accommodate reasonable customisation requests such as spice level adjustments, ingredient omissions for allergies, and cooking preferences. Please discuss with your server when dining in, or use the special instructions field when ordering online.'
      }
    ]
  },
  {
    id: 'menu',
    label: 'Menu and Food',
    icon: Utensils,
    items: [
      {
        question: 'Are your ingredients locally sourced?',
        answer: 'We prioritize sourcing from local farms and trusted suppliers. Our seasonal produce, dairy, and meats come from regional partners whenever possible, supporting sustainable and ethical food practices.'
      },
      {
        question: 'Do you have a children\'s menu?',
        answer: 'Yes, we offer a children\'s menu with smaller portions of popular dishes. Please ask your server or check the menu for available options.'
      },
      {
        question: 'How do you handle food allergies?',
        answer: 'Our kitchen team takes allergen safety seriously. Please inform us of any allergies when ordering. While we take precautions and use separate preparation areas where possible, our kitchen handles common allergens (nuts, dairy, gluten, shellfish) so cross-contamination is possible. We cannot guarantee a completely allergen-free environment.'
      },
      {
        question: 'Are menu prices inclusive of taxes?',
        answer: 'Yes, all prices displayed on our menu are in Indian Rupees (₹) and include applicable taxes unless stated otherwise. A 10% service charge applies to dine-in bills only.'
      },
      {
        question: 'Do menu items change seasonally?',
        answer: 'Yes, we introduce seasonal specials and tasting menus throughout the year to showcase the best available ingredients. Our core menu remains consistent, but seasonal offerings rotate quarterly.'
      }
    ]
  },
  {
    id: 'orders',
    label: 'Orders and Cart',
    icon: ShoppingCart,
    items: [
      {
        question: 'How do I add dishes to my cart?',
        answer: 'Browse the Menu page, select your desired dishes, choose portion size or variants if applicable, and click "Add to Cart". The item will appear in your cart sidebar, accessible via the cart icon in the navigation bar.'
      },
      {
        question: 'Can I change quantities or remove items?',
        answer: 'Yes. Open the cart sidebar by clicking the cart icon. Use the "+" and "-" buttons to adjust quantities, or click the trash icon to remove an item entirely. Changes update your order total instantly.'
      },
      {
        question: 'Is there a minimum order value?',
        answer: 'For dine-in and takeaway, there is no minimum. For delivery, a minimum order value may apply depending on your location — this will be shown during checkout.'
      },
      {
        question: 'Can I save my cart for later?',
        answer: 'Your cart is saved in your browser\'s local storage, so items will persist if you close the tab or return later (on the same device and browser). Clearing browser data will remove saved cart items.'
      },
      {
        question: 'How do I apply a promo code or discount?',
        answer: 'If you have a valid promotional code, you can enter it at checkout in the "Promo Code" field. The discount will be applied to your order total before payment.'
      }
    ]
  },
  {
    id: 'reservations',
    label: 'Reservations',
    icon: Calendar,
    items: [
      {
        question: 'How do I make a reservation?',
        answer: 'You can reserve a table through our online reservation system on the Reservation page, by calling us at +91 22 1234 5678, or by emailing reservations@amuthans-hall-of-flavour.example.com. We recommend booking in advance, especially for weekends.'
      },
      {
        question: 'How far in advance can I book?',
        answer: 'Reservations can be made up to 3 months in advance. For same-day availability, please call us directly.'
      },
      {
        question: 'What is your cancellation policy?',
        answer: 'We kindly ask that you cancel or modify your reservation at least 4 hours before your booked time. This allows us to offer the table to other guests. No-shows may affect future booking privileges.'
      },
      {
        question: 'Can I book for large groups or private events?',
        answer: 'Yes! We welcome group bookings and private dining events. For parties of 8 or more, please contact us directly at +91 22 1234 5678 or email reservations@amuthans-hall-of-flavour.example.com to discuss custom menus and arrangements.'
      },
      {
        question: 'What happens if I\'m late for my reservation?',
        answer: 'Tables are held for 15 minutes past the reserved time. If you\'re running late, please call us so we can accommodate you. After 15 minutes, the table may be released to waiting guests.'
      }
    ]
  },
  {
    id: 'delivery',
    label: 'Delivery',
    icon: Truck,
    items: [
      {
        question: 'Do you offer delivery?',
        answer: 'Yes, we offer delivery within our service area. You can place orders through our website Menu page or by calling the restaurant. Delivery availability and charges depend on your location.'
      },
      {
        question: 'What is the delivery radius?',
        answer: 'Our delivery radius is configured per location. Please enter your address at checkout to check if delivery is available to your area, or call us at +91 22 1234 5678 for details.'
      },
      {
        question: 'Is delivery free?',
        answer: 'Free delivery is available on orders above a certain threshold (typically ₹1,000). For orders below this amount, a delivery fee applies based on distance. The exact amount will be shown at checkout before you confirm your order.'
      },
      {
        question: 'How long does delivery take?',
        answer: 'Estimated delivery times are shown at checkout and typically range from 30-60 minutes depending on distance, traffic, and order volume. These are estimates — delays may occur during peak hours or adverse weather.'
      },
      {
        question: 'Can I track my delivery order?',
        answer: 'Order tracking is not currently available on this demo website. For real-time updates, please call the restaurant directly at +91 22 1234 5678 after placing your order.'
      }
    ]
  },
  {
    id: 'payments',
    label: 'Payments',
    icon: CreditCard,
    items: [
      {
        question: 'What payment methods are accepted?',
        answer: 'We accept cash, all major credit and debit cards (Visa, Mastercard, RuPay, American Express), UPI, and digital wallets (Paytm, Google Pay, PhonePe) for both dine-in and online orders.'
      },
      {
        question: 'Is online payment secure?',
        answer: 'Payments are processed via PCI-DSS compliant third-party payment providers. We do not store full card details on our systems. This is a demo website — no actual payments are processed.'
      },
      {
        question: 'Is there a service charge?',
        answer: 'A standard 10% service charge applies to dine-in bills. This is distributed among our service team. For takeaway and delivery orders, no service charge is added.'
      },
      {
        question: 'Can I pay on delivery?',
        answer: 'Yes, cash on delivery is available for delivery orders within our service area. Card and digital wallet payments can also be made online at checkout.'
      },
      {
        question: 'Do you offer gift vouchers?',
        answer: 'Yes, gift vouchers are available for purchase at the restaurant or by contacting us. They make excellent gifts for food lovers and can be redeemed for any dining experience.'
      }
    ]
  },
  {
    id: 'cancellations',
    label: 'Cancellations and Refunds',
    icon: RotateCcw,
    items: [
      {
        question: 'Can I cancel my order?',
        answer: 'Orders can be cancelled within 10 minutes of placement if not yet prepared. For dine-in reservations, please cancel at least 4 hours in advance. Contact us immediately at +91 22 1234 5678 to request a cancellation.'
      },
      {
        question: 'What if there\'s an issue with my order?',
        answer: 'If there is an issue with your order (incorrect items, quality concerns, missing items), please contact us within 2 hours of delivery or during your visit. We will assess each case individually and work to resolve it promptly.'
      },
      {
        question: 'How do refunds work?',
        answer: 'Approved refunds are issued to the original payment method within 5-7 business days. For cash on delivery orders, refunds may be processed as store credit or via bank transfer. This is a demo website — no actual payments or refunds are processed.'
      },
      {
        question: 'Can I modify my order after placing it?',
        answer: 'Modifications may be possible if the order hasn\'t entered preparation. Call us immediately at +91 22 1234 5678. Online modification is not currently supported after checkout.'
      }
    ]
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState(null);
  const [expandedCategories, setExpandedCategories] = useState({});

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const toggleCategory = (categoryId) => {
    setExpandedCategories(prev => ({
      ...prev,
      [categoryId]: !prev[categoryId]
    }));
  };

  const clearSearch = () => {
    setSearchQuery('');
    setActiveCategory(null);
  };

  const filteredFAQs = useMemo(() => {
    let result = faqCategories;

    if (activeCategory) {
      result = result.filter(cat => cat.id === activeCategory);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.map(category => ({
        ...category,
        items: category.items.filter(item =>
          item.question.toLowerCase().includes(query) ||
          item.answer.toLowerCase().includes(query)
        )
      })).filter(category => category.items.length > 0);
    }

    return result;
  }, [searchQuery, activeCategory]);

  const hasResults = filteredFAQs.some(cat => cat.items.length > 0);

  return (
    <div className="faq-page">
      <section className="page-header" aria-labelledby="faq-title">
        <div className="container">
          <SectionTitle
            title="Frequently Asked Questions"
            subtitle="Quick answers to common queries about dining with us"
            alignment="center"
          />
        </div>
      </section>

      <section className="faq-section section" aria-label="Frequently asked questions">
        <div className="container">
          <div className="faq-toolbar">
            <div className="search-box">
              <label htmlFor="faq-search" className="visually-hidden">Search FAQs</label>
              <div className="search-input-wrapper">
                <Search size={20} aria-hidden="true" />
                <input
                  id="faq-search"
                  type="search"
                  placeholder="Search questions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="search-input"
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="search-clear"
                    onClick={clearSearch}
                    aria-label="Clear search"
                  >
                    <X size={18} aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            <div className="category-filters" role="group" aria-label="Filter by category">
              {faqCategories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  className={`category-btn ${activeCategory === category.id ? 'active' : ''}`}
                  onClick={() => setActiveCategory(activeCategory === category.id ? null : category.id)}
                  aria-pressed={activeCategory === category.id}
                >
                  <category.icon size={16} aria-hidden="true" />
                  {category.label}
                </button>
              ))}
              {(searchQuery || activeCategory) && (
                <button
                  type="button"
                  className="category-btn clear-filters"
                  onClick={clearSearch}
                >
                  <RotateCcw size={16} aria-hidden="true" />
                  Clear Filters
                </button>
              )}
            </div>
          </div>

          <div className="faq-results-info">
            {searchQuery && (
              <p>
                {hasResults
                  ? `Found results for "<strong>${searchQuery}</strong>"`
                  : `No results found for "<strong>${searchQuery}</strong>"`}
              </p>
            )}
            {activeCategory && !searchQuery && (
              <p>Showing: <strong>{faqCategories.find(c => c.id === activeCategory)?.label}</strong></p>
            )}
          </div>

          <div className="faq-grid">
            {hasResults ? (
              filteredFAQs.map((category, catIndex) => (
                <div key={category.id} className="faq-category fade-in" style={{ animationDelay: `${catIndex * 0.1}s` }}>
                  <div className="faq-category-header">
                    <h3 className="faq-category-title">
                      <category.icon size={22} aria-hidden="true" />
                      {category.label}
                    </h3>
                    <button
                      type="button"
                      className="category-expand-btn"
                      onClick={() => toggleCategory(category.id)}
                      aria-expanded={expandedCategories[category.id] !== false}
                      aria-controls={`category-${category.id}`}
                    >
                      <ChevronDown size={18} aria-hidden="true" className={expandedCategories[category.id] !== false ? 'open' : ''} />
                    </button>
                  </div>
                  <div
                    id={`category-${category.id}`}
                    className="faq-accordion"
                    style={{ display: expandedCategories[category.id] !== false ? 'block' : 'none' }}
                  >
                    {category.items.map((faq, faqIndex) => {
                      const uniqueKey = `${category.id}-${faqIndex}`;
                      return (
                        <details key={uniqueKey} className="faq-item">
                          <summary
                            className="faq-question"
                            onClick={(e) => {
                              e.preventDefault();
                              toggleFAQ(uniqueKey);
                            }}
                            aria-expanded={openIndex === uniqueKey}
                            aria-controls={`faq-answer-${uniqueKey}`}
                          >
                            <span className="faq-question-text">{faq.question}</span>
                            <ChevronDown
                              size={20}
                              aria-hidden="true"
                              className={`faq-icon ${openIndex === uniqueKey ? 'open' : ''}`}
                            />
                          </summary>
                          <div
                            id={`faq-answer-${uniqueKey}`}
                            className="faq-answer"
                            role="region"
                            aria-label={`Answer to: ${faq.question}`}
                          >
                            <p>{faq.answer}</p>
                          </div>
                        </details>
                      );
                    })}
                  </div>
                </div>
              ))
            ) : (
              <div className="no-results">
                <HelpCircle size={64} aria-hidden="true" />
                <h3>No Questions Found</h3>
                <p>
                  {searchQuery
                    ? `No FAQs match your search for "${searchQuery}". Try different keywords or browse categories.`
                    : 'No FAQs available in this category.'}
                </p>
                <button type="button" className="btn btn-secondary" onClick={clearSearch}>
                  <RotateCcw size={18} aria-hidden="true" />
                  Clear Filters
                </button>
              </div>
            )}
          </div>

          <div className="faq-cta fade-in">
            <p>Still have questions? We'd love to help.</p>
            <a href="/contact" className="btn btn-primary btn-lg">
              Contact Us
              <Mail size={20} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}