// backend/controllers/employeeController.js
const Employee = require('../models/Employee'); // adjust path if your model path differs

// GET /api/employees/:id
exports.getEmployeeById = async (req, res) => {
  try {
    const emp = await Employee.findById(req.params.id).lean();
    if (!emp) return res.status(404).json({ message: "Employee not found" });
    return res.json({ data: emp });
  } catch (err) {
    console.error("getEmployeeById error:", err);
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};

// PUT /api/employees/:id
exports.updateEmployee = async (req, res) => {
  try {
    const updates = req.body;
    const emp = await Employee.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true }).lean();
    if (!emp) return res.status(404).json({ message: "Employee not found" });
    return res.json({ message: "Updated", data: emp });
  } catch (err) {
    console.error("updateEmployee error:", err);
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};

// POST /api/employees/salary/:id
exports.updateSalary = async (req, res) => {
  try {
    const { salary } = req.body;
    if (salary === undefined) return res.status(400).json({ message: "Salary is required" });

    const emp = await Employee.findById(req.params.id);
    if (!emp) return res.status(404).json({ message: "Employee not found" });

    emp.salary = salary;
    await emp.save();
    return res.json({ message: "Salary updated", data: emp });
  } catch (err) {
    console.error("updateSalary error:", err);
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};

// POST /api/employees/leave/:id
exports.applyLeave = async (req, res) => {
  try {
    // Expect a leave payload (example: { from, to, type, reason })
    const leaveData = req.body;
    const emp = await Employee.findById(req.params.id);
    if (!emp) return res.status(404).json({ message: "Employee not found" });

    // You can store leaves as an array field on employee document: emp.leaves = []
    emp.leaves = emp.leaves || [];
    emp.leaves.push({
      ...leaveData,
      appliedAt: new Date()
    });

    await emp.save();
    return res.json({ message: "Leave applied", data: emp });
  } catch (err) {
    console.error("applyLeave error:", err);
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};
