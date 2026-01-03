import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

export default function EmployeeView() {
  const { id } = useParams();
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`http://localhost:5001/api/employees/${id}`)
      .then(res => {
        if (res.data.success) {
          setEmployee(res.data.data);
        }
      })
      .catch(err => console.error('Error fetching employee:', err))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="page-container"><div>Loading...</div></div>;
  if (!employee) return <div className="page-container"><div>Employee not found</div></div>;

  return (
    <div className="page-container">
      <div className="page-header">
        <h2 className="page-title">Employee Details</h2>
        <div className="header-actions">
          <Link to={`/admin-dashboard/employee/edit/${id}`} className="btn btn-warning">
            <i className="bi bi-pencil"></i> Edit
          </Link>
          <Link to="/admin-dashboard/employees" className="btn btn-secondary">
            <i className="bi bi-arrow-left"></i> Back to List
          </Link>
        </div>
      </div>

      <div className="employee-details">
        <div className="employee-profile">
          <div className="profile-image">
            <img
              src={employee.image || '/default-avatar.png'}
              alt={employee.name}
              className="employee-avatar-large"
            />
          </div>
          <div className="profile-info">
            <h3>{employee.name}</h3>
            <p className="employee-id">ID: {employee.empId}</p>
            <p className="designation">{employee.designation}</p>
          </div>
        </div>

        <div className="details-grid">
          <div className="detail-section">
            <h4>Personal Information</h4>
            <div className="detail-row">
              <span className="label">Email:</span>
              <span className="value">{employee.email}</span>
            </div>
            <div className="detail-row">
              <span className="label">Date of Birth:</span>
              <span className="value">{new Date(employee.dob).toLocaleDateString()}</span>
            </div>
            <div className="detail-row">
              <span className="label">Gender:</span>
              <span className="value">{employee.gender}</span>
            </div>
            <div className="detail-row">
              <span className="label">Marital Status:</span>
              <span className="value">{employee.maritalStatus}</span>
            </div>
          </div>

          <div className="detail-section">
            <h4>Employment Details</h4>
            <div className="detail-row">
              <span className="label">Department:</span>
              <span className="value">{employee.department}</span>
            </div>
            <div className="detail-row">
              <span className="label">Designation:</span>
              <span className="value">{employee.designation}</span>
            </div>
            <div className="detail-row">
              <span className="label">Salary:</span>
              <span className="value">${employee.salary?.toLocaleString()}</span>
            </div>
            <div className="detail-row">
              <span className="label">Joined:</span>
              <span className="value">{new Date(employee.createdAt).toLocaleDateString()}</span>
            </div>
          </div>
        </div>

        <div className="quick-actions">
          <Link to={`/admin-dashboard/employee/salary/${id}`} className="btn btn-success">
            <i className="bi bi-cash"></i> Update Salary
          </Link>
          <Link to={`/admin-dashboard/employee/leave/${id}`} className="btn btn-primary">
            <i className="bi bi-calendar"></i> Apply Leave
          </Link>
        </div>
      </div>
    </div>
  );
}
