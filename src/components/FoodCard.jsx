import { useState } from 'react';
import { Minus, Plus, Heart, Leaf, Award } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './FoodCard.css';

export default function FoodCard({ 
  item, 
  variant = 'default',
  showCategory = false 
}) {
  const { addToCart, updateQuantity, removeFromCart, getItemQuantity } = useCart();
  const [imageFailed, setImageFailed] = useState(false);
  const qty = getItemQuantity(item.id);
  const inCart = qty > 0;
  const hasImage = !!item.image && !imageFailed;

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(item);
  };

  const handleFavorite = (e) => {
    e.stopPropagation();
  };

  const handleImageError = () => {
    setImageFailed(true);
  };

  const handleIncrease = () => {
    updateQuantity(item.id, qty + 1);
  };

  const handleDecrease = () => {
    if (qty <= 1) {
      removeFromCart(item.id);
    } else {
      updateQuantity(item.id, qty - 1);
    }
  };

  return (
    <article className={`food-card food-card--${variant} ${!hasImage ? 'food-card--no-image' : ''}`} role="listitem">
      {hasImage ? (
        <div className="food-card-image">
          <img 
            src={item.image} 
            alt={item.name} 
            loading="lazy"
            width={400}
            height={300}
            onError={handleImageError}
          />
          <div className="food-card-overlay">
            <button
              className="favorite-btn"
              onClick={handleFavorite}
              aria-label={inCart ? 'Remove from favorites' : 'Add to favorites'}
              aria-pressed={inCart}
            >
              <Heart 
                size={20} 
                aria-hidden="true" 
                className={inCart ? 'filled' : ''}
                strokeWidth={inCart ? '0' : '2'}
              />
            </button>
          </div>
          <div className="food-card-badges">
            {item.isBestseller && (
              <span className="food-badge bestseller" aria-label="Bestseller">
                <Award size={14} aria-hidden="true" />
                Bestseller
              </span>
            )}
            {item.isVeg !== undefined && (
              <span className={`food-badge ${item.isVeg ? 'veg' : 'non-veg'}`} aria-label={item.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}>
                <Leaf size={14} aria-hidden="true" className={item.isVeg ? 'veg-icon' : 'non-veg-icon'} />
                {item.isVeg ? 'Veg' : 'Non-Veg'}
              </span>
            )}
          </div>
          {showCategory && item.category && (
            <span className="food-card-category">{item.category}</span>
          )}
        </div>
      ) : (
        <div className="food-card-header-compact">
          <div className="food-card-badges">
            {item.isBestseller && (
              <span className="food-badge bestseller" aria-label="Bestseller">
                <Award size={14} aria-hidden="true" />
                Bestseller
              </span>
            )}
            {item.isVeg !== undefined && (
              <span className={`food-badge ${item.isVeg ? 'veg' : 'non-veg'}`} aria-label={item.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}>
                <Leaf size={14} aria-hidden="true" className={item.isVeg ? 'veg-icon' : 'non-veg-icon'} />
                {item.isVeg ? 'Veg' : 'Non-Veg'}
              </span>
            )}
          </div>
          {showCategory && item.category && (
            <span className="food-card-category">{item.category}</span>
          )}
          <div className="food-card-header-actions">
            <button
              className="favorite-btn"
              onClick={handleFavorite}
              aria-label={inCart ? 'Remove from favorites' : 'Add to favorites'}
              aria-pressed={inCart}
            >
              <Heart 
                size={20} 
                aria-hidden="true" 
                className={inCart ? 'filled' : ''}
                strokeWidth={inCart ? '0' : '2'}
              />
            </button>
          </div>
        </div>
      )}
      <div className="food-card-content">
        <div className="food-card-header">
          <h3 className="food-card-name">{item.name}</h3>
          <span className="food-card-price">₹{item.price.toLocaleString()}</span>
        </div>
        <p className="food-card-description">{item.description}</p>
        {item.tags && item.tags.length > 0 && (
          <div className="food-card-tags" aria-label="Dish tags">
            {item.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="food-tag">{tag}</span>
            ))}
          </div>
        )}
        <div className="food-card-footer">
          {inCart ? (
            <div className="food-card-qty-controls">
              <button
                className="qty-btn minus"
                onClick={handleDecrease}
                aria-label={`Decrease ${item.name} quantity`}
              >
                <Minus size={18} aria-hidden="true" />
              </button>
              <span className="qty-value" aria-live="polite">{qty}</span>
              <button
                className="qty-btn plus"
                onClick={handleIncrease}
                aria-label={`Increase ${item.name} quantity`}
              >
                <Plus size={18} aria-hidden="true" />
              </button>
            </div>
          ) : (
            <button
              className="add-to-cart-btn"
              onClick={handleAddToCart}
              aria-label={`Add ${item.name} to cart`}
            >
              <Plus size={18} aria-hidden="true" />
              <span>Add to Cart</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
