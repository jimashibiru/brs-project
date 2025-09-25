import React from "react";
import { Link } from "react-router-dom";

export default function Dashboard(){
  const role = localStorage.getItem("role");
  return (
    <div className="container mt-5">
      <h2>Dashboard</h2>
      <div className="d-flex flex-wrap gap-3 mt-3">
        {role==="admin" && <>
          <Link to="/authors" className="btn btn-primary">Authors</Link>
          <Link to="/books" className="btn btn-primary">Books</Link>
          <Link to="/purchase" className="btn btn-success">Purchase Books</Link>
          <Link to="/admin" className="btn btn-warning">User Management</Link>
        </>}
         {role==="client" && <>
        <Link to="/borrow" className="btn btn-info">Borrow</Link>
        <Link to="/return" className="btn btn-warning">Return Book</Link>
        <Link to="/reports" className="btn btn-dark">Reports</Link>
         </>}
      </div>
    </div>
  );
}
