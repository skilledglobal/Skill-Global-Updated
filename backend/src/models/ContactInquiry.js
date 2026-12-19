import mongoose from 'mongoose';

export const SUBMISSION_STATUSES = ['new', 'reviewed', 'contacted', 'closed'];

const contactSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, lowercase: true, trim: true, maxlength: 254, index: true },
    phone: { type: String, trim: true, maxlength: 40, default: '' },
    company: { type: String, trim: true, maxlength: 160, default: '' },
    country: { type: String, required: true, trim: true, maxlength: 80 },
    helpOption: { type: String, required: true, enum: ['service', 'partner', 'talent', 'general'] },
    message: { type: String, required: true, trim: true, maxlength: 5000 },
    // Only used when helpOption === 'talent'
    skill: { type: String, trim: true, maxlength: 160, default: '' },
    experience: { type: String, trim: true, maxlength: 80, default: '' },
    portfolio: { type: String, trim: true, maxlength: 300, default: '' },
    status: { type: String, enum: SUBMISSION_STATUSES, default: 'new', index: true },
    adminNotes: { type: String, trim: true, maxlength: 3000, default: '' }
  },
  { timestamps: true }
);

export const ContactInquiry = mongoose.model('ContactInquiry', contactSchema);
