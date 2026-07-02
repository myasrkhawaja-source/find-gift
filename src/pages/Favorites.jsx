import { useEffect, useState } from "react";

function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(data);
  }, []);

  const removeFavorite = (id) => {
    const updated = favorites.filter((gift) => gift.id !== id);

    setFavorites(updated);

    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ textAlign: "center" }}>❤️ My Favorites</h1>

      {favorites.length === 0 ? (
        <p style={{ textAlign: "center" }}>No favorite gifts yet.</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
            gap: "20px",
          }}
        >
          {favorites.map((gift) => (
            <div className="gift-card" key={gift.id}>
              <img
                src={gift.image}
                alt={gift.title}
                className="gift-image"
              />

              <h3>{gift.title}</h3>

              <p>{gift.occasion}</p>

              <p>${gift.price}</p>

              <button
                    onClick={() => {
                        localStorage.removeItem("favorites");
                        setFavorites([]);
                    }}
                    >
                    Clear Favorites
                    </button>   
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;