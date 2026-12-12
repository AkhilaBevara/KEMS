const mongoose = require('mongoose');

const schoolEventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    category: {
      type: String,
      enum: ['Academic', 'Cultural', 'Sports', 'Science', 'Community'],
      default: 'Academic',
    },
    date: { type: Date, required: true },
    location: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('SchoolEvent', schoolEventSchema);

