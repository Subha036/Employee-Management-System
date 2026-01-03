import { Routes, Route, Navigate, BrowserRouter } from 'react-router-dom'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import DashboardOverview from './pages/DashboardOverview'
import AddEmployee from './pages/AddEmployee'
import EmployeeList from './pages/EmployeeList'
import SalaryPage from './pages/SalaryPage'
import LeavesPage from './pages/LeavesPage'
import DepartmentsPage from './pages/DepartmentsPage'
import SettingsPage from './pages/SettingsPage'
import EmployeeView from "./components/employee/EmployeeView";
import EmployeeEdit from "./components/employee/EmployeeEdit";
import EmployeeSalary from "./components/employee/EmployeeSalary";
import EmployeeLeave from "./components/employee/EmployeeLeave";


function App() {
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true'

  return (
    <Routes>
  <Route path="/login" element={<Login />} />

  <Route
    path="/admin-dashboard"
    element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" />}
  >
    <Route index element={<DashboardOverview />} />
    <Route path="add-new-employee" element={<AddEmployee />} />
    <Route path="employees" element={<EmployeeList />} />
    <Route path="salary" element={<SalaryPage />} />
    <Route path="leaves" element={<LeavesPage />} />
    <Route path="departments" element={<DepartmentsPage />} />
    <Route path="settings" element={<SettingsPage />} />


    <Route path="employee/view/:id" element={<EmployeeView />} />
    <Route path="employee/edit/:id" element={<EmployeeEdit />} />
    <Route path="employee/salary/:id" element={<EmployeeSalary />} />
    <Route path="employee/leave/:id" element={<EmployeeLeave />} />
  </Route>

  <Route path="/" element={<Navigate to="/login" replace />} />
</Routes>

  )
}

export default App

