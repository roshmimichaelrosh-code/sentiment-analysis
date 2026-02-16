import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const navigate = useNavigate();

  const handleAdminLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://127.0.0.1:5000/admin/login", {
        username,
        password,
      });

      if (res.data.status === "success") {
        setIsError(false);
        setMessage("Admin login successful!");
        setTimeout(() => navigate("/admin/dashboard"), 1000);
      } else {
        setIsError(true);
        setMessage("Invalid admin credentials.");
      }

    } catch (err) {
      setIsError(true);
      setMessage("Server error.");
    }
  };

  return (
    <div className="card">
      <h2>Admin Login</h2>

      {message && (
        <p style={{ color: isError ? "red" : "green" }}>{message}</p>
      )}

      <form onSubmit={handleAdminLogin}>
        <input type="text" placeholder="Username"
          onChange={(e) => setUsername(e.target.value)} required />

        <input type="password" placeholder="Password"
          onChange={(e) => setPassword(e.target.value)} required />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default AdminLogin;
