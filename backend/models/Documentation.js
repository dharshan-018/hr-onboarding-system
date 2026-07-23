const mongoose = require('mongoose');

const documentationSchema = new mongoose.Schema({
  employeeName: { type: String, required: true },
  employeeId: { type: String, required: true },
  documentType: { type: String, required: true },
  submittedDate: { type: Date },
  verifiedDate: { type: Date },
  status: {
    type: String,
    enum: ['Not Submitted', 'Submitted', 'Verified', 'Rejected'],
    default: 'Not Submitted'
  },
  remarks: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Documentation', documentationSchema);
