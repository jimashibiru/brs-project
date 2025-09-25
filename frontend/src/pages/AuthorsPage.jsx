import React, { useState, useEffect } from "react";
import api from "../api/axiosConfig";

export default function AuthorsPage(){
  const [authors,setAuthors]=useState([]);
  const [name,setName]=useState("");
  const [editId,setEditId]=useState(null);

  const fetchAuthors = async ()=>{const res = await api.get("/authors"); setAuthors(res.data);}
  useEffect(()=>{fetchAuthors();},[]);

  const handleAdd = async ()=>{
    if(!name) return;
    if(editId){
      await api.put(`/authors/${editId}`,{name});
      setEditId(null);
    } else { await api.post("/authors",{name}); }
    setName(""); fetchAuthors();
  };

  const handleEdit = a=>{setName(a.name); setEditId(a.id);}
  const handleDelete = async id=>{await api.delete(`/authors/${id}`); fetchAuthors();}

  return (
    <div className="container mt-5">
      <h2>Authors</h2>
      <div className="d-flex mb-3">
        <input type="text" className="form-control me-2" placeholder="Author Name" value={name} onChange={e=>setName(e.target.value)}/>
        <button className="btn btn-primary" onClick={handleAdd}>{editId?"Update":"Add"}</button>
      </div>
      <table className="table table-bordered">
        <thead><tr><th>ID</th><th>Name</th><th>Actions</th></tr></thead>
        <tbody>{authors.map(a=>(
          <tr key={a.id}>
            <td>{a.id}</td><td>{a.name}</td>
            <td>
              <button className="btn btn-sm btn-warning me-2" onClick={()=>handleEdit(a)}>Edit</button>
              <button className="btn btn-sm btn-danger" onClick={()=>handleDelete(a.id)}>Delete</button>
            </td>
          </tr>
        ))}</tbody>
      </table>
    </div>
  );
}
