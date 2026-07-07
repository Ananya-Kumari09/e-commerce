import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Checkout = () => {
const navigate = useNavigate();

const handleSubmit = (e) => {
e.preventDefault();

const user = JSON.parse(
  localStorage.getItem("user")
);

if (!user || !user.loggedIn) {
  alert("Please login first 🔐");
  navigate("/login");
  return;
}

alert("Order placed successfully 🚀");

navigate("/");

};

return (
<>
<Navbar />

  <div className="checkout-page">

    <h1>Checkout</h1>

    <form
      className="checkout-form"
      onSubmit={handleSubmit}
    >

      <input
        type="text"
        placeholder="Full Name"
        required
      />

      <input
        type="email"
        placeholder="Email Address"
        required
      />

      <input
        type="text"
        placeholder="Phone Number"
        required
      />

      <input
        type="text"
        placeholder="Shipping Address"
        required
      />

      <input
        type="text"
        placeholder="City"
        required
      />

      <input
        type="text"
        placeholder="Postal Code"
        required
      />

      <button type="submit">
        Place Order
      </button>

    </form>

  </div>

  <Footer />
</>

);
};

export default Checkout;