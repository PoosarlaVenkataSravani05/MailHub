import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./SignUp.css";

function SignUp() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [success, setSuccess] = useState(false);

  // 🔐 PASSWORD STRENGTH
  const getStrength = () => {
    if (password.length < 4) return "Weak";
    if (password.length < 8) return "Medium";
    return "Strong";
  };

  const handleSignup = async () => {
    if (!name || !email || !password || !confirmPassword) {
      setError("All fields are required");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      await axios.post("http://localhost:5000/signup", {
        name,
        email,
        password,
      });

      setSuccess(true);

      // 🎉 DELAY REDIRECT
      setTimeout(() => {
        navigate("/");
      }, 2000);

    } catch {
      setError("Signup failed");
    }
  };

  return (
    <div className="signup-container">
      <div className="bg-animation"></div>

      <div className="signup-card">

        {/* LEFT */}
        <div className="signup-left">
          <h1>Join MailHub</h1>
          <p>Experience smarter email communication 🚀</p>
        </div>

        {/* RIGHT */}
        <div className="signup-right">

          <h2>Create Account</h2>

          {error && <p className="error-text">{error}</p>}

          {success && <p className="success-text">🎉 Account Created!</p>}

          {/* NAME */}
          <div className="input-group">
            <input value={name} onChange={(e) => setName(e.target.value)} required />
            <label>Full Name</label>
          </div>

          {/* EMAIL */}
          <div className="input-group">
            <input value={email} onChange={(e) => setEmail(e.target.value)} required />
            <label>Email</label>
          </div>

          {/* PASSWORD */}
          <div className="input-group">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <label>Password</label>
            <span
              className="toggle-eye"
              onClick={() => setShowPassword(!showPassword)}
            >
              👁
            </span>
          </div>

          {/* 🔐 STRENGTH */}
          {password && (
            <p className={`strength ${getStrength().toLowerCase()}`}>
              Strength: {getStrength()}
            </p>
          )}

          {/* CONFIRM */}
          <div className="input-group">
            <input
              type={showPassword ? "text" : "password"}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
            <label>Confirm Password</label>
          </div>

          <button className="signup-btn" onClick={handleSignup}>
            Sign Up
          </button>

          <p className="login-text">
            Already have an account?{" "}
            <span onClick={() => navigate("/")}>Login</span>
          </p>

        </div>
      </div>
    </div>
  );
}

export default SignUp;