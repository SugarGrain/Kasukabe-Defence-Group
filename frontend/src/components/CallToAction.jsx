import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import "./CallToAction.css";

function CallToAction() {
  const { isLoggedIn } = useAuth();

  return (
    <section className="cta">
      <div className="container">
        <div className="cta-box">
          <h2>Lost something, or found something?</h2>
          <p>
            {isLoggedIn
              ? "Head to your home page to report it. Someone may already be looking."
              : "Create an account and report it. Someone may already be looking."}
          </p>
          <Link
            to={isLoggedIn ? "/home" : "/register"}
            className="btn btn-primary"
          >
            {isLoggedIn ? "Go to home" : "Create an account"}
          </Link>
        </div>
      </div>
    </section>
  );
}

export default CallToAction;