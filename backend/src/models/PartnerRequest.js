import mongoose from 'mongoose';
import { SUBMISSION_STATUSES } from './ContactInquiry.js';

const partnerSchema = new mongoose.Schema(
  {
    companyName: { type: String, required: true, trim: true, maxlength: 200 },
    companyWebsite: { type: String, required: true, trim: true, maxlength: 300 },
    companyCountry: { type: String, required: true, trim: true, maxlength: 80 },
    contactName: { type: String, required: true, trim: true, maxlength: 120 },
    roleTitle: { type: String, required: true, trim: true, maxlength: 160 },
    email: { type: String, required: true, lowercase: true, trim: true, maxlength: 254, index: true },
    phone: { type: String, trim: true, maxlength: 40, default: '' },
    partnershipType: { type: String, required: true, trim: true, maxlength: 120 },
    industryServices: { type: String, required: true, trim: true, maxlength: 300 },
    partnershipGoals: { type: String, required: true, trim: true, maxlength: 5000 },
    contactConsent: { type: Boolean, required: true },
    status: { type: String, enum: SUBMISSION_STATUSES, default: 'new', index: true },
    adminNotes: { type: String, trim: true, maxlength: 3000, default: '' }
  },
  { timestamps: true }
);

export const PartnerRequest = mongoose.model('PartnerRequest', partnerSchema);
