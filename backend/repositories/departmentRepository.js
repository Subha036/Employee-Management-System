import Department from '../models/Department.js';

class DepartmentRepository {
  async create(departmentData) {
    try {
      const department = new Department(departmentData);
      return await department.save();
    } catch (error) {
      throw error;
    }
  }

  async findAll() {
    try {
      return await Department.find().sort({ createdAt: -1 });
    } catch (error) {
      throw error;
    }
  }

  async findById(id) {
    try {
      return await Department.findById(id);
    } catch (error) {
      throw error;
    }
  }

  async update(id, departmentData) {
    try {
      return await Department.findByIdAndUpdate(
        id,
        { $set: departmentData },
        { new: true, runValidators: true }
      );
    } catch (error) {
      throw error;
    }
  }

  async delete(id) {
    try {
      return await Department.findByIdAndDelete(id);
    } catch (error) {
      throw error;
    }
  }
}

export default new DepartmentRepository();