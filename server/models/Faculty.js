const mongoose = require('mongoose');

const facultySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    designation: { type: String, required: true, trim: true },
    department: { type: String, required: true, trim: true },
    qualification: { type: String, required: true, trim: true },
    experienceYears: { type: Number, default: 1 },
    email: { type: String, trim: true, default: '' },
    bio: { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Faculty', facultySchema);

