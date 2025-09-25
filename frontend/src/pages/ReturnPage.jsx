import React, { useState } from "react";
import api from "../api/axiosConfig";

export default function ReturnPage() {
  const [bookId, setBookId] = useState("");
  const [message, setMessage] = useState("");

  const handleReturn = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/transactions/return", { book_id: bookId });
      setMessage(`Returned successfully. Penalty: ${res.data.penalty}`);
    } catch (err) {
      setMessage(err.response?.data?.error || "Return failed");
    }
  };

  return (
    <div className="container mt-5">
      <h2>Return Book</h2>
      <form onSubmit={handleReturn}>
        <div className="mb-3">
          <label>Book ID</label>
          <input
            type="number"
            className="form-control"
            value={bookId}
            onChange={(e) => setBookId(e.target.value)}
          />
        </div>
        <button className="btn btn-primary">Return</button>
      </form>
      {message && <p className="mt-3">{message}</p>}
    </div>
  );
}
