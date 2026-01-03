import express from 'express';
const router = express.Router();
import leaveAction from '../actions/leaveAction.js';

// LIST LEAVES
router.get('/list', leaveAction.getAllLeaves.bind(leaveAction));

// GET LEAVE BY ID
router.get('/:id', leaveAction.getLeaveById.bind(leaveAction));

// UPDATE LEAVE
router.put('/:id', leaveAction.updateLeave.bind(leaveAction));

// DELETE LEAVE
router.delete('/:id', leaveAction.deleteLeave.bind(leaveAction));

export default router;