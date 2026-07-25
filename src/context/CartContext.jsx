import { createContext, useEffect, useState } from "react";

export const CartContext = createContext();

export default function CartProvider({ children }) {
  const SavedItems = localStorage.getItem("cartItems");
  const getData = SavedItems ? JSON.parse(SavedItems) : [];
  const [cartItems, setCartItems] = useState(getData);
  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);
  const addToCard = (course) => {
    setCartItems((prev) => {
      const findItem = prev.find((item) => item.id === course.id);

      if (!findItem) {
        return [...prev, course];
      }

      return prev;
    });
  };
  const removeFromCart = (courseId) => {
    setCartItems((prev) => prev.filter((item) => item.id != courseId));
  };

  return (
    <CartContext.Provider value={{ cartItems, setCartItems, addToCard, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
}
