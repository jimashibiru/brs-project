import React, { useEffect, useState } from "react";
import api from "../api/axiosConfig";

export default function ReportsPage() {
  const [reportType, setReportType] = useState("books");
  const [data, setData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage] = useState(5); // how many rows per page

  useEffect(() => {
    const fetchReport = async () => {
      try {
        let endpoint = "";
        switch (reportType) {
          case "books":
            endpoint = "/reports/books";
            break;
          case "borrowed":
            endpoint = "/reports/borrowed";
            break;
          case "clients":
            endpoint = "/reports/clients";
            break;
          case "newRegistered":
            endpoint = "/reports/newRegistered";
            break;
          default:
            endpoint = "/reports/books";
        }
        const res = await api.get(endpoint);
        setData(res.data);
        setCurrentPage(1); // reset to first page when report type changes
      } catch (err) {
        console.error(err);
        setData([]);
      }
    };
    fetchReport();
  }, [reportType]);

  // Pagination logic
  const indexOfLastRow = currentPage * rowsPerPage;
  const indexOfFirstRow = indexOfLastRow - rowsPerPage;
  const currentRows = data.slice(indexOfFirstRow, indexOfLastRow);
  const totalPages = Math.ceil(data.length / rowsPerPage);

  const handlePageChange = (page) => {
    if (page > 0 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <div className="container mt-4">
      <h2>Reports</h2>

      {/* Dropdown to select report type */}
      <div className="mb-3 w-50">
        <select
          className="form-select"
          value={reportType}
          onChange={(e) => setReportType(e.target.value)}
        >
          <option value="books">Books List</option>
          <option value="borrowed">Borrowed Books</option>
          <option value="clients">Client List</option>
          <option value="newRegistered">New Registered Users</option>
        </select>
      </div>

      {/* Report table */}
      <div className="table-responsive">
        <table className="table table-striped table-bordered">
          <thead className="table-dark">
            <tr>
              {reportType === "books" && (
                <>
                  <th>ID</th>
                  <th>Title</th>
                  <th>Author</th>
                  <th>ISBN</th>
                  <th>Quantity</th>
                </>
              )}
              {reportType === "borrowed" && (
                <>
                  <th>ID</th>
                  <th>User</th>
                  <th>Book</th>
                  <th>Quantity</th>
                  <th>Penalty</th>
                  <th>Date</th>
                </>
              )}
              {reportType === "clients" && (
                <>
                  <th>ID</th>
                  <th>Username</th>
                  <th>Email</th>
                  <th>Role</th>
                </>
              )}
              {reportType === "newRegistered" && (
                <>
                  <th>ID</th>
                  <th>Username</th>
                  <th>Registered Date</th>
                </>
              )}
            </tr>
          </thead>
          <tbody>
            {currentRows.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center">
                  No data available
                </td>
              </tr>
            ) : (
              currentRows.map((item, index) => (
                <tr key={index}>
                  {reportType === "books" && (
                    <>
                      <td>{item.id}</td>
                      <td>{item.title}</td>
                      <td>{item.author_name}</td>
                      <td>{item.isbn}</td>
                      <td>{item.quantity}</td>
                    </>
                  )}
                  {reportType === "borrowed" && (
                    <>
                      <td>{item.id}</td>
                      <td>{item.username}</td>
                      <td>{item.book_title}</td>
                      <td>{item.quantity}</td>
                      <td>
                        {item.penalty > 0 ? (
                          <span className="badge bg-danger">${item.penalty}</span>
                        ) : (
                          <span className="badge bg-success">No Penalty</span>
                        )}
                      </td>
                      <td>{new Date(item.date).toLocaleString()}</td>
                    </>
                  )}
                  {reportType === "clients" && (
                    <>
                      <td>{item.id}</td>
                      <td>{item.username}</td>
                      <td>{item.email || "-"}</td>
                      <td>{item.role}</td>
                    </>
                  )}
                  {reportType === "newRegistered" && (
                    <>
                      <td>{item.id}</td>
                      <td>{item.username}</td>
                      <td>{new Date(item.created_at).toLocaleDateString()}</td>
                    </>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination controls */}
      {totalPages > 1 && (
        <div className="d-flex justify-content-center mt-3">
          <button
            className="btn btn-outline-primary mx-1"
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            Prev
          </button>
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i + 1}
              className={`btn mx-1 ${
                currentPage === i + 1 ? "btn-primary" : "btn-outline-primary"
              }`}
              onClick={() => handlePageChange(i + 1)}
            >
              {i + 1}
            </button>
          ))}
          <button
            className="btn btn-outline-primary mx-1"
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
