const mongoose = require('mongoose');

const onboardingSchema = new mongoose.Schema({
  location: { type: String, required: true },
  personId: { type: String, required: true },
  emailId:  { type: String, required: true },
  status:   { type: String, enum: ['Initiated', 'Onboarded', 'Pending', 'In Progress', 'Completed'], default: 'Initiated' },
  authCode: { type: String, default: '' },
  sys: {
    created_by: { type: String, default: '' },
    created_at: { type: Date, default: Date.now },
    updated_at: { type: Date, default: Date.now },
    updated_by: { type: String, default: '' },
    deleted:    { type: Boolean, default: false }
  }
}, { versionKey: false });   // ← removes __v

module.exports = mongoose.model('Onboarding', onboardingSchema);