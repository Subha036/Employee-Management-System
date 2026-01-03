import employeeRepository from '../repositories/employeeRepository.js';
import bcrypt from 'bcryptjs';

class EmployeeService {
  async addEmployee(employeeData) {
    try {
      // Check if employee with same email or empId exists
      const existingEmployee = await employeeRepository.findByEmpId(employeeData.empId);
      if (existingEmployee) {
        throw new Error('Employee with this ID already exists');
      }

      // Hash password
      if (employeeData.password) {
        employeeData.password = await bcrypt.hash(employeeData.password, 10);
      }

      return await employeeRepository.create(employeeData);
    } catch (error) {
      throw error;
    }
  }

  async getAllEmployees() {
    try {
      return await employeeRepository.findAll();
    } catch (error) {
      throw error;
    }
  }

  async getEmployeeById(id) {
    try {
      const employee = await employeeRepository.findById(id);
      if (!employee) {
        throw new Error('Employee not found');
      }
      return employee;
    } catch (error) {
      throw error;
    }
  }

  async updateEmployee(id, employeeData) {
    try {
      const employee = await employeeRepository.findById(id);
      if (!employee) {
        throw new Error('Employee not found');
      }

      // Hash password if provided
      if (employeeData.password) {
        employeeData.password = await bcrypt.hash(employeeData.password, 10);
      }

      return await employeeRepository.update(id, employeeData);
    } catch (error) {
      throw error;
    }
  }

  async deleteEmployee(id) {
    try {
      const employee = await employeeRepository.findById(id);
      if (!employee) {
        throw new Error('Employee not found');
      }
      return await employeeRepository.delete(id);
    } catch (error) {
      throw error;
    }
  }

  async searchEmployees(empId) {
    try {
      return await employeeRepository.searchByEmpId(empId);
    } catch (error) {
      throw error;
    }
  }

  async updateSalary(id, salary) {
    try {
      const employee = await employeeRepository.findById(id);
      if (!employee) {
        throw new Error('Employee not found');
      }
      return await employeeRepository.updateSalary(id, salary);
    } catch (error) {
      throw error;
    }
  }

  async applyLeave(id, leaveData) {
    try {
      const employee = await employeeRepository.findById(id);
      if (!employee) {
        throw new Error('Employee not found');
      }
      // Create leave in Leave collection
      const leave = await employeeRepository.applyLeave(id, leaveData);
      return leave;
    } catch (error) {
      throw error;
    }
  }
}

export default new EmployeeService();
