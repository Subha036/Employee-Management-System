import Leave from '../models/Leave.js';

class LeaveRepository {
  async create(leaveData) {
    try {
      const leave = new Leave(leaveData);
      return await leave.save();
    } catch (error) {
      throw error;
    }
  }

  async findAll() {
    try {
      return await Leave.find().populate('employeeId', 'name empId').sort({ createdAt: -1 });
    } catch (error) {
      throw error;
    }
  }

  async findById(id) {
    try {
      return await Leave.findById(id).populate('employeeId');
    } catch (error) {
      throw error;
    }
  }

  async update(id, leaveData) {
    try {
      return await Leave.findByIdAndUpdate(id, leaveData, { new: true });
    } catch (error) {
      throw error;
    }
  }

  async delete(id) {
    try {
      return await Leave.findByIdAndDelete(id);
    } catch (error) {
      throw error;
    }
  }
}

export default new LeaveRepository();