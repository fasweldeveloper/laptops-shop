
import LaptopCard from "../components/LaptopCard";

function Laptops() {
  return (
    <section className="products page-products">

      <div className="section-heading">
        <span>OUR PRODUCTS</span>
        <h1>Explore All Laptops</h1>
        <p>Choose from our collection of quality laptops.</p>
      </div>

      <div className="product-grid">

        <LaptopCard name="HP EliteBook 840 G8" brand="HP" price="KSh 65,000" image="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600" />

        <LaptopCard name="MacBook Pro M3" brand="Apple" price="KSh 180,000" image="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600" />

        <LaptopCard name="Dell XPS 15" brand="Dell" price="KSh 120,000" image="https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600" />

        <LaptopCard name="Lenovo ThinkPad X1" brand="Lenovo" price="KSh 110,000" image="https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600" />

        <LaptopCard name="ASUS ROG Strix" brand="ASUS" price="KSh 165,000" image="https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600" />

        <LaptopCard name="Acer Aspire 5" brand="Acer" price="KSh 58,000" image="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600" />

        <LaptopCard name="HP Pavilion 15" brand="HP" price="KSh 72,000" image="https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600" />

        <LaptopCard name="MacBook Air M2" brand="Apple" price="KSh 125,000" image="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600" />

        <LaptopCard name="Dell Latitude 7420" brand="Dell" price="KSh 75,000" image="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600" />

        <LaptopCard name="Microsoft Surface" brand="Microsoft" price="KSh 135,000" image="https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600" />

        <LaptopCard name="Lenovo IdeaPad 3" brand="Lenovo" price="KSh 52,000" image="https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600" />

        <LaptopCard name="MSI Gaming Laptop" brand="MSI" price="KSh 155,000" image="https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600" />

      </div>

    </section>
  );
}

export default Laptops;
