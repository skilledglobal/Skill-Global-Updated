import mongoose from 'mongoose';
import { connectDB } from '../src/config/db.js';
import { TalentApplication } from '../src/models/TalentApplication.js';
import { TalentResume } from '../src/models/TalentResume.js';

await connectDB();

try {
  await TalentResume.init();
  const cursor = TalentApplication.collection
    .find({ 'resume.data': { $exists: true } })
    .project({ _id: 1, 'resume.data': 1 });
  let migrated = 0;

  for await (const application of cursor) {
    const storedData = application.resume?.data;
    if (!storedData) continue;

    const data = Buffer.isBuffer(storedData)
      ? storedData
      : Buffer.from(typeof storedData.value === 'function' ? storedData.value(true) : storedData.buffer || storedData);

    await TalentResume.updateOne(
      { applicationId: application._id },
      { $set: { data } },
      { upsert: true }
    );
    await TalentApplication.collection.updateOne(
      { _id: application._id },
      { $unset: { 'resume.data': '' } }
    );
    migrated += 1;
  }

  console.log(`Migrated ${migrated} talent resume(s).`);
} finally {
  await mongoose.disconnect();
}
