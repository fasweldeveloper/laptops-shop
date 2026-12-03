
import { Link } from "react-router-dom";

function Checkout() {
  return (
    <section className="content-page">

      <span>COMPLETE YOUR ORDER</span>

      <h1>Checkout</h1>

      <div className="checkout-layout">

        <div className="checkout-form">

          <h2>Customer Information</h2>

          <label>Full Name</label>
          <input type="text" placeholder="Enter your full name" />

          <label>Email Address</label>
          <input type="email" placeholder="Enter your email" />

          <label>Phone Number</label>
          <input type="text" placeholder="Enter your phone number" />

          <h2>Delivery Information</h2>

          <label>Delivery Address</label>
          <input type="text" placeholder="Enter your delivery address" />

          <label>City</label>
          <input type="text" placeholder="Enter your city" />

          <h2>Payment Method</h2>

          <p>Mobile Money (M-Pesa)</p>
          <p>Cash on Delivery</p>
          <p>Bank Transfer</p>

          <Link to="/cart" className="product-button">
            Return to Cart
          </Link>

        </div>

        <div className="checkout-summary">
          <h2>Your Order</h2>
          <p>HP EliteBook 840 G8</p>
          <h3>KSh 65,000</h3>
          <hr />
          <h2>Total: KSh 65,000</h2>
        </div>

      </div>

    </section>
  );
}

export default Checkout;
