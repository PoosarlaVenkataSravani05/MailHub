import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async () => {
    if (!email || !password) {
      setError("Email and Password are required");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/login", {
        email,
        password,
      });

      if (res.data.message === "Login successful") {
        localStorage.setItem("user", JSON.stringify(res.data.user));
        navigate("/profile");
      } else {
        setError(res.data.message);
      }
    } catch {
      setError("Server error");
    }
  };

  return (
    <div className="login-container">

      {/* 🌈 Animated Background */}
      <div className="bg-animation"></div>

      {/* ✨ Glass Card */}
      <div className="login-card">

        {/* LEFT PANEL */}
        <div className="left-panel">
          <h1>MailHub</h1>
          <p>Next-gen email platform for seamless communication.</p>
        </div>

        {/* RIGHT PANEL */}
        <div className="right-panel">

          <h2>Welcome Back</h2>

          {error && <p className="error-text">{error}</p>}

          {/* FLOATING INPUT */}
          <div className="input-group">
            <input
              type="text"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <label>Email</label>
          </div>

          <div className="input-group">
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <label>Password</label>
          </div>

          <button className="login-btn" onClick={handleLogin}>
            Login
          </button>

          <p className="signup-text">
            No account?{" "}
            <span onClick={() => navigate("/signup")}>
              Sign up
            </span>
          </p>

        </div>
      </div>
    </div>
  );
}

export default Login;