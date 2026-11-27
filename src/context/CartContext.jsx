import { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';

const CartContext = createContext(null);

const initialState = {
  items: [],
  isLoaded: false,
};

function cartReducer(state, action) {
  switch (action.type) {
    case 'LOAD_CART':
      return {
        ...state,
        items: action.payload,
        isLoaded: true,
      };

    case 'ADD_ITEM': {
      const { item } = action.payload;
      const existingIndex = state.items.findIndex(
        (i) => i.id === item.id && (i.size || 'default') === (item.size || 'default')
      );

      if (existingIndex >= 0) {
        const newItems = [...state.items];
        newItems[existingIndex] = {
          ...newItems[existingIndex],
          quantity: newItems[existingIndex].quantity + (item.quantity || 1),
        };
        return { ...state, items: newItems };
      }

      return {
        ...state,
        items: [...state.items, { ...item, quantity: item.quantity || 1, size: item.size || 'default' }],
      };
    }

    case 'UPDATE_QUANTITY': {
      const { id, quantity, size } = action.payload;
      if (quantity <= 0) {
        return {
          ...state,
          items: state.items.filter((i) => !(i.id === id && (i.size || 'default') === (size || 'default'))),
        };
      }
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === id && (item.size || 'default') === (size || 'default')
            ? { ...item, quantity }
            : item
        ),
      };
    }

    case 'REMOVE_ITEM': {
      const { id, size } = action.payload;
      return {
        ...state,
        items: state.items.filter((i) => !(i.id === id && (i.size || 'default') === (size || 'default'))),
      };
    }

    case 'CLEAR_CART':
      return { ...state, items: [] };

    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  useEffect(() => {
    const savedCart = localStorage.getItem('amuthans-hall-of-flavour-cart');
    if (savedCart) {
      try {
        const parsed = JSON.parse(savedCart);
        if (Array.isArray(parsed)) {
          dispatch({ type: 'LOAD_CART', payload: parsed });
        }
      } catch (e) {
        console.error('Failed to parse cart from localStorage:', e);
        localStorage.removeItem('amuthans-hall-of-flavour-cart');
      }
    } else {
      dispatch({ type: 'LOAD_CART', payload: [] });
    }
  }, []);

  useEffect(() => {
    if (state.isLoaded) {
      localStorage.setItem('amuthans-hall-of-flavour-cart', JSON.stringify(state.items));
    }
  }, [state.items, state.isLoaded]);

  const addToCart = (item) => {
    dispatch({ type: 'ADD_ITEM', payload: { item } });
    showToast(`${item.name} added to cart`, 'success');
  };

  const updateQuantity = (id, quantity, size) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity, size } });
  };

  const removeFromCart = (id, size) => {
    dispatch({ type: 'REMOVE_ITEM', payload: { id, size } });
    showToast('Item removed from cart', 'success');
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  const isInCart = (id, size) => {
    return state.items.some((item) => item.id === id && (item.size || 'default') === (size || 'default'));
  };

  const getItemQuantity = (id, size) => {
    const item = state.items.find((i) => i.id === id && (i.size || 'default') === (size || 'default'));
    return item ? item.quantity : 0;
  };

  const cartTotalQuantity = state.items.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = cartSubtotal > 0 ? 50 : 0;
  const cartTotal = cartSubtotal + deliveryFee;

  const value = {
    cartItems: state.items,
    cartTotalQuantity,
    cartSubtotal,
    deliveryFee,
    cartTotal,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    isInCart,
    getItemQuantity,
    isLoaded: state.isLoaded,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}

function showToast(message, type = 'success') {
  const existingToast = document.querySelector('.toast');
  if (existingToast) {
    existingToast.remove();
  }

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