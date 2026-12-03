
function Accessories() {
  return (
    <section className="products page-products">

      <div className="section-heading">
        <span>TECHNOLOGY ACCESSORIES</span>
        <h1>Laptop Accessories</h1>
        <p>Explore accessories for your computer setup.</p>
      </div>

      <div className="product-grid">

        <div className="laptop-card">
          <img src="https://images.unsplash.com/photo-1527814050087-3793815479db?w=600" alt="Wireless mouse" />
          <div className="product-info">
            <h3>Wireless Mouse</h3>
            <h2>KSh 2,500</h2>
            <button className="product-button">View Details</button>
          </div>
        </div>

        <div className="laptop-card">
          <img src="https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600" alt="Headphones" />
          <div className="product-info">
            <h3>Wireless Headphones</h3>
            <h2>KSh 5,000</h2>
            <button className="product-button">View Details</button>
          </div>
        </div>

        <div className="laptop-card">
          <img src="https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600" alt="Keyboard" />
          <div className="product-info">
            <h3>Mechanical Keyboard</h3>
            <h2>KSh 6,500</h2>
            <button className="product-button">View Details</button>
          </div>
        </div>

      </div>

    </section>
  );
}

export default Accessories;
