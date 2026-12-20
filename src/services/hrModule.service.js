/**
 * Generic service factory for HR modules that follow the apply/approve pattern.
 * Used by: OnDuty, CompOff, Permission, Overtime
 */
const createHrModuleService = (Model, idField = 'date') => ({
  async apply(userId, user, data) {
    return Model.create({ employeeId: userId, employeeName: user.name, employeeCode: user.employeeId, ...data });
  },

  async getMy(userId, query = {}) {
    const filter = { employeeId: userId };
    if (query.status) filter.status = query.status;
    return Model.find(filter).populate('reviewedBy', 'name').sort({ createdAt: -1 });
  },

  async getAll(query = {}) {
    const filter = {};
    if (query.status)     filter.status = query.status;
    if (query.employeeId) filter.employeeId = query.employeeId;
    return Model.find(filter).populate('reviewedBy', 'name').sort({ createdAt: -1 });
  },

  async getById(id) {
    const doc = await Model.findById(id).populate('reviewedBy', 'name');
    if (!doc) throw Object.assign(new Error('Record not found'), { statusCode: 404 });
    return doc;
  },

  async updateStatus(id, adminId, status, remarks) {
    const doc = await Model.findById(id);
    if (!doc) throw Object.assign(new Error('Record not found'), { statusCode: 404 });
    if (doc.status !== 'Pending') throw Object.assign(new Error('Only pending records can be actioned'), { statusCode: 400 });
    return Model.findByIdAndUpdate(id,
      { status, remarks: remarks || '', reviewedBy: adminId, reviewedAt: new Date() },
      { new: true }
    );
  },

  async cancel(id, userId) {
    const doc = await Model.findOne({ _id: id, employeeId: userId });
    if (!doc) throw Object.assign(new Error('Record not found'), { statusCode: 404 });
    if (doc.status !== 'Pending') throw Object.assign(new Error('Only pending records can be cancelled'), { statusCode: 400 });
    return Model.findByIdAndDelete(id);
  }
});

module.exports = createHrModuleService;
