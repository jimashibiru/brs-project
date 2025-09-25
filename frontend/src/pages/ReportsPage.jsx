import React, { useState, useEffect } from "react";
import api from "../api/axiosConfig";

export default function ReportsPage(){
  const [books,setBooks]=useState([]);
  const [borrowed,setBorrowed]=useState([]);
  const [clients,setClients]=useState([]);
  const [newUsers,setNewUsers]=useState([]);

  useEffect(()=>{
    api.get("/reports/books").then(res=>setBooks(res.data));
    api.get("/reports/borrowed").then(res=>setBorrowed(res.data));
    api.get("/reports/clients").then(res=>setClients(res.data));
    api.get("/reports/new").then(res=>setNewUsers(res.data));
  },[]);

  return (
    <div className="container mt-5">
      <h2>Reports</h2>

      <h4 className="mt-3">All Books</h4>
      <table className="table table-bordered">
        <thead><tr><th>ID</th><th>Title</th><th>Author</th><th>ISBN</th><th>Qty</th></tr></thead>
        <tbody>{books.map(b=><tr key={b.id}><td>{b.id}</td><td>{b.title}</td><td>{b.author}</td><td>{b.isbn}</td><td>{b.quantity}</td></tr>)}</tbody>
      </table>

      <h4 className="mt-3">Borrowed Books</h4>
      <table className="table table-bordered">
        <thead><tr><th>ID</th><th>Book</th><th>User</th><th>Quantity</th><th>Penalty</th><th>Date</th></tr></thead>
        <tbody>{borrowed.map(b=><tr key={b.id}><td>{b.id}</td><td>{b.title}</td><td>{b.username}</td><td>{b.quantity}</td><td>{b.penalty}</td><td>{new Date(b.date).toLocaleDateString()}</td></tr>)}</tbody>
      </table>

      <h4 className="mt-3">New Registered Users</h4>
      <ul>{newUsers.map(u=><li key={u.id}>{u.username} ({u.role})</li>)}</ul>

      <h4 className="mt-3">Clients</h4>
      <ul>{clients.map(c=><li key={c.id}>{c.username}</li>)}</ul>
    </div>
  );
}
