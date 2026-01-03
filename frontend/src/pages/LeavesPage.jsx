

import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchLeaves, updateLeave, deleteLeave } from "../store/slices/leaveSlice";

export default function LeavesPage() {
  const dispatch = useDispatch();
  const { items: leaves, loading, error } = useSelector(state => state.leaves);
  const [statusFilter, setStatusFilter] = useState('All');

  useEffect(() => {
    dispatch(fetchLeaves());
  }, [dispatch]);

  const handleStatusChange = async (leaveId, newStatus) => {
    try {
      await dispatch(updateLeave({ id: leaveId, data: { status: newStatus } })).unwrap();
    } catch (error) {
      console.error('Error updating leave status:', error);
      alert('Failed to update leave status: ' + (error?.message || 'Unknown error'));
    }
  };

  const handleDelete = async (leaveId) => {
    if (window.confirm('Are you sure you want to delete this leave application?')) {
      try {
        await dispatch(deleteLeave(leaveId)).unwrap();
      } catch (error) {
        console.error('Error deleting leave:', error);
        alert('Failed to delete leave: ' + (error?.message || 'Unknown error'));
      }
    }
  };

  const filteredLeaves = statusFilter === 'All'
    ? leaves
    : leaves.filter(leave => leave.status === statusFilter);

  if (loading) return <div className="page-container"><div>Loading...</div></div>;
  if (error) return <div className="page-container"><div>Error: {error}</div></div>;

  return (
    <div className="page-container">
      <div className="page-header">
        <h2 className="page-title">Leave Management</h2>
        <div className="filter-controls">
          <label>Filter by Status:</label>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="form-select"
          >
            <option value="All">All</option>
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>
      </div>

      <div className="leaves-overview">
        <div className="overview-cards">
          <div className="overview-card">
            <h4>Total Leaves</h4>
            <p className="overview-number">{leaves.length}</p>
          </div>
          <div className="overview-card">
            <h4>Pending</h4>
            <p className="overview-number">{leaves.filter(l => l.status === 'Pending').length}</p>
          </div>
          <div className="overview-card">
            <h4>Approved</h4>
            <p className="overview-number">{leaves.filter(l => l.status === 'Approved').length}</p>
          </div>
          <div className="overview-card">
            <h4>Rejected</h4>
            <p className="overview-number">{leaves.filter(l => l.status === 'Rejected').length}</p>
          </div>
        </div>
      </div>

      <div className="table-container">
        <table className="leaves-table">
          <thead>
            <tr>
              <th>Employee Name</th>
              <th>Employee ID</th>
              <th>Leave Type</th>
              <th>From</th>
              <th>To</th>
              <th>Reason</th>
              <th>Status</th>
              <th>Applied On</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredLeaves.length === 0 ? (
              <tr>
                <td colSpan="9" className="text-center">No leaves found</td>
              </tr>
            ) : (
              filteredLeaves.map((leave) => (
                <tr key={leave._id}>
                  <td>{leave.employeeId.name}</td>
                  <td>{leave.employeeId.empId}</td>
                  <td>{leave.type}</td>
                  <td>{new Date(leave.from).toLocaleDateString()}</td>
                  <td>{new Date(leave.to).toLocaleDateString()}</td>
                  <td>{leave.reason}</td>
                  <td>
                    <select
                      value={leave.status}
                      onChange={(e) => handleStatusChange(leave._id, e.target.value)}
                      className={`status-select status-${leave.status?.toLowerCase() || 'pending'}`}
                    >
                      <option value="Pending">Pending</option>
                      <option value="Approved">Approved</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                  </td>
                  <td>{new Date(leave.createdAt).toLocaleDateString()}</td>
                  <td>
                    <button
                      onClick={() => handleDelete(leave._id)}
                      className="btn btn-sm btn-danger"
                    >
                      <i className="bi bi-trash"></i> Delete
                    </button>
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



