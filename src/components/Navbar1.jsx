import "./Navbar1.css";
import { useNavigate } from "react-router-dom";

function Navbar1() {
  const navigate = useNavigate();
  return (
    <div className="navbarc">
      <div className="logo">
        <img src="l1.png" alt="Logo"/>
        <span className="brand-name">MediCare+</span>
      </div>

      <ul className="menu">
        <li>Home</li>
        <li>About</li>
        <li>Services</li>
        <li>Contact</li>
      </ul>

      <div className="nav-buttons">
        <button className="btn login-btn"onClick={() => navigate("/login")}>Login</button>
        <button className="btn chatbot-btn"onClick={()=>navigate("/chatbot")}>Chatbot</button>
      </div>
    </div>
  );
}

export default Navbar1;
