
import LaptopCard from "../components/LaptopCard";

function Laptops() {
  return (
    <section className="products">
      <h1>Our Laptops</h1>
      <p>Explore our collection of premium laptops.</p>

      <div className="product-grid">

        <LaptopCard
          name="HP EliteBook 840 G8"
          price="KSh 65,000"
          image="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600"
        />

        <LaptopCard
          name="Apple MacBook Pro M3"
          price="KSh 180,000"
          image="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600"
        />

        <LaptopCard
          name="Dell XPS 15"
          price="KSh 120,000"
          image="https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600"
        />

        <LaptopCard
          name="Lenovo ThinkPad X1 Carbon"
          price="KSh 110,000"
          image="https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600"
        />

        <LaptopCard
          name="ASUS ROG Strix Gaming"
          price="KSh 165,000"
          image="https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600"
        />

        <LaptopCard
          name="Acer Aspire 5"
          price="KSh 58,000"
          image="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600"
        />

        <LaptopCard
          name="HP Pavilion 15"
          price="KSh 72,000"
          image="https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600"
        />

        <LaptopCard
          name="MacBook Air M2"
          price="KSh 125,000"
          image="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600"
        />

        <LaptopCard
          name="Dell Latitude 7420"
          price="KSh 75,000"
          image="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600"
        />

        <LaptopCard
          name="Microsoft Surface Laptop"
          price="KSh 135,000"
          image="https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600"
        />

        <LaptopCard
          name="Lenovo IdeaPad 3"
          price="KSh 52,000"
          image="https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600"
        />

        <LaptopCard
          name="MSI Gaming Laptop"
          price="KSh 155,000"
          image="https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600"
        />

      </div>
    </section>
  );
}

export default Laptops;
