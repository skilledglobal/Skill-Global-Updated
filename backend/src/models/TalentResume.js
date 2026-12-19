import mongoose from 'mongoose';

const talentResumeSchema = new mongoose.Schema(
  {
    applicationId: { type: mongoose.Schema.Types.ObjectId, ref: 'TalentApplication', required: true, unique: true },
    data: { type: Buffer, required: true, select: false }
  },
  { timestamps: true }
);

export const TalentResume = mongoose.model('TalentResume', talentResumeSchema);
