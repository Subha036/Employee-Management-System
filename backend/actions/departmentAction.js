import departmentService from '../services/departmentService.js';

class DepartmentAction {
  async addDepartment(req, res) {
    try {
      const department = await departmentService.addDepartment(req.body);
      res.status(201).json({
        success: true,
        message: 'Department added successfully',
        data: department
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message || 'Failed to add department',
        error: error.message
      });
    }
  }

  async getAllDepartments(req, res) {
    try {
      const departments = await departmentService.getAllDepartments();
      res.status(200).json({
        success: true,
        data: departments,
        count: departments.length
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Failed to fetch departments',
        error: error.message
      });
    }
  }

  async getDepartmentById(req, res) {
    try {
      const department = await departmentService.getDepartmentById(req.params.id);
      res.status(200).json({
        success: true,
        data: department
      });
    } catch (error) {
      res.status(404).json({
        success: false,
        message: error.message || 'Department not found',
        error: error.message
      });
    }
  }

  async updateDepartment(req, res) {
    try {
      const department = await departmentService.updateDepartment(req.params.id, req.body);
      res.status(200).json({
        success: true,
        message: 'Department updated successfully',
        data: department
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message || 'Failed to update department',
        error: error.message
      });
    }
  }

  async deleteDepartment(req, res) {
    try {
      await departmentService.deleteDepartment(req.params.id);
      res.status(200).json({
        success: true,
        message: 'Department deleted successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message || 'Failed to delete department',
        error: error.message
      });
    }
  }
}

export default new DepartmentAction();