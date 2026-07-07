import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import ProductGrid from "../components/ProductGrid";
import Footer from "../components/Footer";

import products from "../data/products"; // ✅ ADD THIS

const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />

      {/* ✅ FIXED */}
      <ProductGrid products={products} />

      <Footer />
    </>
  );
};

export default Home;