import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import "../components/master.css";

function Master() {
  const location = useLocation();
  const navigate = useNavigate();
  const [message, setMessage] = useState("");

  // reusable navigation function
  const handleNavigate = (path) => {
    navigate(path, {
      state: { course: message }
    });
  };

  return (
    <div className="container">
      {/* Navbar */}
      <div className="navbar">
        <Link to="/" state={{ course: message }}>Main</Link>
        <Link to="/home" state={{ course: message }}>Home</Link>
        <Link to="/about" state={{ course: message }}>About</Link>
        <Link to="/contact" state={{ course: message }}>Contact</Link>
      </div>

      {/* Content Card */}
      <div className="card">
        <h1>Welcome to the Main Page 🚀</h1>

        <input
          type="text"
          placeholder="Enter your message here..."
          className="input-box"
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            localStorage.setItem("msg", e.target.value);
          }}
        />

        <div className="btn-group">
          <button onClick={() => handleNavigate("/home")} className="glass-btn">
            Go to Home
          </button>

          <button onClick={() => handleNavigate("/about")} className="glass-btn">
            Go to About
          </button>

          <button onClick={() => handleNavigate("/contact")} className="glass-btn">
            Go to Contact
          </button>
        </div>

        <p className="output">
          I'm belongs to — <span>{location.state?.course || "Nothing yet"}</span>
        </p>
      </div>
    </div>
  );
}

export default Master;
