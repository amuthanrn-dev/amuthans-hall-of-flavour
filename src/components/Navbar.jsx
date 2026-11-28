import { ChevronDown, ShoppingCart, X, Menu } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { cartItems, cartTotalQuantity } = useCart();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/menu', label: 'Menu' },
    { path: '/about', label: 'About' },
    { path: '/reservation', label: 'Reservation' },
    { path: '/cart', label: 'Cart' },
    { path: '/contact', label: 'Contact' },
  ];

  const closeMenus = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className={`navbar ${isScrolled ? 'scrolled' : ''}`} role="banner">
      <nav className="navbar-container container" aria-label="Main navigation">
        <Link to="/" className="navbar-logo" aria-label="AMUTHAN'S HALL OF FLAVOUR Home">
          <span className="logo-icon" aria-hidden="true">
            <img 
              src="/images/Amuthan Luxury Flavours Emblem.png" 
              alt="" 
              width="56" 
              height="56"
              style={{ objectFit: 'contain', borderRadius: '50%' }}
            />
          </span>
          <div className="logo-text">
            <span className="logo-brand">AMUTHAN'S</span>
            <span className="logo-brand">HALL OF FLAVOUR</span>
            <span className="logo-tagline">FINE DINING · SIVAGANGA</span>
          </div>
        </Link>

        <ul className="navbar-links" role="menubar">
          {navLinks.map((link) => (
            <li key={link.path} role="none">
              <Link
                to={link.path}
                className={`navbar-link ${location.pathname === link.path ? 'active' : ''}`}
                role="menuitem"
                onClick={closeMenus}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="navbar-actions">
          <Link to="/cart" className="cart-button" aria-label={`Shopping cart, ${cartTotalQuantity} items`}>
            <ShoppingCart size={22} aria-hidden="true" />
            {cartTotalQuantity > 0 && (
              <span className="cart-count" aria-live="polite">{cartTotalQuantity}</span>
            )}
          </Link>

          <button
            className="mobile-menu-button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMobileMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div className="mobile-menu-overlay" onClick={closeMenus} aria-hidden="true" />
      )}

      <div
        id="mobile-menu"
        className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}
        role="navigation"
        aria-label="Mobile menu"
      >
        <div className="mobile-menu-header">
          <Link
            to="/"
            className="mobile-menu-logo"
            aria-label="AMUTHAN'S HALL OF FLAVOUR Home"
            onClick={closeMenus}
          >
            <span className="logo-icon" aria-hidden="true">
              <img
                src="/images/Amuthan Luxury Flavours Emblem.png"
                alt=""
                width="44"
                height="44"
                style={{ objectFit: 'contain', borderRadius: '50%' }}
              />
            </span>
            <div className="logo-text">
              <span className="logo-brand">AMUTHAN'S</span>
              <span className="logo-brand">HALL OF FLAVOUR</span>
            </div>
          </Link>
          <button
            className="mobile-menu-close"
            onClick={closeMenus}
            aria-label="Close menu"
          >
            <X size={24} aria-hidden="true" />
          </button>
        </div>
        <ul className="mobile-menu-links" role="menubar">
          {navLinks.map((link) => (
            <li key={link.path} role="none">
              <Link
                to={link.path}
                className={`mobile-menu-link ${location.pathname === link.path ? 'active' : ''}`}
                role="menuitem"
                onClick={closeMenus}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}