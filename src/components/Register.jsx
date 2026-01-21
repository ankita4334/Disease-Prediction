import "./Login.css";   // reuse same CSS
import theme from "../assets/bn.webp";
//import { useNavigate } from "react-router-dom";
import theme1 from "../assets/google.jpg";

const Register = () => {
    
  return (
    <div className="login-page">
      <div className="login-container">
        
        {/* Left Section */}
        <div className="login-left">
          <img src={theme} alt="medical" />
          <div className="login-overlay"></div>
        </div>

        {/* Right Section */}
        <div className="login-right">
          <h2>Sign Up</h2>

          <form className="login-form">
            <input type="text" placeholder="Username" required />
            <input type="email" placeholder="Email" required />
            <input type="password" placeholder="Password" required />

            <button className="login-btn">Create Account</button>

            <div className="divider">or</div>

            <button className="google-btn">
              <img
                src={theme1}
                alt="Google"
                className="google-icon"
              />
              <span>Sign up with Google</span>
            </button>

            <p className="signup">
              Already have an account? <a href="/login">Login</a>
            </p>
          </form>
        </div>

      </div>
    </div>
  );
};

export default Register;
