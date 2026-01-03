import React from 'react'
import { NavLink, useLocation } from 'react-router-dom'

const Sidebar = () => {
  const location = useLocation()

  const menuItems = [
    { path: '/admin-dashboard', icon: 'bi-speedometer2', label: 'Dashboard' },
    { path: '/admin-dashboard/employees', icon: 'bi-people', label: 'Employees' },
    { path: '/admin-dashboard/departments', icon: 'bi-building', label: 'Departments' },
    { path: '/admin-dashboard/leaves', icon: 'bi-calendar', label: 'Leaves' },
    { path: '/admin-dashboard/salary', icon: 'bi-cash-stack', label: 'Salary' },
    { path: '/admin-dashboard/settings', icon: 'bi-gear', label: 'Setting' },
  ]

  const isActive = (path) => {
    if (path === '/admin-dashboard') {
      return location.pathname === '/admin-dashboard' || location.pathname === '/admin-dashboard/'
    }
    return location.pathname.startsWith(path)
  }

  return (
    <div className="sidebar">
      <ul className="sidebar-menu">
        {menuItems.map((item) => (
          <li key={item.path}>
            <NavLink
              to={item.path}
              className={({ isActive: active }) => 
                `sidebar-item ${active || isActive(item.path) ? 'active' : ''}`
              }
            >
              <i className={`bi ${item.icon}`}></i>
              <span>{item.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Sidebar

