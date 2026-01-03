import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { fetchEmployees, searchEmployees } from "../store/slices/employeeSlice";

export default function EmployeeList() {
  const dispatch = useDispatch();
  const { items: employees, loading, error } = useSelector(state => state.employees);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    dispatch(fetchEmployees());
  }, [dispatch]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      dispatch(searchEmployees(searchTerm));
    } else {
      dispatch(fetchEmployees());
    }
  };

  const clearSearch = () => {
    setSearchTerm("");
    dispatch(fetchEmployees());
  };

  // Pagination
  const totalPages = Math.ceil(employees.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedEmployees = employees.slice(startIndex, startIndex + itemsPerPage);

  if (loading) return <div className="page-container"><div>Loading...</div></div>;
  if (error) return <div className="page-container"><div>Error: {error}</div></div>;

  return (
    <div className="page-container">
      <div className="page-header">
        <h2 className="page-title">Employee List</h2>
        <Link to="/admin-dashboard/add-new-employee" className="btn btn-primary">
          <i className="bi bi-plus-circle"></i> Add New Employee
        </Link>
      </div>

      <div className="search-section">
        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            placeholder="Search by Employee ID"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <button type="submit" className="btn btn-secondary">Search</button>
          {searchTerm && (
            <button type="button" onClick={clearSearch} className="btn btn-outline">Clear</button>
          )}
        </form>
      </div>

      <div className="table-container">
        <table className="employee-table">
          <thead>
            <tr>
              <th>S.No</th>
              <th>Image</th>
              <th>Name</th>
              <th>DOB</th>
              <th>Department</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedEmployees.length > 0 ? (
              paginatedEmployees.map((emp, i) => (
                <tr key={emp._id}>
                  <td>{startIndex + i + 1}</td>
                  <td>
                    <img
                      src={emp.image || '/default-avatar.png'}
                      alt={emp.name}
                      className="employee-avatar"
                    />
                  </td>
                  <td>{emp.name}</td>
                  <td>{new Date(emp.dob).toLocaleDateString()}</td>
                  <td>{emp.department}</td>
                  <td className="actions-cell">
                    <Link to={`/admin-dashboard/employee/view/${emp._id}`} className="btn btn-sm btn-info">
                      <i className="bi bi-eye"></i> View
                    </Link>
                    <Link to={`/admin-dashboard/employee/edit/${emp._id}`} className="btn btn-sm btn-warning">
                      <i className="bi bi-pencil"></i> Edit
                    </Link>
                    <Link to={`/admin-dashboard/employee/salary/${emp._id}`} className="btn btn-sm btn-success">
                      <i className="bi bi-cash"></i> Salary
                    </Link>
                    <Link to={`/admin-dashboard/employee/leave/${emp._id}`} className="btn btn-sm btn-primary">
                      <i className="bi bi-calendar"></i> Leave
                    </Link>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center">No employees found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="pagination">
          <button
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="btn btn-outline"
          >
            Previous
          </button>
          <span>Page {currentPage} of {totalPages}</span>
          <button
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="btn btn-outline"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
