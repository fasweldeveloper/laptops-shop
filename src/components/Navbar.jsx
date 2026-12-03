
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <>
      <div className="top-bar">
        Free delivery on selected laptops | Shop with confidence
      </div>

      <nav className="navbar">
        <Link to="/" className="logo">
          LAPTOP<span>HUB</span>
        </Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/laptops">Laptops</Link>
          <Link to="/brands">Brands</Link>
          <Link to="/accessories">Accessories</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <Link to="/cart" className="cart-link">
          🛒 Cart
        </Link>
      </nav>
    </>
  );
}

export default Navbar;
