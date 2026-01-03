import express from 'express';
const router = express.Router();
import departmentAction from '../actions/departmentAction.js';

// ADD DEPARTMENT
router.post('/add', departmentAction.addDepartment.bind(departmentAction));

// LIST DEPARTMENTS
router.get('/list', departmentAction.getAllDepartments.bind(departmentAction));

// GET DEPARTMENT BY ID
router.get('/:id', departmentAction.getDepartmentById.bind(departmentAction));

// UPDATE DEPARTMENT
router.put('/:id', departmentAction.updateDepartment.bind(departmentAction));

// DELETE DEPARTMENT
router.delete('/:id', departmentAction.deleteDepartment.bind(departmentAction));

export default router;