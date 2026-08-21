import React, { createContext, useContext, useEffect, useState, useMemo } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    const raw = localStorage.getItem("vicam_cart");
    return raw ? JSON.parse(raw) : [];
  });

  function persist(next) {
    setItems(next);
    localStorage.setItem("vicam_cart", JSON.stringify(next));
  }

  function addToCart(product, size = "M", quantity = 1) {
    const key = `${product.id}-${size}`;
    const existing = items.find((i) => i.key === key);
    const next = existing
      ? items.map((i) => i.key === key ? { ...i, quantity: i.quantity + quantity } : i)
      : [...items, { key, product, size, quantity }];
    persist(next);
  }

  function updateQuantity(key, quantity) {
    if (quantity <= 0) return removeItem(key);
    persist(items.map((i) => i.key === key ? { ...i, quantity } : i));
  }

  function removeItem(key) {
    persist(items.filter((i) => i.key !== key));
  }

  function clearCart() {
    persist([]);
  }

  const total = useMemo(() => items.reduce((sum, i) => sum + i.product.price * i.quantity, 0), [items]);
  const count = useMemo(() => items.reduce((sum, i) => sum + i.quantity, 0), [items]);

  return (
    <CartContext.Provider value={{ items, total, count, addToCart, updateQuantity, removeItem, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
