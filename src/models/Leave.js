const mongoose = require('mongoose');

const leaveSchema = new mongoose.Schema({
  employeeId:   { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  employeeName: { type: String, required: true },
  employeeCode: { type: String },
  leaveType: {
    type: String,
    enum: ['Sick Leave', 'Casual Leave', 'Annual Leave', 'Maternity Leave', 'Paternity Leave', 'Other'],
    required: true
  },
  fromDate: { type: Date, required: true },
  toDate:   { type: Date, required: true },
  days:     { type: Number, required: true, min: 0.5 },
  reason:   { type: String, required: true, trim: true },
  status:   { type: String, enum: ['Pending', 'Approved', 'Rejected', 'Cancelled'], default: 'Pending' },
  reviewedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  reviewedAt: { type: Date, default: null },
  remarks:    { type: String, trim: true, default: '' }
}, { timestamps: true });

leaveSchema.index({ employeeId: 1, status: 1 });
leaveSchema.index({ fromDate: -1 });

module.exports = mongoose.model('Leave', leaveSchema);
