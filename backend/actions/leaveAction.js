import leaveService from '../services/leaveService.js';

class LeaveAction {
  async getAllLeaves(req, res) {
    try {
      const leaves = await leaveService.getAllLeaves();
      res.status(200).json({
        success: true,
        data: leaves,
        count: leaves.length
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Failed to fetch leaves',
        error: error.message
      });
    }
  }

  async getLeaveById(req, res) {
    try {
      const leave = await leaveService.getLeaveById(req.params.id);
      res.status(200).json({
        success: true,
        data: leave
      });
    } catch (error) {
      res.status(404).json({
        success: false,
        message: error.message || 'Leave not found',
        error: error.message
      });
    }
  }

  async updateLeave(req, res) {
    try {
      const leave = await leaveService.updateLeave(req.params.id, req.body);
      res.status(200).json({
        success: true,
        message: 'Leave updated successfully',
        data: leave
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message || 'Failed to update leave',
        error: error.message
      });
    }
  }

  async deleteLeave(req, res) {
    try {
      await leaveService.deleteLeave(req.params.id);
      res.status(200).json({
        success: true,
        message: 'Leave deleted successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message || 'Failed to delete leave',
        error: error.message
      });
    }
  }
}

export default new LeaveAction();