import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Register.css";

const Register = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = () => {
    if(name && email && password){
      alert("Registration Successful! Monthly Fee: $50");
      navigate("/");
    } else {
      alert("Please fill all fields");
    }
  }

  return (
    <div className="register-container">
      <div className="overlay">
        <h1 className="gym-name">PowerGym</h1>
        <div className="register-box">
          <input type="text" placeholder="Full Name" value={name} onChange={(e)=>setName(e.target.value)} />
          <input type="email" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
          <input type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} />
          <button onClick={handleRegister}>Register</button>
        </div>
      </div>
    </div>
  );
};

export default Register;
