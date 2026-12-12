const mongoose = require('mongoose');

const programSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    level: {
      type: String,
      enum: ['Kindergarten', 'Primary', 'Middle', 'High School'],
      required: true,
    },
    ageGroup: { type: String, required: true },
    description: { type: String, required: true },
    subjects: [{ type: String, trim: true }],
    tuitionFee: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Program', programSchema);

