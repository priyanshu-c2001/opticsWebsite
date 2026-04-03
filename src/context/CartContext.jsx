import { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const addItem = (product, qty = 1) => {
    setItems((prev) => {
      const exists = prev.find((i) => i.id === product.id && i.category === product.category);
      if (exists) {
        return prev.map((i) =>
          i.id === product.id && i.category === product.category
            ? { ...i, qty: i.qty + qty }
            : i
        );
      }
      return [...prev, { ...product, qty }];
    });
    setSidebarOpen(true);
  };

  const removeItem = (id, category) => {
    setItems((prev) => prev.filter((i) => !(i.id === id && i.category === category)));
  };

  const updateQty = (id, category, qty) => {
    if (qty < 1) return removeItem(id, category);
    setItems((prev) =>
      prev.map((i) =>
        i.id === id && i.category === category ? { ...i, qty } : i
      )
    );
  };

  const clearCart = () => setItems([]);

  const totalItems = items.reduce((s, i) => s + i.qty, 0);
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, updateQty, clearCart, totalItems, subtotal, sidebarOpen, setSidebarOpen }}>
      {children}
    </CartContext.Provider>
  );
};
