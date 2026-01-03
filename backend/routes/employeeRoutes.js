import express from 'express';
const router = express.Router();
import employeeAction from '../actions/employeeAction.js';

// ADD EMPLOYEE
router.post('/add', employeeAction.addEmployee.bind(employeeAction));

// LIST EMPLOYEES (EmployeeList page)
router.get('/list', employeeAction.getAllEmployees.bind(employeeAction));

// SEARCH EMPLOYEE
router.get('/search', employeeAction.searchEmployees.bind(employeeAction));

// VIEW EMPLOYEE
router.get('/:id', employeeAction.getEmployeeById.bind(employeeAction));

// EDIT EMPLOYEE
router.put('/:id', employeeAction.updateEmployee.bind(employeeAction));

// SALARY
router.post('/salary/:id', employeeAction.updateSalary.bind(employeeAction));

// LEAVE
router.post('/leave/:id', employeeAction.applyLeave.bind(employeeAction));

// DELETE EMPLOYEE
router.delete('/:id', employeeAction.deleteEmployee.bind(employeeAction));

export default router;
