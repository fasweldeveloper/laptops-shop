
import CategoryCard from "../components/CategoryCard";

function Brands() {
  return (
    <section className="categories page-products">

      <div className="section-heading">
        <span>TOP TECHNOLOGY BRANDS</span>
        <h1>Shop By Brand</h1>
        <p>Discover laptops from popular technology brands.</p>
      </div>

      <div className="category-grid">

        <CategoryCard
          title="HP"
          image="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600"
          link="/laptops"
        />

        <CategoryCard
          title="Apple"
          image="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600"
          link="/laptops"
        />

        <CategoryCard
          title="Dell"
          image="https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600"
          link="/laptops"
        />

        <CategoryCard
          title="Lenovo"
          image="https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600"
          link="/laptops"
        />

        <CategoryCard
          title="ASUS"
          image="https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600"
          link="/laptops"
        />

        <CategoryCard
          title="Acer"
          image="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600"
          link="/laptops"
        />

      </div>

    </section>
  );
}

export default Brands;
