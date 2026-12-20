const mongoose = require('mongoose');

const overtimeSchema = new mongoose.Schema({
  employeeId:   { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  employeeName: { type: String, required: true },
  employeeCode: { type: String },
  date:         { type: Date, required: true },
  fromTime:     { type: String, required: true },
  toTime:       { type: String, required: true },
  hours:        { type: Number, required: true, min: 0.5 },
  reason:       { type: String, required: true, trim: true },
  status:       { type: String, enum: ['Pending', 'Approved', 'Rejected'], default: 'Pending' },
  reviewedBy:   { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  reviewedAt:   { type: Date, default: null },
  remarks:      { type: String, trim: true, default: '' }
}, { timestamps: true });

overtimeSchema.index({ employeeId: 1, date: -1 });

module.exports = mongoose.model('Overtime', overtimeSchema);
