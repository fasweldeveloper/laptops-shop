
import LaptopCard from "./LaptopCard";

function ProductSection() {
  return (
    <section className="products">

      <div className="section-heading">
        <span>OUR COLLECTION</span>
        <h2>Featured Laptops</h2>
        <p>Discover some of our popular laptop models.</p>
      </div>

      <div className="product-grid">

        <LaptopCard
          name="HP EliteBook 840 G8"
          brand="HP"
          price="KSh 65,000"
          image="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600"
        />

        <LaptopCard
          name="MacBook Pro M3"
          brand="Apple"
          price="KSh 180,000"
          image="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600"
        />

        <LaptopCard
          name="Dell XPS 15"
          brand="Dell"
          price="KSh 120,000"
          image="https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600"
        />

      </div>

    </section>
  );
}

export default ProductSection;
