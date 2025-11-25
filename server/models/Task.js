const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },

  // ⭐ NEW STATUS SYSTEM
  status: {
    type: String,
    enum: ["pending", "in_progress", "stuck", "completed"],
    default: "pending",
  },

  description: {
    type: String,
  },

  assignedTo: {
    type: String,
  },

  deadline: {
    type: Date,
  },

}, { timestamps: true });

module.exports = mongoose.model('Task', TaskSchema);
