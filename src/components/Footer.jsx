
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-grid">

        <div>
          <h2>LAPTOP<span>HUB</span></h2>
          <p>
            Your trusted destination for quality
            laptops and technology accessories.
          </p>
        </div>

        <div>
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/laptops">Laptops</Link>
          <Link to="/brands">Brands</Link>
          <Link to="/about">About Us</Link>
        </div>

        <div>
          <h3>Customer Service</h3>
          <Link to="/contact">Contact Us</Link>
          <Link to="/cart">Shopping Cart</Link>
          <Link to="/checkout">Checkout</Link>
        </div>

        <div>
          <h3>Contact Information</h3>
          <p>Email: info@laptophub.com</p>
          <p>Phone: +254 700 000 000</p>
          <p>Nairobi, Kenya</p>
        </div>

      </div>

      <div className="copyright">
        © 2026 Laptop Hub. All Rights Reserved.
      </div>

    </footer>
  );
}

export default Footer;
