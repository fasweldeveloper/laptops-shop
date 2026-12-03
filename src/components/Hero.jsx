
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">

        <span>WELCOME TO LAPTOP HUB</span>

        <h1>
          Discover Your
          <br />
          Perfect Laptop
        </h1>

        <p>
          Explore premium laptops for business,
          gaming, education and everyday use.
        </p>

        <Link to="/laptops" className="hero-button">
          Explore Collection →
        </Link>

      </div>

    </section>
  );
}

export default Hero;
