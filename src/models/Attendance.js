const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema({
  employeeId:   { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  employeeName: { type: String, required: true },
  employeeCode: { type: String },
  date:         { type: Date, required: true },
  checkIn:      { type: String, default: null },
  checkOut:     { type: String, default: null },
  workHours:    { type: Number, default: 0 },
  status: {
    type: String,
    enum: ['Present', 'Absent', 'Late', 'Half Day', 'Holiday', 'On Leave'],
    default: 'Absent'
  },
  source: { type: String, enum: ['Manual', 'System', 'Regularized'], default: 'System' },
  remarks: { type: String, trim: true, default: '' }
}, { timestamps: true });

// One record per employee per day
attendanceSchema.index({ employeeId: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('Attendance', attendanceSchema);
