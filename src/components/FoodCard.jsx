import { Plus, Heart, Leaf, Award } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './FoodCard.css';

export default function FoodCard({ 
  item, 
  variant = 'default',
  showCategory = false 
}) {
  const { addToCart, isInCart } = useCart();
  const inCart = isInCart(item.id);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(item);
  };

  const handleFavorite = (e) => {
    e.stopPropagation();
    // Toggle favorite - could be implemented with context
  };

  return (
    <article className={`food-card food-card--${variant}`} role="listitem">
      <div className="food-card-image">
        <img 
          src={item.image} 
          alt={item.name} 
          loading="lazy"
          width={400}
          height={300}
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
          <button
            className={`add-to-cart-btn ${inCart ? 'in-cart' : ''}`}
            onClick={handleAddToCart}
            aria-label={inCart ? `${item.name} added to cart` : `Add ${item.name} to cart - ₹${item.price.toLocaleString()}`}
            disabled={inCart}
          >
            <Plus size={18} aria-hidden="true" />
            <span>{inCart ? 'Added' : 'Add to Cart'}</span>
          </button>
        </div>
      </div>
    </article>
  );
}