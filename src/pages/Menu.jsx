import { useState, useMemo } from 'react';
import { Search, Filter, X, ChevronDown } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import FoodCard from '../components/FoodCard';
import Button from '../components/Button';
import { menuItems, menuCategories, getItemsByCategory, searchItems } from '../data/menuData';
import './Menu.css';

export default function Menu() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [showFilters, setShowFilters] = useState(false);

  const filteredItems = useMemo(() => {
    let items = menuItems;
    
    if (activeCategory !== 'All') {
      items = getItemsByCategory(activeCategory);
    }
    
    if (searchQuery.trim()) {
      items = searchItems(searchQuery);
      if (activeCategory !== 'All') {
        items = items.filter(item => item.category === activeCategory);
      }
    }
    
    return items;
  }, [searchQuery, activeCategory]);

  const clearFilters = () => {
    setSearchQuery('');
    setActiveCategory('All');
  };

  const hasActiveFilters = searchQuery.trim() || activeCategory !== 'All';

  return (
    <div className="menu-page">
      <section className="page-header" aria-labelledby="menu-title">
        <div className="container">
          <div className="page-header-content">
            <SectionTitle 
              title="Our Menu" 
              subtitle="Discover our curated selection of culinary delights, crafted with passion"
              alignment="left"
            />
            <div className="header-actions">
              <Button 
                variant="secondary" 
                leftIcon={<Filter size={18} aria-hidden="true" />}
                onClick={() => setShowFilters(!showFilters)}
                aria-expanded={showFilters}
                aria-controls="filter-panel"
              >
                Filters
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="menu-section section" aria-label="Menu items">
        <div className="container">
          <div className="menu-toolbar" id="filter-panel" aria-hidden={!showFilters}>
            <div className="search-box">
              <label htmlFor="menu-search" className="visually-hidden">Search menu items</label>
              <div className="search-input-wrapper">
                <Search size={20} aria-hidden="true" />
                <input
                  type="search"
                  id="menu-search"
                  placeholder="Search dishes, ingredients, categories..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoComplete="off"
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="search-clear"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                  >
                    <X size={18} aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            <div className="category-filters" role="tablist" aria-label="Food categories">
              {menuCategories.map((category) => (
                <button
                  key={category}
                  role="tab"
                  aria-selected={activeCategory === category}
                  aria-controls={`panel-${category}`}
                  id={`tab-${category}`}
                  className={`category-btn ${activeCategory === category ? 'active' : ''}`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            {hasActiveFilters && (
              <Button 
                variant="ghost" 
                size="sm"
                leftIcon={<X size={16} aria-hidden="true" />}
                onClick={clearFilters}
              >
                Clear Filters
              </Button>
            )}
          </div>

          <div className="menu-results">
            <div className="results-info">
              <p>
                Showing <strong>{filteredItems.length}</strong> of <strong>{menuItems.length}</strong> items
                {activeCategory !== 'All' && <span> in {activeCategory}</span>}
                {searchQuery && <span> matching &ldquo;{searchQuery}&rdquo;</span>}
              </p>
            </div>

            {filteredItems.length > 0 ? (
              <div className="menu-grid" role="list">
                {filteredItems.map((item, index) => (
                  <FoodCard 
                    key={item.id} 
                    item={item} 
                    variant="default"
                    showCategory
                  />
                ))}
              </div>
            ) : (
              <div className="no-results fade-in">
                <Search size={64} aria-hidden="true" />
                <h3>No dishes found</h3>
                <p>Try adjusting your search or filter criteria</p>
                <Button variant="secondary" onClick={clearFilters}>
                  Clear All Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="cta-section section section-alt" aria-labelledby="cta-title">
        <div className="container">
          <div className="cta-card fade-in">
            <div className="cta-content">
              <h2 id="cta-title">Ready to Order?</h2>
              <p>Add your favorites to cart and enjoy a delicious meal delivered to your doorstep.</p>
            </div>
            <Button 
              variant="primary" 
              size="lg"
              rightIcon={<ChevronDown size={20} aria-hidden="true" />}
              onClick={() => document.getElementById('cart').scrollIntoView({ behavior: 'smooth' })}
            >
              View Cart & Checkout
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}