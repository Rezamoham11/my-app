import { createContext, useState } from "react";

export const CartContext = createContext();

export default function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  const addToCard = (course) => {
    setCartItems((prev) => {
      const findItem = prev.find((item) => item.id === course.id);

      if (!findItem) {
        return [...prev, course];
      }

      return prev;
    });
  };

  return (
    <CartContext.Provider value={{ cartItems, setCartItems, addToCard }}>
      {children}
    </CartContext.Provider>
  );
}