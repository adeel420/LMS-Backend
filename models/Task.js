const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  learner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  accessor: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  iqa: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  eqa: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  resourceFiles: [String],
  status: { 
    type: String, 
    enum: ['assigned', 'submitted', 'accessor_pass', 'accessor_fail', 'iqa_pass', 'iqa_fail', 'eqa_pass', 'eqa_fail', 'completed'], 
    default: 'assigned' 
  },
  submission: {
    content: String,
    files: [String],
    submittedAt: Date
  },
  feedback: {
    accessor: String,
    iqa: String,
    eqa: String
  },
  assessedAt: {
    accessor: Date,
    iqa: Date,
    eqa: Date
  }
}, { timestamps: true });

module.exports = mongoose.model('Task', taskSchema);