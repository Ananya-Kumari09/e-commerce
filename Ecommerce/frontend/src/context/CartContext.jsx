import toast from "react-hot-toast";
import { createContext, useState } from "react";

export const CartContext = createContext();

const CartProvider = ({ children }) => {

  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {

    toast.success("Added To Cart");
    setCartItems((prev) => {

      const existingItem =
        prev.find(
          (item) => item.id === product.id
        );

      if (existingItem) {

        return prev.map((item) =>

          item.id === product.id

            ? {
                ...item,
                quantity:
                  (item.quantity || 1) + 1
              }

            : item

        );

      }

      return [

        ...prev,

        {
          ...product,
          quantity: 1
        }

      ];

    });

  };

  return (

    <CartContext.Provider
      value={{
        cartItems,
        setCartItems,
        addToCart
      }}
    >

      {children}

    </CartContext.Provider>

  );
};

export default CartProvider;