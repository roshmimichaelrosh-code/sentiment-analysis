import React, { useEffect, useState } from "react";
import axios from "axios";

function AdminDashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    axios.get("http://127.0.0.1:5000/admin/feedbacks")
      .then(res => setData(res.data))
      .catch(err => console.log(err));
  }, []);

  if (!data) return <h2>Loading...</h2>;

  return (
    <div className="card">
      <h2>Admin Dashboard</h2>

      <h3>Summary</h3>
      <p>Total: {data.summary.total}</p>
      <p>Positive: {data.summary.positive}</p>
      <p>Negative: {data.summary.negative}</p>

      <h3>All Feedback</h3>
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>User</th>
            <th>Rating</th>
            <th>Comment</th>
            <th>Sentiment</th>
          </tr>
        </thead>
        <tbody>
          {data.feedbacks.map((f, i) => (
            <tr key={i}>
              <td>{f.username}</td>
              <td>{f.rating}</td>
              <td>{f.comment}</td>
              <td>{f.sentiment}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminDashboard;
