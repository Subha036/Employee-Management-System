import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { updateSalary } from "../../store/slices/employeeSlice";

export default function EmployeeSalary() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [employee, setEmployee] = useState(null);
  const [salary, setSalary] = useState("");
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    fetch(`http://localhost:5001/api/employees/${id}`)
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setEmployee(data.data);
          setSalary(data.data.salary || "");
        }
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching employee:', err);
        setLoading(false);
      });
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setUpdating(true);

    try {
      await dispatch(updateSalary({ id, salary: parseFloat(salary) })).unwrap();
      alert("Salary updated successfully");
      navigate(`/admin-dashboard/employee/view/${id}`);
    } catch (error) {
      console.error('Error updating salary:', error);
      alert("Failed to update salary: " + (error?.message || "Unknown error"));
    } finally {
      setUpdating(false);
    }
  };

  if (loading) return <div className="page-container"><div>Loading...</div></div>;
  if (!employee) return <div className="page-container"><div>Employee not found</div></div>;

  return (
    <div className="page-container">
      <div className="page-header">
        <h2 className="page-title">Update Salary</h2>
        <Link to={`/admin-dashboard/employee/view/${id}`} className="btn btn-secondary">
          <i className="bi bi-arrow-left"></i> Back to Profile
        </Link>
      </div>

      <div className="salary-update-container">
        <div className="employee-info-card">
          <div className="employee-profile">
            <img
              src={employee.image || '/default-avatar.png'}
              alt={employee.name}
              className="employee-avatar"
            />
            <div>
              <h3>{employee.name}</h3>
              <p>ID: {employee.empId}</p>
              <p>{employee.designation}</p>
            </div>
          </div>
        </div>

        <div className="salary-form-card">
          <h4>Current Salary Information</h4>
          <div className="current-salary">
            <div className="salary-display">
              <span className="label">Current Salary:</span>
              <span className="value">${employee.salary?.toLocaleString() || 'Not set'}</span>
            </div>
            <div className="salary-display">
              <span className="label">Department:</span>
              <span className="value">{employee.department}</span>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="salary">New Salary Amount</label>
              <div className="input-group">
                <span className="input-group-text">$</span>
                <input
                  type="number"
                  id="salary"
                  className="form-control"
                  value={salary}
                  onChange={(e) => setSalary(e.target.value)}
                  placeholder="Enter new salary"
                  required
                  min="0"
                  step="0.01"
                />
              </div>
            </div>

            <div className="form-actions">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={updating}
              >
                {updating ? 'Updating...' : 'Update Salary'}
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => navigate(`/admin-dashboard/employee/view/${id}`)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
