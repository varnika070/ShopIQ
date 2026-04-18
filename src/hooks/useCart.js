import { useState, useCallback, useMemo } from 'react';

// Using a basic in-memory global state for simplicity in a hackathon, or React Context.
// Since React hooks are self-contained unless shared via Context, we will build a basic store.
let globalCart = [];
let listeners = [];

export const useCart = () => {
  const [cart, setCart] = useState(globalCart);

  const notify = () => {
    listeners.forEach(l => l(globalCart));
  };

  useMemo(() => {
    const handleUpdate = (newCart) => setCart([...newCart]);
    listeners.push(handleUpdate);
    return () => {
      listeners = listeners.filter(l => l !== handleUpdate);
    };
  }, []);

  const addToCart = useCallback((product) => {
    const existing = globalCart.find(p => p.id === product.id);
    if (existing) {
      globalCart = globalCart.map(p => p.id === product.id ? { ...p, quantity: (p.quantity || 1) + 1 } : p);
    } else {
      globalCart = [...globalCart, { ...product, quantity: 1 }];
    }
    notify();
  }, []);

  const removeFromCart = useCallback((productId) => {
    globalCart = globalCart.filter(item => item.id !== productId);
    notify();
  }, []);

  const clearCart = useCallback(() => {
    globalCart = [];
    notify();
  }, []);

  const total = globalCart.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);

  return { cart, addToCart, removeFromCart, clearCart, total };
};
