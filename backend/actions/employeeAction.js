import employeeService from '../services/employeeService.js';

class EmployeeAction {
  async addEmployee(req, res) {
    try {
      const employee = await employeeService.addEmployee(req.body);
      res.status(201).json({
        success: true,
        message: 'Employee added successfully',
        data: employee
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message || 'Failed to add employee',
        error: error.message
      });
    }
  }

  async getAllEmployees(req, res) {
    try {
      const employees = await employeeService.getAllEmployees();
      res.status(200).json({
        success: true,
        data: employees,
        count: employees.length
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Failed to fetch employees',
        error: error.message
      });
    }
  }

  async getEmployeeById(req, res) {
    try {
      const employee = await employeeService.getEmployeeById(req.params.id);
      res.status(200).json({
        success: true,
        data: employee
      });
    } catch (error) {
      res.status(404).json({
        success: false,
        message: error.message || 'Employee not found',
        error: error.message
      });
    }
  }

  async updateEmployee(req, res) {
    try {
      const employee = await employeeService.updateEmployee(req.params.id, req.body);
      res.status(200).json({
        success: true,
        message: 'Employee updated successfully',
        data: employee
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message || 'Failed to update employee',
        error: error.message
      });
    }
  }

  async deleteEmployee(req, res) {
    try {
      await employeeService.deleteEmployee(req.params.id);
      res.status(200).json({
        success: true,
        message: 'Employee deleted successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message || 'Failed to delete employee',
        error: error.message
      });
    }
  }

  async searchEmployees(req, res) {
    try {
      const { empId } = req.query;
      const employees = await employeeService.searchEmployees(empId);
      res.status(200).json({
        success: true,
        data: employees,
        count: employees.length
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Failed to search employees',
        error: error.message
      });
    }
  }

  async updateSalary(req, res) {
    try {
      const employee = await employeeService.updateSalary(req.params.id, req.body.salary);
      res.status(200).json({
        success: true,
        message: 'Salary updated successfully',
        data: employee
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message || 'Failed to update salary',
        error: error.message
      });
    }
  }

  async applyLeave(req, res) {
    try {
      const leave = await employeeService.applyLeave(req.params.id, req.body);
      res.status(200).json({
        success: true,
        message: 'Leave applied successfully',
        data: leave
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message || 'Failed to apply leave',
        error: error.message
      });
    }
  }
}

export default new EmployeeAction();

