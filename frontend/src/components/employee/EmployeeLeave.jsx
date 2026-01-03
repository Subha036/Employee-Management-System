import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { applyLeave } from "../../store/slices/employeeSlice";

export default function EmployeeLeave() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [employee, setEmployee] = useState(null);
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    type: "Sick",
    from: "",
    to: "",
    reason: ""
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchEmployeeAndLeaves();
  }, [id]);

  const fetchEmployeeAndLeaves = async () => {
    try {
      const [employeeRes, leavesRes] = await Promise.all([
        fetch(`http://localhost:5001/api/employees/${id}`),
        fetch(`http://localhost:5001/api/leaves/list`)
      ]);

      const employeeData = await employeeRes.json();
      const leavesData = await leavesRes.json();

      if (employeeData.success) {
        setEmployee(employeeData.data);
      }

      if (leavesData.success) {
        // Filter leaves for this employee
        const employeeLeaves = leavesData.data.filter(leave => leave.employeeId._id === id);
        setLeaves(employeeLeaves);
      }
    } catch (err) {
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await dispatch(applyLeave({ id, leaveData: formData })).unwrap();
      alert("Leave applied successfully");
      setShowForm(false);
      setFormData({ type: "Sick", from: "", to: "", reason: "" });
      fetchEmployeeAndLeaves(); // Refresh data
    } catch (error) {
      console.error('Error applying leave:', error);
      alert("Failed to apply leave: " + (error?.message || "Unknown error"));
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="page-container"><div>Loading...</div></div>;
  if (!employee) return <div className="page-container"><div>Employee not found</div></div>;

  return (
    <div className="page-container">
      <div className="page-header">
        <h2 className="page-title">Leave Management</h2>
        <div className="header-actions">
          <Link to={`/admin-dashboard/employee/view/${id}`} className="btn btn-secondary">
            <i className="bi bi-arrow-left"></i> Back to Profile
          </Link>
        </div>
      </div>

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

      <div className="leave-management">
        <div className="leave-actions">
          <button
            onClick={() => setShowForm(!showForm)}
            className="btn btn-primary"
          >
            {showForm ? 'Cancel' : 'Apply for Leave'}
          </button>
        </div>

        {showForm && (
          <div className="leave-form-card">
            <h4>Apply for Leave</h4>
            <form onSubmit={handleSubmit}>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Leave Type</label>
                  <select
                    name="type"
                    className="form-select"
                    value={formData.type}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="Sick">Sick Leave</option>
                    <option value="Vacation">Vacation Leave</option>
                    <option value="Personal">Personal Leave</option>
                    <option value="Maternity">Maternity Leave</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">From Date</label>
                  <input
                    type="date"
                    name="from"
                    className="form-control"
                    value={formData.from}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">To Date</label>
                  <input
                    type="date"
                    name="to"
                    className="form-control"
                    value={formData.to}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Reason</label>
                  <textarea
                    name="reason"
                    className="form-control"
                    value={formData.reason}
                    onChange={handleInputChange}
                    required
                    rows="3"
                    placeholder="Please provide a reason for your leave"
                  />
                </div>
              </div>

              <div className="form-actions">
                <button
                  type="submit"
                  className="btn btn-success"
                  disabled={submitting}
                >
                  {submitting ? 'Submitting...' : 'Submit Leave Application'}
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

        <div className="leave-history">
          <h4>Leave History</h4>
          <div className="table-container">
            <table className="leave-table">
              <thead>
                <tr>
                  <th>Type</th>
                  <th>From</th>
                  <th>To</th>
                  <th>Reason</th>
                  <th>Status</th>
                  <th>Applied On</th>
                </tr>
              </thead>
              <tbody>
                {leaves.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="text-center">No leave records found</td>
                  </tr>
                ) : (
                  leaves.map((leave, index) => (
                    <tr key={leave._id || index}>
                      <td>{leave.type}</td>
                      <td>{new Date(leave.from).toLocaleDateString()}</td>
                      <td>{new Date(leave.to).toLocaleDateString()}</td>
                      <td>{leave.reason}</td>
                      <td>
                        <span className={`status-badge status-${leave.status?.toLowerCase() || 'pending'}`}>
                          {leave.status || 'Pending'}
                        </span>
                      </td>
                      <td>{new Date(leave.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
