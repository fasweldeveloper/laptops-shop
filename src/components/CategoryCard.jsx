
import { Link } from "react-router-dom";

function CategoryCard({ title, image, link }) {
  return (
    <Link to={link} className="category-card">

      <img src={image} alt={title} />

      <div className="category-overlay">
        <h3>{title}</h3>
        <span>Explore Collection →</span>
      </div>

    </Link>
  );
}

export default CategoryCard;
