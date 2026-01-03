import leaveRepository from '../repositories/leaveRepository.js';

class LeaveService {
  async createLeave(leaveData) {
    try {
      return await leaveRepository.create(leaveData);
    } catch (error) {
      throw error;
    }
  }

  async getAllLeaves() {
    try {
      return await leaveRepository.findAll();
    } catch (error) {
      throw error;
    }
  }

  async getLeaveById(id) {
    try {
      const leave = await leaveRepository.findById(id);
      if (!leave) {
        throw new Error('Leave not found');
      }
      return leave;
    } catch (error) {
      throw error;
    }
  }

  async updateLeave(id, leaveData) {
    try {
      const leave = await leaveRepository.findById(id);
      if (!leave) {
        throw new Error('Leave not found');
      }
      return await leaveRepository.update(id, leaveData);
    } catch (error) {
      throw error;
    }
  }

  async deleteLeave(id) {
    try {
      const leave = await leaveRepository.findById(id);
      if (!leave) {
        throw new Error('Leave not found');
      }
      return await leaveRepository.delete(id);
    } catch (error) {
      throw error;
    }
  }
}

export default new LeaveService();