import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export default function SalaryPage() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = () => {
    axios.get("http://localhost:5000/api/employees/list")
      .then(res => {
        if (res.data.success) {
          setEmployees(res.data.data);
        } else {
          setError(res.data.message || 'Failed to fetch employees');
        }
        setLoading(false);
      })
      .catch(err => {
        setError('Failed to fetch employees');
        setLoading(false);
        console.error('Error fetching employees:', err);
      });
  };

  if (loading) return <div className="page-container"><div>Loading...</div></div>;
  if (error) return <div className="page-container"><div>Error: {error}</div></div>;

  return (
    <div className="page-container">
      <div className="page-header">
        <h2 className="page-title">Salary Management</h2>
      </div>

      <div className="salary-overview">
        <div className="overview-cards">
          <div className="overview-card">
            <h4>Total Employees</h4>
            <p className="overview-number">{employees.length}</p>
          </div>
          <div className="overview-card">
            <h4>Total Salary Budget</h4>
            <p className="overview-number">
              ${employees.reduce((sum, emp) => sum + (emp.salary || 0), 0).toLocaleString()}
            </p>
          </div>
          <div className="overview-card">
            <h4>Average Salary</h4>
            <p className="overview-number">
              ${employees.length > 0
                ? Math.round(employees.reduce((sum, emp) => sum + (emp.salary || 0), 0) / employees.length).toLocaleString()
                : '0'
              }
            </p>
          </div>
        </div>
      </div>

      <div className="salary-table-container">
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>Employee ID</th>
              <th>Name</th>
              <th>Department</th>
              <th>Current Salary</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.length === 0 ? (
              <tr>
                <td colSpan="5" align="center">No employees found</td>
              </tr>
            ) : (
              employees.map((emp) => (
                <tr key={emp._id}>
                  <td>{emp.empId}</td>
                  <td>{emp.name}</td>
                  <td>{emp.department}</td>
                  <td>${emp.salary ? emp.salary.toLocaleString() : 'Not set'}</td>
                  <td>
                    <Link
                      to={`/admin-dashboard/employee/salary/${emp._id}`}
                      className="btn btn-salary btn-sm"
                    >
                      Update Salary
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}



