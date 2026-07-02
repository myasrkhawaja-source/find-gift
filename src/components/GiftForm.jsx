import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Form.css";

function GiftForm() {
  const [occasion, setOccasion] = useState("");
  const [gender, setGender] = useState("");
  const [age, setAge] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    navigate("/results", {
      state: {
        occasion,
        gender,
        age
      }
    });


  };

  return (
    <form className="gift-form" onSubmit={handleSubmit}>
      <h2>Find Your Perfect Gift 🎁</h2>

      <div>
        <label>Occasion</label>
        <br />
        <select
          value={occasion}
          onChange={(e) => setOccasion(e.target.value)}
          required
        >
          <option value="">Select Occasion</option>
          <option value="Birthday">Birthday</option>
          <option value="Graduation">Graduation</option>
          <option value="Wedding">Wedding</option>
          <option value="Anniversary">Anniversary</option>
        </select>
      </div>

      <br />

      <div>
        <label>Gender</label>
        <br />
        <select
          value={gender}
          onChange={(e) => setGender(e.target.value)}
          required
        >
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>
      </div>

      <br />

      <div>
        <label>Age Group</label>
        <br />
        <select
          value={age}
          onChange={(e) => setAge(e.target.value)}
          required
        >
          <option value="">Select Age</option>
          <option value="Child">Child</option>
          <option value="Teen">Teen</option>
          <option value="Adult">Adult</option>
          <option value="Senior">Senior</option>
        </select>
      </div>

      <br />

      <button type="submit">Search Gift</button>
    </form>
  );
}

export default GiftForm;