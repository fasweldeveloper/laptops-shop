
import { Link } from "react-router-dom";

function ProductDetails() {
  return (
    <section className="details-page">

      <div className="details-image">
        <img
          src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=900"
          alt="HP EliteBook laptop"
        />
      </div>

      <div className="details-info">

        <span>HP LAPTOPS</span>

        <h1>HP EliteBook 840 G8</h1>

        <div className="rating">★★★★★ (Customer rating demo)</div>

        <h2>KSh 65,000</h2>

        <p>
          A professional laptop designed for business,
          productivity, education and everyday computing.
        </p>

        <h3>Specifications</h3>

        <ul>
          <li>Processor: Intel Core i5</li>
          <li>Memory: 16GB RAM</li>
          <li>Storage: 512GB SSD</li>
          <li>Display: 14-inch Full HD</li>
          <li>Operating System: Windows 11</li>
        </ul>

        <Link to="/cart" className="product-button">
          Add to Cart
        </Link>

      </div>

    </section>
  );
}

export default ProductDetails;
