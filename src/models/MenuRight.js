const mongoose = require('mongoose');

const menuRightSchema = new mongoose.Schema({
  role: {
    type: String,
    required: [true, 'Role is required'],
    unique: true,
    trim: true
  },
  menus: {
    type: [String],
    default: []
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('MenuRight', menuRightSchema);
