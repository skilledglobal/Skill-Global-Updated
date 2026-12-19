import mongoose from 'mongoose';
import { SUBMISSION_STATUSES } from './ContactInquiry.js';

const ventureSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, lowercase: true, trim: true, maxlength: 254, index: true },
    phone: { type: String, trim: true, maxlength: 40, default: '' },
    country: { type: String, required: true, trim: true, maxlength: 80 },
    ideaName: { type: String, required: true, trim: true, maxlength: 200 },
    ideaStage: { type: String, required: true, trim: true, maxlength: 80 },
    ideaDescription: { type: String, required: true, trim: true, maxlength: 5000 },
    targetCustomers: { type: String, trim: true, maxlength: 500, default: '' },
    helpNeeded: { type: [String], default: [] },
    budgetRange: { type: String, trim: true, maxlength: 80, default: '' },
    startTime: { type: String, trim: true, maxlength: 80, default: '' },
    howHeard: { type: String, trim: true, maxlength: 80, default: '' },
    contactConsent: { type: Boolean, required: true },
    status: { type: String, enum: SUBMISSION_STATUSES, default: 'new', index: true },
    adminNotes: { type: String, trim: true, maxlength: 3000, default: '' }
  },
  { timestamps: true }
);

export const VentureIdea = mongoose.model('VentureIdea', ventureSchema);
