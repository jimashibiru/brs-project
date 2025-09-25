import React from "react";
import { Routes, Route, Navigate, Link } from "react-router-dom";
import LoginPage from "./pages/LoginPage.jsx";
import SignupPage from "./pages/SignupPage.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import AuthorsPage from "./pages/AuthorsPage.jsx";
import BooksPage from "./pages/BooksPage.jsx";
import PurchasePage from "./pages/PurchasePage.jsx";
import BorrowPage from "./pages/BorrowPage.jsx";
import ReturnPage from "./pages/ReturnPage.jsx";
import ReportsPage from "./pages/ReportsPage.jsx";
import AdminPage from "./pages/AdminPage.jsx";

export default function App() {
  const token = localStorage.getItem("token");

  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-dark bg-pink">
        <Link className="navbar-brand" to="/">Home</Link>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav me-auto">
            {token && (
              <>
                <li className="nav-item"><Link className="nav-link" to="/dashboard">Dashboard</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/authors">Authors</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/books">Books</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/purchase">Purchase</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/borrow">Borrow</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/return">Return</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/reports">Reports</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/admin">Admin</Link></li>
              </>
            )}
          </ul>
          {token ? (
            <button className="btn btn-outline-light" onClick={() => {localStorage.clear(); window.location.href="/";}}>
              Logout
            </button>
          ) : null}
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/dashboard" element={token ? <Dashboard /> : <Navigate to="/" />} />
        <Route path="/authors" element={token ? <AuthorsPage /> : <Navigate to="/" />} />
        <Route path="/books" element={token ? <BooksPage /> : <Navigate to="/" />} />
        <Route path="/purchase" element={token ? <PurchasePage /> : <Navigate to="/" />} />
        <Route path="/borrow" element={token ? <BorrowPage /> : <Navigate to="/" />} />
        <Route path="/return" element={token ? <ReturnPage  /> : <Navigate to="/" />} />
        <Route path="/reports" element={token ? <ReportsPage /> : <Navigate to="/" />} />
        <Route path="/admin" element={token ? <AdminPage /> : <Navigate to="/" />} />
      </Routes>
    </div>
  );
}
