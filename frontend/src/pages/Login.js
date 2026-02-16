import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://127.0.0.1:5000/login", {
        username,
        password,
      });

      if (res.data.status === "success") {
        localStorage.setItem("user_id", res.data.user_id);
        setIsError(false);
        setMessage("Login successful! Redirecting...");
        setTimeout(() => navigate("/feedback"), 1000);
      } else {
        setIsError(true);
        setMessage("Invalid username or password.");
      }

    } catch (err) {
      setIsError(true);
      setMessage("Server error. Please try again.");
    }
  };

  return (
    <div className="card">
      <h2>Login</h2>

      {message && (
        <p style={{ color: isError ? "red" : "green" }}>
          {message}
        </p>
      )}

      <form onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Username"
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Login</button>
      </form>

      <p style={{ marginTop: "15px" }}>
        Don’t have an account?{" "}
        <Link to="/" style={{ color: "blue", textDecoration: "none" }}>
          Sign up here
        </Link>
      </p>
    </div>
  );
}

export default Login;
