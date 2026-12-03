

import Hero from "../components/Hero";
import CategoryCard from "../components/CategoryCard";
import ProductSection from "../components/ProductSection";
import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <Hero />

      <section className="categories">

        <div className="section-heading">
          <span>SHOP BY CATEGORY</span>
          <h2>Explore Our Collections</h2>
        </div>

        <div className="category-grid">

          <CategoryCard
            title="Business Laptops"
            image="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600"
            link="/laptops"
          />

          <CategoryCard
            title="Gaming Laptops"
            image="https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600"
            link="/laptops"
          />

          <CategoryCard
            title="Premium Laptops"
            image="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600"
            link="/brands"
          />

        </div>

      </section>

      <ProductSection />

      <section className="promo-banner">
        <h2>Upgrade Your Technology Today</h2>
        <p>Find the right laptop for your needs.</p>
        <Link to="/laptops">Shop Now →</Link>
      </section>

    </>
  );
}

export default Home;
