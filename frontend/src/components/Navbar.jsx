import React from 'react'
import { useNavigate } from 'react-router-dom'

const Navbar = () => {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated')
    navigate('/login')
  }

  return (
    <nav className="navbar-custom">
      <div className="container-fluid">
        <div className="navbar-brand-custom">Employee MS</div>
        <div className="navbar-center">Welcome, Admin</div>
        <button className="btn-logout" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  )
}

export default Navbar

