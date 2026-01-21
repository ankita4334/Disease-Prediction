import "./Login.css";
import { useNavigate } from "react-router-dom";
import theme from "../assets/bn.webp";
import theme1 from "../assets/google.jpg";
//import bg from "../assets/b.avif";
import Navbar1 from "./Navbar1";

const Login = () => {
  const navigate = useNavigate();
  return (
    <>
   
    <div className="login-page">
    <div className="login-container">
      
      {/* Left Section */}
      <div className="login-left">
        <img src={theme} alt="medical" />
        <div className="login-overlay">
         
        </div>
      </div>

      {/* Right Section */}
      <div className="login-right">
        <h2>Login</h2>

        <form className="login-form">
          <input type="email" placeholder="Email" required />
          <input type="password" placeholder="Password" required />

          <div className="forgot">
            <a href="#">Forgot Password?</a>
          </div>

          <button className="login-btn">Log In</button>

          <div className="divider">or</div>

          <button className="google-btn">
  <img
    src={theme1}
    alt="Google"
    className="google-icon"
  />
  <span>Continue with Google</span>
</button>


          <p className="signup" onClick={() => navigate("/register")}>
            Don’t have an account? <a href="#">Sign up</a>
          </p>
        </form>
      </div>
</div>
    </div>
    </>
  );
};

export default Login;
