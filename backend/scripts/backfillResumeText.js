// Fills "resume.text" for applications submitted BEFORE this feature existed,
// by reading each stored CV file. Safe to run more than once (skips ones that already have text).
//   node scripts/backfillResumeText.js
import mongoose from 'mongoose';
import { connectDB } from '../src/config/db.js';
import { TalentApplication } from '../src/models/TalentApplication.js';
import { TalentResume } from '../src/models/TalentResume.js';
import { extractCvText } from '../src/utils/extractCvText.js';

await connectDB();

try {
  const applications = await TalentApplication.find({ $or: [{ 'resume.text': { $exists: false } }, { 'resume.text': '' }] }).lean();
  let filled = 0;
  let empty = 0;

  for (const application of applications) {
    const stored = await TalentResume.findOne({ applicationId: application._id }).select('+data').lean();
    const raw = stored?.data;
    if (!raw) continue;

    const buffer = Buffer.isBuffer(raw) ? raw : Buffer.from(raw.buffer.subarray(0, raw.position ?? raw.buffer.length));
    const text = await extractCvText(buffer, application.resume.mimetype);

    if (text) {
      await TalentApplication.updateOne({ _id: application._id }, { $set: { 'resume.text': text } });
      filled += 1;
    } else {
      empty += 1;
    }
  }

  console.log(`CV text added for ${filled} application(s). ${empty} had no readable text (scanned image or old .doc).`);
} finally {
  await mongoose.disconnect();
}
