const mongoose = require('mongoose');

const onDutySchema = new mongoose.Schema({
  employeeId:   { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  employeeName: { type: String, required: true },
  employeeCode: { type: String },
  date:         { type: Date, required: true },
  fromTime:     { type: String, required: true },
  toTime:       { type: String, required: true },
  purpose:      { type: String, required: true, trim: true },
  place:        { type: String, trim: true },
  status:       { type: String, enum: ['Pending', 'Approved', 'Rejected'], default: 'Pending' },
  reviewedBy:   { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  reviewedAt:   { type: Date, default: null },
  remarks:      { type: String, trim: true, default: '' }
}, { timestamps: true });

onDutySchema.index({ employeeId: 1, status: 1 });

module.exports = mongoose.model('OnDuty', onDutySchema);
