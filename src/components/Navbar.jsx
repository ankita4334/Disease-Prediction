import "./Navbar.css";
import { useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [scrolled, setScrolled] = useState(false);

  const isHome = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    
    <div
      className={`navbar ${
        isHome && !scrolled ? "transparent" : "solid"
      }`}
    >
      <div className="logo" onClick={() => navigate("/")}>
        <img src="l1.png" alt="Logo" />
        <span className="brand-name">MediCare+</span>
      </div>

      <ul className="menu">
        <li onClick={() => navigate("/")}>Home</li>
        <li onClick={() => navigate("/about")}>About</li>
        <li>Services</li>
        <li>Contact</li>
      </ul>

      <div className="nav-buttons">
        <button className="btn login-btn" onClick={() => navigate("/login")}>
          Login
        </button>
        <button className="btn chatbot-btn" onClick={() => navigate("/chatbot")}>
          Chatbot
        </button>
      </div>
    </div>
  );
}

export default Navbar;
