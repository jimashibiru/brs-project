import React, { useState, useEffect } from "react";
import api from "../api/axiosConfig";

export default function PurchasePage(){
  const [books,setBooks]=useState([]);
  const [book_id,setBookId]=useState("");
  const [quantity,setQuantity]=useState(1);

  const fetchBooks=async()=>{const res = await api.get("/books"); setBooks(res.data);}
  useEffect(()=>{fetchBooks();},[]);

  const handlePurchase=async()=>{
    if(!book_id) return alert("Select book");
    await api.post("/transactions/purchase",{book_id,quantity});
    alert("Book purchased"); setBookId(""); setQuantity(1); fetchBooks();
  }

  return (
    <div className="container mt-5">
      <h2>Purchase Books</h2>
      <div className="d-flex gap-2 mb-3">
        <select className="form-control" value={book_id} onChange={e=>setBookId(e.target.value)}>
          <option value="">Select Book</option>
          {books.map(b=><option key={b.id} value={b.id}>{b.title} ({b.quantity})</option>)}
        </select>
        <input type="number" className="form-control" value={quantity} onChange={e=>setQuantity(e.target.value)}/>
        <button className="btn btn-success" onClick={handlePurchase}>Purchase</button>
      </div>
    </div>
  );
}
