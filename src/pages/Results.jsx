import { useLocation } from "react-router-dom";
import { useState } from "react";
import gifts from "../data/gifts.json";
import GiftCard from "../components/GiftCard";
import "../styles/Results.css";

function Results() {
  const location = useLocation();

  const { occasion, gender, age } = location.state || {};
  const [search, setSearch] = useState("");
const [sortOrder, setSortOrder] = useState("");
const [budget, setBudget] = useState("");

let filteredGifts = gifts.filter(
  (gift) =>
    gift.occasion === occasion &&
    gift.gender === gender &&
    gift.age === age &&
    gift.title.toLowerCase().includes(search.toLowerCase())
);

if (budget === "under25") {
  filteredGifts = filteredGifts.filter((gift) => gift.price < 25);
}

if (budget === "25to50") {
  filteredGifts = filteredGifts.filter(
    (gift) => gift.price >= 25 && gift.price <= 50
  );
}

if (budget === "over50") {
  filteredGifts = filteredGifts.filter((gift) => gift.price > 50);
}
 return (
  <div className="results-container">
    <h1 style={{ textAlign: "center" }}>Gift Results 🎁</h1>

    <div
      style={{
        display: "flex",
        justifyContent: "center",
        gap: "20px",
        marginBottom: "20px",
        flexWrap: "wrap",
      }}
    >
      <input
        type="text"
        placeholder="Search gift..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "10px",
          borderRadius: "8px",
          border: "1px solid #ccc",
        }}
      />

            <select
        value={budget}
        onChange={(e) => setBudget(e.target.value)}
        >
        <option value="">Budget</option>
        <option value="under25">Under $25</option>
        <option value="25to50">$25 - $50</option>
        <option value="over50">Over $50</option>
        </select>
    </div>

    {filteredGifts.length > 0 ? (
      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        {filteredGifts.map((gift) => (
          <GiftCard key={gift.id} gift={gift} />
        ))}
      </div>
    ) : (
      <p style={{ textAlign: "center" }}>No gifts found.</p>
    )}
  </div>
 );
}

export default Results;