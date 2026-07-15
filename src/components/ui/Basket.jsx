/** @format */
import { useContext } from "react";
import { FaCartShopping } from "react-icons/fa6";
import { CartContext } from "../../context/CartContext";

export default function Basket() {
  const { cartItems } = useContext(CartContext);

  return (
    <button type="button" className="relative" aria-label="Shopping cart">
      <FaCartShopping />
      <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
        {cartItems.length}
      </span>
    </button>
  );
}
