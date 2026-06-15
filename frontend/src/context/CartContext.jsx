import React, { createContext, useContext, useReducer, useEffect } from 'react';

const CartContext = createContext();

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existingItemIndex = state.items.findIndex(item => item.name === action.payload.name);
      if (existingItemIndex >= 0) {
        const updatedItems = [...state.items];
        updatedItems[existingItemIndex].qty += 1;
        return { ...state, items: updatedItems };
      }
      return { ...state, items: [...state.items, { ...action.payload, qty: 1 }] };
    }
    case 'REMOVE_FROM_CART':
      return { ...state, items: state.items.filter(item => item.name !== action.payload.name) };
    case 'INCREASE_QTY': {
      const updatedItems = state.items.map(item => 
        item.name === action.payload.name ? { ...item, qty: item.qty + 1 } : item
      );
      return { ...state, items: updatedItems };
    }
    case 'DECREASE_QTY': {
      const updatedItems = state.items.map(item => 
        item.name === action.payload.name && item.qty > 1 ? { ...item, qty: item.qty - 1 } : item
      );
      return { ...state, items: updatedItems };
    }
    case 'CLEAR_CART':
      return { ...state, items: [] };
    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  const getInitialCart = () => {
    try {
      const stored = localStorage.getItem('sfc_cart');
      if (stored && stored !== 'undefined') {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.error('Invalid cart in localStorage');
      localStorage.removeItem('sfc_cart');
    }
    return [];
  };

  const initialState = {
    items: getInitialCart()
  };

  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('sfc_cart', JSON.stringify(state.items));
  }, [state.items]);

  // Derived state
  const cartTotalAmount = state.items.reduce((acc, item) => acc + (item.price * item.qty), 0);
  const cartTotalItems = state.items.reduce((acc, item) => acc + item.qty, 0);

  return (
    <CartContext.Provider value={{ state, dispatch, cartTotalAmount, cartTotalItems }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
