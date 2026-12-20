const mongoose = require('mongoose');

const regularizeSchema = new mongoose.Schema({
  employeeId:         { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  employeeName:       { type: String, required: true },
  employeeCode:       { type: String },
  date:               { type: Date, required: true },
  requestedCheckIn:   { type: String, required: true },
  requestedCheckOut:  { type: String, required: true },
  reason:             { type: String, required: true, trim: true },
  status:             { type: String, enum: ['Pending', 'Approved', 'Rejected'], default: 'Pending' },
  reviewedBy:         { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  reviewedAt:         { type: Date, default: null },
  remarks:            { type: String, trim: true, default: '' }
}, { timestamps: true });

regularizeSchema.index({ employeeId: 1, date: -1 });

module.exports = mongoose.model('AttendanceRegularize', regularizeSchema);
