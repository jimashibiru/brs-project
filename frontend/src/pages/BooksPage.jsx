import React, { useState, useEffect } from "react";
import api from "../api/axiosConfig";

export default function BooksPage(){
  const [books,setBooks]=useState([]);
  const [authors,setAuthors]=useState([]);
  const [form,setForm]=useState({title:"",author_id:"",isbn:"",quantity:1});
  const [editId,setEditId]=useState(null);

  const fetchBooks=async()=>{const res = await api.get("/books"); setBooks(res.data);}
  const fetchAuthors=async()=>{const res = await api.get("/authors"); setAuthors(res.data);}
  useEffect(()=>{fetchBooks(); fetchAuthors();},[]);

  const handleSubmit=async()=>{
    if(editId){await api.put(`/books/${editId}`,form); setEditId(null);}
    else{await api.post("/books",form);}
    setForm({title:"",author_id:"",isbn:"",quantity:1}); fetchBooks();
  }

  const handleEdit=b=>{setForm({title:b.title,author_id:b.author_id,isbn:b.isbn,quantity:b.quantity}); setEditId(b.id);}
  const handleDelete=async id=>{await api.delete(`/books/${id}`); fetchBooks();}

  return (
    <div className="container mt-5">
      <h2>Books</h2>
      <div className="mb-3 d-flex gap-2">
        <input placeholder="Title" className="form-control" value={form.title} onChange={e=>setForm({...form,title:e.target.value})}/>
        <select className="form-control" value={form.author_id} onChange={e=>setForm({...form,author_id:e.target.value})}>
          <option value="">Select Author</option>
          {authors.map(a=><option key={a.id} value={a.id}>{a.name}</option>)}
        </select>
        <input placeholder="ISBN" className="form-control" value={form.isbn} onChange={e=>setForm({...form,isbn:e.target.value})}/>
        <input type="number" className="form-control" value={form.quantity} onChange={e=>setForm({...form,quantity:e.target.value})}/>
        <button className="btn btn-primary" onClick={handleSubmit}>{editId?"Update":"Add"}</button>
      </div>
      <table className="table table-bordered">
        <thead><tr><th>ID</th><th>Title</th><th>Author</th><th>ISBN</th><th>Qty</th><th>Actions</th></tr></thead>
        <tbody>{books.map(b=>(
          <tr key={b.id}><td>{b.id}</td><td>{b.title}</td><td>{b.author}</td><td>{b.isbn}</td><td>{b.quantity}</td>
            <td>
              <button className="btn btn-sm btn-warning me-2" onClick={()=>handleEdit(b)}>Edit</button>
              <button className="btn btn-sm btn-danger" onClick={()=>handleDelete(b.id)}>Delete</button>
            </td>
          </tr>
        ))}</tbody>
      </table>
    </div>
  );
}
