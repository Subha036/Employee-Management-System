import React, { useEffect, useState } from 'react';
import axios from 'axios';

const DashboardOverview = () => {
  const [stats, setStats] = useState({
    totalEmployees: 0,
    totalDepartments: 0,
    totalSalary: 0,
    activeLeaves: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      // Fetch employees
      const employeesResponse = await axios.get('http://localhost:5001/api/employees/list');
      const employees = employeesResponse.data.success ? employeesResponse.data.data : [];

      // Fetch departments
      const departmentsResponse = await axios.get('http://localhost:5001/api/departments/list');
      const departments = departmentsResponse.data.success ? departmentsResponse.data.data : [];

      // Fetch leaves
      const leavesResponse = await axios.get('http://localhost:5001/api/leaves/list');
      const leaves = leavesResponse.data.success ? leavesResponse.data.data : [];

      // Calculate stats
      const totalEmployees = employees.length;
      const totalDepartments = departments.length;
      const totalSalary = employees.reduce((sum, emp) => sum + (emp.salary || 0), 0);

      // Count active leaves (leaves with future end dates)
      const activeLeaves = leaves.filter(leave => new Date(leave.to) >= new Date()).length;

      setStats({
        totalEmployees,
        totalDepartments,
        totalSalary,
        activeLeaves
      });
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="page-container">
        <h2 className="page-title">Dashboard</h2>
        <div>Loading...</div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <h2 className="page-title">Dashboard Overview</h2>

      <div className="dashboard-stats">
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">
              <i className="bi bi-people-fill"></i>
            </div>
            <div className="stat-content">
              <h3>{stats.totalEmployees}</h3>
              <p>Total Employees</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <i className="bi bi-building"></i>
            </div>
            <div className="stat-content">
              <h3>{stats.totalDepartments}</h3>
              <p>Departments</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <i className="bi bi-cash-stack"></i>
            </div>
            <div className="stat-content">
              <h3>${stats.totalSalary.toLocaleString()}</h3>
              <p>Total Salary Budget</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <i className="bi bi-calendar-check"></i>
            </div>
            <div className="stat-content">
              <h3>{stats.activeLeaves}</h3>
              <p>Active Leaves</p>
            </div>
          </div>
        </div>
      </div>

      <div className="dashboard-sections">
        <div className="dashboard-section">
          <h3>Quick Actions</h3>
          <div className="action-buttons">
            <a href="/admin-dashboard/add-new-employee" className="btn btn-primary">
              <i className="bi bi-plus-circle"></i> Add New Employee
            </a>
            <a href="/admin-dashboard/employees" className="btn btn-secondary">
              <i className="bi bi-list-ul"></i> View All Employees
            </a>
            <a href="/admin-dashboard/leaves" className="btn btn-info">
              <i className="bi bi-calendar"></i> Manage Leaves
            </a>
          </div>
        </div>

        <div className="dashboard-section">
          <h3>Recent Activity</h3>
          <div className="activity-list">
            <p>Welcome to the Employee Management System!</p>
            <p>Add employees to get started with managing your workforce.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;