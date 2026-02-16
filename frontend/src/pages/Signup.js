import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Signup() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const navigate = useNavigate();

  const handleSignup = async (e) => {
  e.preventDefault();

  try {
    const res = await axios.post("http://127.0.0.1:5000/signup", {
      username,
      email,
      password,
    });

    if (res.data.status === "success") {
      setIsError(false);
      setMessage("User created successfully! Redirecting...");
      setTimeout(() => navigate("/login"), 1000);
    } else {
      setIsError(true);
      setMessage(res.data.message || "Signup failed. Try again.");
    }

  } catch (err) {
    console.error(err);
    setIsError(true);
    setMessage("Signup failed. Try again.");
  }
};


  return (
    <div className="card">
      <h2>Create Account</h2>

      {message && (
        <p style={{ color: isError ? "red" : "green" }}>{message}</p>
      )}

      <form onSubmit={handleSignup}>
        <input type="text" placeholder="Username"
          onChange={(e) => setUsername(e.target.value)} required />

        <input type="email" placeholder="Email"
          onChange={(e) => setEmail(e.target.value)} required />

        <input type="password" placeholder="Password"
          onChange={(e) => setPassword(e.target.value)} required />

        <button type="submit">Signup</button>
      </form>

      <p style={{ marginTop: "15px" }}>
        Already have an account?{" "}
        <Link to="/login">Login</Link>
      </p>

      <p style={{ marginTop: "10px" }}>
        Are you an Admin?{" "}
        <Link to="/admin">Admin Login</Link>
      </p>
    </div>
  );
}

export default Signup;
