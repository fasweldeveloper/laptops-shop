

import { Link } from "react-router-dom";

function LaptopCard({ name, price, image, brand }) {
  return (
    <div className="laptop-card">

      <img src={image} alt={name} />

      <div className="product-info">

        <small>{brand}</small>

        <h3>{name}</h3>

        <div className="rating">★★★★★</div>

        <h2>{price}</h2>

        <Link to="/product-details" className="product-button">
          View Details
        </Link>

      </div>

    </div>
  );
}

export default LaptopCard;
