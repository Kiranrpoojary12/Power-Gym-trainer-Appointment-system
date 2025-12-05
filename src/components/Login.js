import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if(email && password){
      navigate("/dashboard");
    } else {
      alert("Enter email and password");
    }
  }

  return (
    <div className="login-container">
      <div className="overlay">
        <h1 className="gym-name">PowerGym</h1>
        <div className="login-box">
          <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
          <button onClick={handleLogin}>Login</button>
          <p>
            New User? <span className="register-link" onClick={() => navigate("/register")}>Register Here</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
