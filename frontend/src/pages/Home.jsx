import { Link } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import "./Home.css";

const actions = [
  {
    title: "Report a lost item",
    text: "Tell us what you lost, where and when.",
    to: null,
  },
  {
    title: "Post a found item",
    text: "Share what you found so the owner can see it.",
    to: "/found-item",
  },
  {
    title: "Search items",
    text: "Look through all reports and see likely matches.",
    to: "/search",
  },
  {
    title: "Claim an item",
    text: "Claim an item that is yours and follow its status.",
    to: "/claims",
  },
];

function Home() {
  const { user, isAdmin } = useAuth();

  return (
    <>
      <Navbar />
      <main className="home container">
        <h1>Welcome, {user.name}</h1>
        <p className="home-sub">
          {isAdmin ? "You are signed in as an admin. " : ""}
          What would you like to do?
        </p>

        <div className="home-grid">
          {actions.map((action) =>
            action.to ? (
              <Link to={action.to} className="home-card" key={action.title}>
                <h2>{action.title}</h2>
                <p>{action.text}</p>
              </Link>
            ) : (
              <div className="home-card home-card-soon" key={action.title}>
                <h2>{action.title}</h2>
                <p>{action.text}</p>
                <span className="home-tag">Coming soon</span>
              </div>
            )
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}

export default Home;