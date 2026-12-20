const Leave = require('../models/Leave');

class LeaveService {
  async apply(userId, user, data) {
    const { leaveType, fromDate, toDate, reason } = data;
    const from = new Date(fromDate);
    const to   = new Date(toDate);
    if (from > to) throw Object.assign(new Error('From date must be before or equal to To date'), { statusCode: 400 });

    const diffMs = to - from;
    const days   = Math.ceil(diffMs / (1000 * 60 * 60 * 24)) + 1;

    return Leave.create({
      employeeId:   userId,
      employeeName: user.name,
      employeeCode: user.employeeId,
      leaveType,
      fromDate: from,
      toDate:   to,
      days,
      reason
    });
  }

  async getMyLeaves(userId, query = {}) {
    const { status, year } = query;
    const filter = { employeeId: userId };
    if (status) filter.status = status;
    if (year)   filter.fromDate = { $gte: new Date(`${year}-01-01`), $lte: new Date(`${year}-12-31`) };
    return Leave.find(filter).sort({ createdAt: -1 });
  }

  async getAll(query = {}) {
    const { status, leaveType, employeeId } = query;
    const filter = {};
    if (status)     filter.status = status;
    if (leaveType)  filter.leaveType = leaveType;
    if (employeeId) filter.employeeId = employeeId;
    return Leave.find(filter).populate('reviewedBy', 'name').sort({ createdAt: -1 });
  }

  async updateStatus(id, adminId, status, remarks) {
    const leave = await Leave.findById(id);
    if (!leave) throw Object.assign(new Error('Leave not found'), { statusCode: 404 });
    if (leave.status !== 'Pending') throw Object.assign(new Error('Only pending leaves can be actioned'), { statusCode: 400 });

    return Leave.findByIdAndUpdate(id, {
      status, remarks: remarks || '',
      reviewedBy: adminId, reviewedAt: new Date()
    }, { new: true });
  }

  async cancel(id, userId) {
    const leave = await Leave.findOne({ _id: id, employeeId: userId });
    if (!leave) throw Object.assign(new Error('Leave not found'), { statusCode: 404 });
    if (leave.status !== 'Pending') throw Object.assign(new Error('Only pending leaves can be cancelled'), { statusCode: 400 });
    return Leave.findByIdAndUpdate(id, { status: 'Cancelled' }, { new: true });
  }
}

module.exports = new LeaveService();
