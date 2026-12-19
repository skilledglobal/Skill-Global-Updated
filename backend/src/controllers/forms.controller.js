import path from 'node:path';
import { ContactInquiry } from '../models/ContactInquiry.js';
import { PartnerRequest } from '../models/PartnerRequest.js';
import { VentureIdea } from '../models/VentureIdea.js';
import { TalentApplication } from '../models/TalentApplication.js';
import { TalentResume } from '../models/TalentResume.js';
import { extractCvText } from '../utils/extractCvText.js';
import { isStorageEnabled, putResume } from '../utils/storage.js';
import { confirmToSender, notifyTeam } from '../utils/sendEmail.js';

const THANKS = 'Thank you. Your submission has been received and our team will contact you soon.';

/**
 * Builds a controller for a simple public form:
 * save to MongoDB -> email the team -> email a confirmation to the sender.
 * Emails run in the background so a slow/failed email never blocks or breaks the response.
 */
function makeSubmitHandler({ Model, title, nameField, confirmSubject, confirmMessage }) {
  return async (req, res) => {
    const doc = await Model.create(req.body);

    const name = doc[nameField];
    notifyTeam({ title: `${title} from ${name}`, data: { ...req.body, reference: String(doc._id) }, replyTo: doc.email });
    confirmToSender({ to: doc.email, name, subject: confirmSubject, message: confirmMessage });

    res.status(201).json({ success: true, message: THANKS, reference: doc._id });
  };
}

export const submitContact = makeSubmitHandler({
  Model: ContactInquiry,
  title: 'New contact inquiry',
  nameField: 'fullName',
  confirmSubject: 'We received your inquiry - Skilled Global',
  confirmMessage:
    'Thank you for contacting Skilled Global. We have received your inquiry and a member of our team will get back to you shortly.'
});

export const submitPartner = makeSubmitHandler({
  Model: PartnerRequest,
  title: 'New partnership request',
  nameField: 'contactName',
  confirmSubject: 'We received your partnership inquiry - Skilled Global',
  confirmMessage:
    'Thank you for your interest in partnering with Skilled Global. Our team will review your inquiry and respond to you soon.'
});

export const submitVenture = makeSubmitHandler({
  Model: VentureIdea,
  title: 'New Skilled Ventures idea',
  nameField: 'fullName',
  confirmSubject: 'We received your idea - Skilled Global',
  confirmMessage:
    'Thank you for sharing your idea with Skilled Ventures. Our team will review it and contact you about the next steps.'
});

// Keep the original name but make it safe (no paths, no odd characters).
function safeFilename(original) {
  const base = path.basename(original || 'resume');
  const cleaned = base.replace(/[^\w.\- ]+/g, '_').slice(0, 150);
  return cleaned || 'resume';
}

export async function submitTalent(req, res) {
  const file = req.file; // validated by requireValidResume
  const text = await extractCvText(file.buffer, file.mimetype); // '' if the CV has no readable text

  const doc = await TalentApplication.create({
    ...req.body,
    resume: {
      filename: safeFilename(file.originalname),
      mimetype: file.mimetype,
      size: file.size,
      text
    }
  });

  // Preferred: keep the CV file in external storage so MongoDB stays small.
  // If storage is not configured (or the upload fails) the file is kept in MongoDB, so no CV is ever lost.
  let storedExternally = false;
  if (isStorageEnabled()) {
    try {
      const key = `resumes/${doc._id}${path.extname(doc.resume.filename).toLowerCase()}`;
      await putResume(key, file.buffer, file.mimetype);
      await TalentApplication.updateOne({ _id: doc._id }, { $set: { 'resume.storageKey': key } });
      storedExternally = true;
    } catch (error) {
      console.error('[storage] CV upload failed, saving it in MongoDB instead:', error.message);
    }
  }

  if (!storedExternally) {
    try {
      await TalentResume.create({ applicationId: doc._id, data: file.buffer });
    } catch (error) {
      await TalentApplication.deleteOne({ _id: doc._id });
      throw error;
    }
  }

  notifyTeam({
    title: `New Skilled Talent application from ${doc.fullName}`,
    data: { ...req.body, resumeFile: `${doc.resume.filename} (${Math.round(file.size / 1024)} KB)`, reference: String(doc._id) },
    replyTo: doc.email,
    attachments: [{ filename: doc.resume.filename, content: file.buffer, contentType: file.mimetype }]
  });
  confirmToSender({
    to: doc.email,
    name: doc.fullName,
    subject: 'We received your application - Skilled Talent Group',
    message:
      'Thank you for applying to the Skilled Talent Group. We have received your application and CV. Our team will review your profile and contact you if there is a suitable opportunity.'
  });

  res.status(201).json({ success: true, message: THANKS, reference: doc._id });
}
