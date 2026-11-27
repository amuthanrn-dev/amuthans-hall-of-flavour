import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { Plus, Minus, Trash2, ShoppingCart, ArrowLeft, Truck, CreditCard } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import Button from '../components/Button';
import './Cart.css';

export default function Cart() {
  const { cartItems, cartSubtotal, deliveryFee, cartTotal, updateQuantity, removeFromCart, clearCart, cartTotalQuantity } = useCart();

  const handleQuantityChange = (id, quantity, size) => {
    updateQuantity(id, quantity, size);
  };

  const handleRemove = (id, size) => {
    removeFromCart(id, size);
  };

  const formatPrice = (price) => `₹${price.toLocaleString()}`;

  if (cartItems.length === 0) {
    return (
      <div className="cart-page empty">
        <section className="page-header" aria-labelledby="cart-title">
          <div className="container">
            <SectionTitle 
              title="Your Cart" 
              subtitle="Your cart is currently empty"
              alignment="center"
            />
          </div>
        </section>

        <section className="cart-empty-section section" aria-label="Empty cart">
          <div className="container">
            <div className="empty-cart fade-in">
              <div className="empty-icon" aria-hidden="true">
                <ShoppingCart size={80} />
              </div>
              <h2>Your Cart is Empty</h2>
              <p>Looks like you haven't added any delicious dishes yet.</p>
              <Link to="/menu" className="btn btn-primary btn-lg mt-4">
                <ArrowLeft size={20} aria-hidden="true" />
                Continue Shopping
              </Link>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <section className="page-header" aria-labelledby="cart-title">
        <div className="container">
          <SectionTitle 
            title="Your Cart" 
            subtitle={`${cartTotalQuantity} ${cartTotalQuantity === 1 ? 'item' : 'items'} in your cart`}
            alignment="left"
          />
        </div>
      </section>

      <section className="cart-section section" aria-label="Cart items and summary">
        <div className="container">
          <div className="cart-grid">
            <div className="cart-items-wrapper fade-in">
              <div className="cart-items-header">
                <h3>Order Items</h3>
                <button 
                  type="button" 
                  className="clear-cart-btn"
                  onClick={clearCart}
                  aria-label="Clear all items from cart"
                >
                  <Trash2 size={16} aria-hidden="true" />
                  Clear Cart
                </button>
              </div>

              <ul className="cart-items-list" role="list">
                {cartItems.map((item) => (
                  <li key={`${item.id}-${item.size || 'default'}`} className="cart-item">
                    <div className="cart-item-image">
                      <img src={item.image} alt="" loading="lazy" />
                    </div>
                    <div className="cart-item-details">
                      <h4 className="cart-item-name">{item.name}</h4>
                      {item.size && <span className="cart-item-size">Size: {item.size}</span>}
                      <p className="cart-item-price">{formatPrice(item.price)}</p>
                    </div>
                    <div className="cart-item-quantity">
                      <button
                        className="qty-btn"
                        onClick={() => handleQuantityChange(item.id, item.quantity - 1, item.size)}
                        aria-label="Decrease quantity"
                        disabled={item.quantity <= 1}
                      >
                        <Minus size={18} aria-hidden="true" />
                      </button>
                      <span className="qty-value" aria-live="polite">{item.quantity}</span>
                      <button
                        className="qty-btn"
                        onClick={() => handleQuantityChange(item.id, item.quantity + 1, item.size)}
                        aria-label="Increase quantity"
                      >
                        <Plus size={18} aria-hidden="true" />
                      </button>
                    </div>
                    <div className="cart-item-total">
                      {formatPrice(item.price * item.quantity)}
                    </div>
                    <button
                      className="cart-item-remove"
                      onClick={() => handleRemove(item.id, item.size)}
                      aria-label={`Remove ${item.name} from cart`}
                    >
                      <Trash2 size={20} aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="cart-summary-wrapper fade-in stagger-1">
              <aside className="cart-summary" aria-labelledby="summary-title">
                <h2 id="summary-title">Order Summary</h2>
                
                <dl className="summary-list">
                  <div className="summary-row">
                    <dt>Subtotal ({cartTotalQuantity} items)</dt>
                    <dd>{formatPrice(cartSubtotal)}</dd>
                  </div>
                  <div className="summary-row">
                    <dt>Delivery Fee</dt>
                    <dd>
                      <span className="delivery-info">
                        <Truck size={16} aria-hidden="true" />
                        {formatPrice(deliveryFee)}
                      </span>
                    </dd>
                  </div>
                  {cartSubtotal >= 1000 && (
                    <div className="summary-row discount">
                      <dt>Free Delivery Applied</dt>
                      <dd>-{formatPrice(deliveryFee)}</dd>
                    </div>
                  )}
                </dl>

                <div className="summary-divider" aria-hidden="true"></div>

                <div className="summary-row total">
                  <dt>Total</dt>
                  <dd>{formatPrice(cartSubtotal >= 1000 ? cartSubtotal : cartTotal)}</dd>
                </div>

                <p className="delivery-note">
                  <Truck size={16} aria-hidden="true" />
                  {cartSubtotal >= 1000 ? 'Free delivery on orders above ₹1,000' : `Add ₹${(1000 - cartSubtotal).toLocaleString()} more for free delivery`}
                </p>

                <Link to="/checkout" className="btn btn-primary btn-lg btn-full">
                  <CreditCard size={20} aria-hidden="true" />
                  Proceed to Checkout
                </Link>

                <Link to="/menu" className="btn btn-secondary btn-full">
                  <ArrowLeft size={20} aria-hidden="true" />
                  Continue Shopping
                </Link>

                <p className="secure-note">
                  <span className="secure-icon" aria-hidden="true">🔒</span>
                  Secure checkout • Multiple payment options • Easy returns
                </p>
              </aside>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}