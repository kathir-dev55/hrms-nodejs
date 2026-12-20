const mongoose = require('mongoose');

const compOffSchema = new mongoose.Schema({
  employeeId:   { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  employeeName: { type: String, required: true },
  employeeCode: { type: String },
  workedDate:   { type: Date, required: true },
  compOffDate:  { type: Date, required: true },
  reason:       { type: String, required: true, trim: true },
  status:       { type: String, enum: ['Pending', 'Approved', 'Rejected'], default: 'Pending' },
  reviewedBy:   { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  reviewedAt:   { type: Date, default: null },
  remarks:      { type: String, trim: true, default: '' }
}, { timestamps: true });

compOffSchema.index({ employeeId: 1 });

module.exports = mongoose.model('CompOff', compOffSchema);
