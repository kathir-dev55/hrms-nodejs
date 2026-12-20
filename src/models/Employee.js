const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  employeeId:  { type: String, required: true, unique: true, trim: true, uppercase: true },
  name:        { type: String, required: true, trim: true },
  email:       { type: String, required: true, unique: true, lowercase: true, trim: true },
  phone:       { type: String, trim: true },
  gender:      { type: String, enum: ['Male', 'Female', 'Other'] },
  dateOfBirth: { type: Date },
  dateOfJoining: { type: Date, required: true },
  department:  { type: String, required: true, trim: true },
  designation: { type: String, required: true, trim: true },
  salary:      { type: Number, min: 0 },
  address: {
    street:  { type: String, trim: true },
    city:    { type: String, trim: true },
    state:   { type: String, trim: true },
    pincode: { type: String, trim: true }
  },
  emergencyContact: {
    name:     { type: String, trim: true },
    phone:    { type: String, trim: true },
    relation: { type: String, trim: true }
  },
  reportingTo: { type: mongoose.Schema.Types.ObjectId, ref: 'Employee', default: null },
  status: { type: String, enum: ['Active', 'Inactive', 'Resigned'], default: 'Active' }
}, { timestamps: true });

employeeSchema.index({ employeeId: 1 });
employeeSchema.index({ department: 1 });
employeeSchema.index({ status: 1 });

module.exports = mongoose.model('Employee', employeeSchema);
