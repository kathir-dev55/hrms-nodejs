const Attendance         = require('../models/Attendance');
const AttendanceRegularize = require('../models/AttendanceRegularize');

class AttendanceService {
  // ── Attendance ──────────────────────────────────────────────────────────

  async getMyAttendance(userId, query = {}) {
    const { month, year } = query;
    const filter = { employeeId: userId };
    if (month && year) {
      const start = new Date(year, month - 1, 1);
      const end   = new Date(year, month, 0, 23, 59, 59);
      filter.date = { $gte: start, $lte: end };
    }
    return Attendance.find(filter).sort({ date: -1 });
  }

  async getAllAttendance(query = {}) {
    const { date, employeeId, status } = query;
    const filter = {};
    if (date)       filter.date = new Date(date);
    if (employeeId) filter.employeeId = employeeId;
    if (status)     filter.status = status;
    return Attendance.find(filter).populate('employeeId', 'name employeeId').sort({ date: -1 }).limit(200);
  }

  async checkIn(userId, user) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const existing = await Attendance.findOne({ employeeId: userId, date: today });
    if (existing && existing.checkIn) throw Object.assign(new Error('Already checked in today'), { statusCode: 400 });

    const now = new Date();
    const timeStr = now.toTimeString().slice(0, 5);
    const hour = now.getHours();
    const status = hour < 9 ? 'Present' : hour < 10 ? 'Late' : 'Late';

    if (existing) {
      return Attendance.findByIdAndUpdate(existing._id, { checkIn: timeStr, status }, { new: true });
    }
    return Attendance.create({
      employeeId: userId, employeeName: user.name, employeeCode: user.employeeId,
      date: today, checkIn: timeStr, status, source: 'System'
    });
  }

  async checkOut(userId) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const record = await Attendance.findOne({ employeeId: userId, date: today });
    if (!record || !record.checkIn) throw Object.assign(new Error('No check-in found for today'), { statusCode: 400 });
    if (record.checkOut)            throw Object.assign(new Error('Already checked out today'), { statusCode: 400 });

    const now = new Date();
    const timeStr = now.toTimeString().slice(0, 5);
    const [inH, inM] = record.checkIn.split(':').map(Number);
    const [outH, outM] = timeStr.split(':').map(Number);
    const workHours = parseFloat(((outH * 60 + outM - inH * 60 - inM) / 60).toFixed(2));

    return Attendance.findByIdAndUpdate(record._id, {
      checkOut: timeStr,
      workHours,
      status: workHours < 4 ? 'Half Day' : record.status
    }, { new: true });
  }

  // ── Regularize ───────────────────────────────────────────────────────────

  async applyRegularize(userId, user, data) {
    const { date, requestedCheckIn, requestedCheckOut, reason } = data;
    return AttendanceRegularize.create({
      employeeId: userId, employeeName: user.name, employeeCode: user.employeeId,
      date: new Date(date), requestedCheckIn, requestedCheckOut, reason
    });
  }

  async getMyRegularize(userId) {
    return AttendanceRegularize.find({ employeeId: userId }).sort({ createdAt: -1 });
  }

  async getAllRegularize(query = {}) {
    const filter = {};
    if (query.status) filter.status = query.status;
    return AttendanceRegularize.find(filter).populate('reviewedBy', 'name').sort({ createdAt: -1 });
  }

  async updateRegularizeStatus(id, adminId, status, remarks) {
    const rec = await AttendanceRegularize.findById(id);
    if (!rec) throw Object.assign(new Error('Request not found'), { statusCode: 404 });
    if (rec.status !== 'Pending') throw Object.assign(new Error('Only pending requests can be actioned'), { statusCode: 400 });

    const updated = await AttendanceRegularize.findByIdAndUpdate(id,
      { status, remarks: remarks || '', reviewedBy: adminId, reviewedAt: new Date() },
      { new: true }
    );

    // Apply to attendance record if approved
    if (status === 'Approved') {
      const dateOnly = new Date(rec.date);
      dateOnly.setHours(0, 0, 0, 0);
      const [inH, inM]   = rec.requestedCheckIn.split(':').map(Number);
      const [outH, outM] = rec.requestedCheckOut.split(':').map(Number);
      const workHours = parseFloat(((outH * 60 + outM - inH * 60 - inM) / 60).toFixed(2));

      await Attendance.findOneAndUpdate(
        { employeeId: rec.employeeId, date: dateOnly },
        { checkIn: rec.requestedCheckIn, checkOut: rec.requestedCheckOut, workHours, status: 'Present', source: 'Regularized' },
        { upsert: true, new: true }
      );
    }
    return updated;
  }
}

module.exports = new AttendanceService();
