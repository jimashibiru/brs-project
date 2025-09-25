import React, { useState } from "react";
import api from "../api/axiosConfig";

export default function BorrowPage() {
  const [bookId, setBookId] = useState("");
  const [quantity, setQuantity] = useState(1);

  const role = localStorage.getItem("role"); // get role from login
  const token = localStorage.getItem("token");

  const handleBorrow = async () => {
    try {
      await api.post(
        "/transactions/borrow",
        { book_id: bookId, quantity },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Book borrowed successfully!");
    } catch (err) {
      alert("Borrow failed: " + (err.response?.data?.error || "Unknown error"));
    }
  };

  // Only clients can see Borrow UI
  if (role !== "client") {
    return <p className="text-danger">Only clients can borrow books.</p>;
  }

  return (
    <div className="container mt-4">
      <h2>Borrow Book</h2>
      <div className="mb-3">
        <label className="form-label">Book ID</label>
        <input
          type="number"
          className="form-control"
          value={bookId}
          onChange={(e) => setBookId(e.target.value)}
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Quantity</label>
        <input
          type="number"
          className="form-control"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />
      </div>
      <button className="btn btn-primary" onClick={handleBorrow}>
        Borrow
      </button>
    </div>
  );
}
