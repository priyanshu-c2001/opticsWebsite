import { createContext, useContext, useState } from 'react';

const WishlistContext = createContext();

export const useWishlist = () => useContext(WishlistContext);

export const WishlistProvider = ({ children }) => {
  const [items, setItems] = useState([]);

  const addItem = (product) => {
    setItems((prev) => {
      if (prev.find((i) => i.id === product.id && i.category === product.category)) return prev;
      return [...prev, product];
    });
  };

  const removeItem = (id, category) => {
    setItems((prev) => prev.filter((i) => !(i.id === id && i.category === category)));
  };

  const toggleItem = (product) => {
    if (isWished(product.id, product.category)) {
      removeItem(product.id, product.category);
    } else {
      addItem(product);
    }
  };

  const isWished = (id, category) => items.some((i) => i.id === id && i.category === category);

  const totalItems = items.length;

  return (
    <WishlistContext.Provider value={{ items, addItem, removeItem, toggleItem, isWished, totalItems }}>
      {children}
    </WishlistContext.Provider>
  );
};
