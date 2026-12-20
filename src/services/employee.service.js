const Employee = require('../models/Employee');

class EmployeeService {
  async getAll(query = {}) {
    const { department, status, search, page = 1, limit = 20 } = query;
    const filter = {};
    if (department) filter.department = new RegExp(department, 'i');
    if (status)     filter.status = status;
    if (search)     filter.$or = [
      { name:       new RegExp(search, 'i') },
      { employeeId: new RegExp(search, 'i') },
      { email:      new RegExp(search, 'i') }
    ];

    const skip  = (Number(page) - 1) * Number(limit);
    const total = await Employee.countDocuments(filter);
    const data  = await Employee.find(filter)
      .populate('reportingTo', 'name employeeId designation')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    return { data, total, page: Number(page), totalPages: Math.ceil(total / Number(limit)) };
  }

  async getById(id) {
    console.log(id)
    const emp = await Employee.findById(id).populate('reportingTo', 'name employeeId designation');
    if (!emp) throw Object.assign(new Error('Employee not found'), { statusCode: 404 });
    return emp;
  }

  async getByUserId(userId) {
    return Employee.findOne({ userId }).populate('reportingTo', 'name employeeId');
  }

  async create(data) {
    const existing = await Employee.findOne({
      $or: [{ employeeId: data.employeeId }, { email: data.email }]
    });

    if (existing) {
      throw Object.assign(new Error(
        existing.employeeId === data.employeeId.toUpperCase()
          ? 'Employee ID already exists'
          : 'Email already registered'
      ), { statusCode: 409 });
    }
    return Employee.create(data);
  }

  async update(id, data) {
    const emp = await Employee.findByIdAndUpdate(id, data, { new: true, runValidators: true });
    if (!emp) throw Object.assign(new Error('Employee not found'), { statusCode: 404 });
    return emp;
  }

  async delete(id) {
    const emp = await Employee.findByIdAndUpdate(id, { status: 'Inactive' }, { new: true });
    if (!emp) throw Object.assign(new Error('Employee not found'), { statusCode: 404 });
    return emp;
  }


  async getDepartments() {
    return Employee.distinct('department');
  }
}

module.exports = new EmployeeService();
