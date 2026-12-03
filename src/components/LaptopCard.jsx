function LaptopCard({ name, price, image }) {
  return (
    <div className="laptop-card">
      <img src={image} alt={name} />

      <h3>{name}</h3>

      <p>{price}</p>

      <button>View Details</button>
    </div>
  );
}

export default LaptopCard;