import React, { useState, useEffect } from "react";
import api from "../api/axiosConfig";

export default function AdminPage(){
  const [users,setUsers]=useState([]);
  const [form,setForm]=useState({username:"",password:"",role:"client"});

  const fetchUsers=async()=>{const res = await api.get("/users"); setUsers(res.data);}
  useEffect(()=>{fetchUsers();},[]);

  const handleSubmit=async()=>{
    if(!form.username || !form.password) return;
    await api.post("/auth/signup",form);
    alert("User added"); setForm({username:"",password:"",role:"client"}); fetchUsers();
  }

  return (
    <div className="container mt-5">
      <h2>User Management</h2>
      <div className="d-flex gap-2 mb-3">
        <input className="form-control" placeholder="Username" value={form.username} onChange={e=>setForm({...form,username:e.target.value})}/>
        <input className="form-control" placeholder="Password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/>
        <select className="form-control" value={form.role} onChange={e=>setForm({...form,role:e.target.value})}>
          <option value="client">Client</option>
          <option value="admin">Admin</option>
        </select>
        <button className="btn btn-primary" onClick={handleSubmit}>Add User</button>
      </div>

      <h4>Existing Users</h4>
      <ul>{users.map(u=><li key={u.id}>{u.username} ({u.role})</li>)}</ul>
    </div>
  );
}
