import mongoose from 'mongoose';
import { SUBMISSION_STATUSES } from './ContactInquiry.js';

const short = (max, extra = {}) => ({ type: String, trim: true, maxlength: max, default: '', ...extra });

// Resume metadata stays with the application; the binary is stored separately so CSV
// exports of talent applications contain readable metadata instead of file bytes.
const resumeSchema = new mongoose.Schema(
  {
    filename: { type: String, required: true, maxlength: 255 },
    mimetype: { type: String, required: true },
    size: { type: Number, required: true },
    // Readable text of the CV so it can be viewed in MongoDB / Compass next to the other fields.
    text: { type: String, default: '' },
    // Set when the CV file lives in external storage (S3 / Backblaze B2) instead of MongoDB.
    storageKey: { type: String, default: '' },
    data: { type: Buffer, select: false }
  },
  { _id: false }
);

const talentSchema = new mongoose.Schema(
  {
    // Personal
    fullName: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, lowercase: true, trim: true, maxlength: 254, index: true },
    phone: { type: String, required: true, trim: true, maxlength: 40 },
    country: { type: String, required: true, trim: true, maxlength: 80 },
    countryOther: short(80),
    city: short(120),
    timeZone: short(80),
    linkedin: { type: String, required: true, trim: true, maxlength: 300 },

    // Professional
    primaryField: { type: String, required: true, trim: true, maxlength: 120 },
    otherField: short(120),
    professionalTitle: { type: String, required: true, trim: true, maxlength: 160 },
    experience: { type: String, required: true, trim: true, maxlength: 80 },
    skills: { type: String, required: true, trim: true, maxlength: 2000 },
    tools: short(2000),
    certifications: short(2000),
    education: short(2000),
    languages: short(1000),

    // Availability
    workInterests: { type: [String], default: [] },
    hoursAvailable: { type: String, required: true, trim: true, maxlength: 40 },
    startDate: { type: String, required: true, trim: true, maxlength: 60 },
    preferredHours: short(120),
    ratePreference: short(40),
    expectedRate: short(120),
    internationalClients: { type: String, required: true, trim: true, maxlength: 40 },

    // About
    summary: { type: String, required: true, trim: true, maxlength: 4000 },
    projects: { type: String, required: true, trim: true, maxlength: 4000 },
    portfolio: short(300),
    whyJoin: { type: String, required: true, trim: true, maxlength: 4000 },
    projectTypes: short(2000),
    howHeard: short(80),
    referredBy: short(160),
    heardOther: short(160),

    resume: { type: resumeSchema, required: true },

    status: { type: String, enum: SUBMISSION_STATUSES, default: 'new', index: true },
    adminNotes: short(3000)
  },
  { timestamps: true }
);

export const TalentApplication = mongoose.model('TalentApplication', talentSchema);
