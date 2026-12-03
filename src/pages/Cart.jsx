
import { Link } from "react-router-dom";

function Cart() {
  return (
    <section className="content-page">

      <span>YOUR SHOPPING</span>

      <h1>Shopping Cart</h1>

      <div className="cart-item">

        <img
          src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400"
          alt="HP laptop"
        />

        <div>
          <h3>HP EliteBook 840 G8</h3>
          <p>Quantity: 1</p>
          <h3>KSh 65,000</h3>
        </div>

      </div>

      <div className="cart-summary">
        <h2>Order Summary</h2>
        <p>Subtotal: KSh 65,000</p>
        <p>Delivery: Calculated at checkout</p>
        <h2>Total: KSh 65,000</h2>

        <Link to="/checkout" className="product-button">
          Proceed to Checkout
        </Link>
      </div>

    </section>
  );
}

export default Cart;
