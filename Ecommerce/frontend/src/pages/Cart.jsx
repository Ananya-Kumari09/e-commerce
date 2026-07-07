import { useContext } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import { CartContext } from "../context/CartContext";

const Cart = () => {

const navigate = useNavigate();

const {
cartItems,
setCartItems
} = useContext(CartContext);

const handleCheckout = () => {

const user = JSON.parse(
  localStorage.getItem("user")
);

if (!user || !user.loggedIn) {

  alert("Please Login or Register First 🔐");

  navigate("/login");

  return;
}

navigate("/checkout");

};

const increaseQuantity = (id) => {

const updatedCart =
  cartItems.map((item) =>

    item.id === id

      ? {
          ...item,
          quantity: (item.quantity || 1) + 1
        }

      : item

  );

setCartItems(updatedCart);

};

const decreaseQuantity = (id) => {

const updatedCart =
  cartItems
    .map((item) =>

      item.id === id

        ? {
            ...item,
            quantity: (item.quantity || 1) - 1
          }

        : item

    )
    .filter((item) => item.quantity > 0);

setCartItems(updatedCart);

};

const totalPrice = cartItems.reduce(

(total, item) =>

  total +
  Number(item.price.replace("$", "")) *
  (item.quantity || 1),

0

);

return (

<>

  <Navbar />

  <div className="cart-page">

    <h1>
      Shopping Cart
    </h1>

    {
      cartItems.length === 0 ? (

        <h2 className="empty-cart">
          Your cart is empty.
        </h2>

      ) : (

        <div className="cart-items">

          {
            cartItems.map((item) => (

              <div
                className="cart-item"
                key={item.id}
              >

                <img
                  src={item.image}
                  alt=""
                />

                <div className="cart-details">

                  <h3>
                    {item.title}
                  </h3>

                  <p>
                    {item.price}
                  </p>

                  <div className="quantity-box">

                    <button
                      onClick={() =>
                        decreaseQuantity(item.id)
                      }
                    >
                      -
                    </button>

                    <span>
                      {item.quantity || 1}
                    </span>

                    <button
                      onClick={() =>
                        increaseQuantity(item.id)
                      }
                    >
                      +
                    </button>

                  </div>

                </div>

              </div>

            ))
          }

          <div className="cart-total">

            <h2>
              Total: ${totalPrice}
            </h2>

            <button
              onClick={handleCheckout}
            >
              Proceed To Checkout
            </button>

          </div>

        </div>

      )
    }

  </div>

  <Footer />

</>

);
};

export default Cart;