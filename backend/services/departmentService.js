import departmentRepository from '../repositories/departmentRepository.js';

class DepartmentService {
  async addDepartment(departmentData) {
    try {
      // Check if department with same name exists
      const existingDepartment = await departmentRepository.findAll();
      const duplicate = existingDepartment.find(dep => dep.name.toLowerCase() === departmentData.name.toLowerCase());
      if (duplicate) {
        throw new Error('Department with this name already exists');
      }

      return await departmentRepository.create(departmentData);
    } catch (error) {
      throw error;
    }
  }

  async getAllDepartments() {
    try {
      return await departmentRepository.findAll();
    } catch (error) {
      throw error;
    }
  }

  async getDepartmentById(id) {
    try {
      const department = await departmentRepository.findById(id);
      if (!department) {
        throw new Error('Department not found');
      }
      return department;
    } catch (error) {
      throw error;
    }
  }

  async updateDepartment(id, departmentData) {
    try {
      const department = await departmentRepository.findById(id);
      if (!department) {
        throw new Error('Department not found');
      }

      return await departmentRepository.update(id, departmentData);
    } catch (error) {
      throw error;
    }
  }

  async deleteDepartment(id) {
    try {
      const department = await departmentRepository.findById(id);
      if (!department) {
        throw new Error('Department not found');
      }
      return await departmentRepository.delete(id);
    } catch (error) {
      throw error;
    }
  }
}

export default new DepartmentService();