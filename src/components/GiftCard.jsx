import "../styles/GiftCard.css";

function GiftCard({ gift }) {
  const addToFavorites = () => {
    const existing = JSON.parse(localStorage.getItem("favorites")) || [];

    const alreadyExists = existing.find((item) => item.id === gift.id);

    if (!alreadyExists) {
      const updated = [...existing, gift];
      localStorage.setItem("favorites", JSON.stringify(updated));
      alert("Added to favorites ❤️");
    } else {
      alert("Already in favorites ⚠️");
    }
  };

  return (
    <div className="gift-card">
      <img src={gift.image} alt={gift.title} className="gift-image" />

      <h3>{gift.title}</h3>
      <p>Occasion: {gift.occasion}</p>
      <p>Gender: {gift.gender}</p>
      <p>Age: {gift.age}</p>
      <p>Price: ${gift.price}</p>
      <p>⭐ {gift.rating}/5</p>

      <button onClick={addToFavorites}>❤️ Add to Favorites</button>
    </div>
  );
}

export default GiftCard;