import Employee from '../models/Employee.js';

class EmployeeRepository {
  async create(employeeData) {
    try {
      const employee = new Employee(employeeData);
      return await employee.save();
    } catch (error) {
      throw error;
    }
  }

  async findAll() {
    try {
      return await Employee.find().sort({ createdAt: -1 });
    } catch (error) {
      throw error;
    }
  }

  async findById(id) {
    try {
      return await Employee.findById(id);
    } catch (error) {
      throw error;
    }
  }

  async findByEmpId(empId) {
    try {
      return await Employee.findOne({ empId });
    } catch (error) {
      throw error;
    }
  }

  async update(id, employeeData) {
    try {
      return await Employee.findByIdAndUpdate(
        id,
        { $set: employeeData },
        { new: true, runValidators: true }
      );
    } catch (error) {
      throw error;
    }
  }

  async delete(id) {
    try {
      return await Employee.findByIdAndDelete(id);
    } catch (error) {
      throw error;
    }
  }

  async searchByEmpId(empId) {
    try {
      return await Employee.find({
        empId: { $regex: empId, $options: 'i' }
      });
    } catch (error) {
      throw error;
    }
  }

  async updateSalary(id, salary) {
    try {
      return await Employee.findByIdAndUpdate(
        id,
        { $set: { salary } },
        { new: true, runValidators: true }
      );
    } catch (error) {
      throw error;
    }
  }

  async applyLeave(id, leaveData) {
    try {
      const employee = await Employee.findById(id);
      if (!employee) {
        throw new Error('Employee not found');
      }

      // Create leave in Leave collection
      const Leave = (await import('../models/Leave.js')).default;
      const leave = new Leave({
        employeeId: id,
        ...leaveData
      });
      return await leave.save();
    } catch (error) {
      throw error;
    }
  }
}

export default new EmployeeRepository();
