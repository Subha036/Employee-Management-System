import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchDepartments, addDepartment, deleteDepartment } from "../store/slices/departmentSlice";
import { fetchEmployees } from "../store/slices/employeeSlice";

export default function DepartmentsPage() {
  const dispatch = useDispatch();
  const { items: departments, loading: deptLoading, error: deptError } = useSelector(state => state.departments);
  const { items: employees, loading: empLoading } = useSelector(state => state.employees);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', description: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    dispatch(fetchDepartments());
    dispatch(fetchEmployees());
  }, [dispatch]);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await dispatch(addDepartment(formData)).unwrap();
      setShowForm(false);
      setFormData({ name: '', description: '' });
    } catch (error) {
      console.error('Error adding department:', error);
      alert('Failed to add department: ' + (error?.message || 'Unknown error'));
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (deptId) => {
    if (window.confirm('Are you sure you want to delete this department?')) {
      try {
        await dispatch(deleteDepartment(deptId)).unwrap();
      } catch (error) {
        console.error('Error deleting department:', error);
        alert('Failed to delete department: ' + (error?.message || 'Unknown error'));
      }
    }
  };

  // Group employees by department
  const departmentStats = employees.reduce((acc, emp) => {
    const dept = emp.department || 'Unassigned';
    if (!acc[dept]) {
      acc[dept] = {
        count: 0,
        totalSalary: 0,
        employees: []
      };
    }
    acc[dept].count++;
    acc[dept].totalSalary += emp.salary || 0;
    acc[dept].employees.push(emp);
    return acc;
  }, {});

  if (deptLoading || empLoading) return <div className="page-container"><div>Loading...</div></div>;
  if (deptError) return <div className="page-container"><div>Error: {deptError}</div></div>;

  return (
    <div className="page-container">
      <div className="page-header">
        <h2 className="page-title">Department Management</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="btn btn-primary"
        >
          {showForm ? 'Cancel' : 'Add Department'}
        </button>
      </div>

      {showForm && (
        <div className="form-card">
          <h4>Add New Department</h4>
          <form onSubmit={handleSubmit}>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Department Name</label>
                <input
                  type="text"
                  className="form-control"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter department name"
                />
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label">Description</label>
                <input
                  type="text"
                  className="form-control"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Enter description (optional)"
                />
              </div>
            </div>
            <div className="form-actions">
              <button
                type="submit"
                className="btn btn-success"
                disabled={submitting}
              >
                {submitting ? 'Adding...' : 'Add Department'}
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="departments-overview">
        <div className="overview-cards">
          <div className="overview-card">
            <h4>Total Departments</h4>
            <p className="overview-number">{departments.length}</p>
          </div>
          <div className="overview-card">
            <h4>Total Employees</h4>
            <p className="overview-number">{employees.length}</p>
          </div>
        </div>
      </div>

      <div className="departments-list">
        <h4>Departments</h4>
        <div className="table-container">
          <table className="departments-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Description</th>
                <th>Employees</th>
                <th>Total Salary</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {departments.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center">No departments found</td>
                </tr>
              ) : (
                departments.map((dept) => {
                  const stats = departmentStats[dept.name] || { count: 0, totalSalary: 0, employees: [] };
                  return (
                    <tr key={dept._id}>
                      <td>{dept.name}</td>
                      <td>{dept.description || 'N/A'}</td>
                      <td>{stats.count}</td>
                      <td>${stats.totalSalary.toLocaleString()}</td>
                      <td>
                        <button
                          onClick={() => handleDelete(dept._id)}
                          className="btn btn-sm btn-danger"
                        >
                          <i className="bi bi-trash"></i> Delete
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="departments-grid">
        {departments.map((dept) => {
          const stats = departmentStats[dept.name] || { count: 0, totalSalary: 0, employees: [] };
          return (
            <div key={dept._id} className="department-card">
              <div className="department-header">
                <h3>{dept.name}</h3>
                <div className="department-stats">
                  <span className="stat-item">
                    <i className="bi bi-people"></i> {stats.count} employees
                  </span>
                  <span className="stat-item">
                    <i className="bi bi-cash"></i> ${stats.totalSalary.toLocaleString()}
                  </span>
                </div>
              </div>

              {stats.employees.length > 0 && (
                <div className="department-employees">
                  <h4>Employees:</h4>
                  <div className="employee-list">
                    {stats.employees.slice(0, 5).map(emp => (
                      <div key={emp._id} className="employee-item">
                        <div className="employee-info">
                          <span className="employee-name">{emp.name}</span>
                          <span className="employee-id">({emp.empId})</span>
                        </div>
                        <div className="employee-salary">
                          ${emp.salary ? emp.salary.toLocaleString() : 'N/A'}
                        </div>
                      </div>
                    ))}
                    {stats.employees.length > 5 && (
                      <div className="employee-item">
                        <span className="text-muted">... and {stats.employees.length - 5} more</span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}




