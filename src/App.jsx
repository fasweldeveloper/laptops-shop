
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import './App.css'

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Laptops from "./pages/Laptops";
import ProductDetails from "./pages/ProductDetails";
import Brands from "./pages/Brands";
import Accessories from "./pages/Accessories";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/laptops" element={<Laptops />} />

        <Route path="/product-details" element={<ProductDetails />} />

        <Route path="/brands" element={<Brands />} />

        <Route path="/accessories" element={<Accessories />} />

        <Route path="/about" element={<About />} />

        <Route path="/contact" element={<Contact />} />

        <Route path="/cart" element={<Cart />} />

        <Route path="/checkout" element={<Checkout />} />

      </Routes>

      <Footer />

    </BrowserRouter>
  );
}

export default App;
