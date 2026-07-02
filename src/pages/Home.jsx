import Navbar from "../components/Navbar";
import GiftForm from "../components/GiftForm";
import "../styles/Home.css";

function Home() {
  return (
    <>
      <Navbar />

      <div className="home">
        <h1>Find the Perfect Gift 🎁</h1>

        <p>
          Choose the occasion, age, and gender to get the best gift ideas.
        </p>

        <GiftForm />
      </div>
    </>
  );
}

export default Home;