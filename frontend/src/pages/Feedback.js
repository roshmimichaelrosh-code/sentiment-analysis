import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Feedback() {
  const [rating, setRating] = useState("");
  const [comment, setComment] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const navigate = useNavigate();
  const userId = localStorage.getItem("user_id");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://127.0.0.1:5000/feedback", {
        user_id: userId,
        rating,
        comment,
      });

      setIsError(false);
      setMessage("Feedback submitted! Sentiment: " + res.data.sentiment);
      setRating("");
      setComment("");

    } catch (err) {
      setIsError(true);
      setMessage("Submission failed. Try again.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user_id");
    navigate("/login");
  };

  return (
    <div className="card">
      <h2>Submit Feedback</h2>

      {message && (
        <p style={{ color: isError ? "red" : "green" }}>{message}</p>
      )}

      <form onSubmit={handleSubmit}>
        <input
          type="number"
          placeholder="Rating (1-5)"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          required
        />

        <textarea
          placeholder="Write your feedback..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          required
        />

        <button type="submit">Submit</button>
      </form>

      <br />

      <button onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}

export default Feedback;
