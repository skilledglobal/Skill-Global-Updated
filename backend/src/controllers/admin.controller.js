import mongoose from 'mongoose';
import { ContactInquiry, SUBMISSION_STATUSES } from '../models/ContactInquiry.js';
import { PartnerRequest } from '../models/PartnerRequest.js';
import { VentureIdea } from '../models/VentureIdea.js';
import { TalentApplication } from '../models/TalentApplication.js';
import { TalentResume } from '../models/TalentResume.js';
import { deleteResume, getResume, isStorageEnabled } from '../utils/storage.js';
import { User } from '../models/User.js';
import { ApiError } from '../utils/ApiError.js';
import { toCsv } from '../utils/csv.js';
import { escapeRegex } from '../utils/escapeHtml.js';

// URL segment -> model + the fields the ?q= search looks in
const RESOURCES = {
  contact: { Model: ContactInquiry, search: ['fullName', 'email', 'company', 'country'] },
  partners: { Model: PartnerRequest, search: ['companyName', 'contactName', 'email', 'companyCountry'] },
  talent: { Model: TalentApplication, search: ['fullName', 'email', 'professionalTitle', 'primaryField', 'country'] },
  ventures: { Model: VentureIdea, search: ['fullName', 'email', 'ideaName', 'country'] }
};

function getResource(type) {
  const resource = RESOURCES[type];
  if (!resource) throw new ApiError(404, `Unknown resource "${type}". Use: ${Object.keys(RESOURCES).join(', ')}`);
  return resource;
}

function assertObjectId(id) {
  if (!mongoose.isValidObjectId(id)) throw new ApiError(400, 'Invalid ID.');
}

export async function stats(_req, res) {
  const entries = await Promise.all(
    Object.entries(RESOURCES).map(async ([key, { Model }]) => {
      const [total, fresh] = await Promise.all([Model.countDocuments(), Model.countDocuments({ status: 'new' })]);
      return [key, { total, new: fresh }];
    })
  );
  const users = await User.countDocuments();
  res.json({ success: true, stats: { ...Object.fromEntries(entries), users } });
}

export async function list(req, res) {
  const { Model, search } = getResource(req.params.type);

  const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
  const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 20, 1), 100);
  const filter = {};

  if (req.query.status) {
    if (!SUBMISSION_STATUSES.includes(req.query.status)) throw new ApiError(400, 'Invalid status filter.');
    filter.status = req.query.status;
  }

  if (typeof req.query.q === 'string' && req.query.q.trim()) {
    const regex = new RegExp(escapeRegex(req.query.q.trim().slice(0, 80)), 'i');
    filter.$or = search.map((field) => ({ [field]: regex }));
  }

  const [data, total] = await Promise.all([
    // the CV text can be long: leave it out of the list, it stays in MongoDB and in GET /admin/talent/:id
    Model.find(filter, req.params.type === 'talent' ? { 'resume.text': 0 } : undefined)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    Model.countDocuments(filter)
  ]);

  res.json({ success: true, data, page, limit, total, pages: Math.ceil(total / limit) });
}

export async function getOne(req, res) {
  const { Model } = getResource(req.params.type);
  assertObjectId(req.params.id);

  const doc = await Model.findById(req.params.id).lean();
  if (!doc) throw new ApiError(404, 'Record not found.');
  res.json({ success: true, data: doc });
}

export async function update(req, res) {
  const { Model } = getResource(req.params.type);
  assertObjectId(req.params.id);

  const doc = await Model.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true, runValidators: true }).lean();
  if (!doc) throw new ApiError(404, 'Record not found.');
  res.json({ success: true, message: 'Updated.', data: doc });
}

export async function remove(req, res) {
  const { Model } = getResource(req.params.type);
  assertObjectId(req.params.id);

  const doc = await Model.findByIdAndDelete(req.params.id);
  if (!doc) throw new ApiError(404, 'Record not found.');
  if (req.params.type === 'talent') {
    await TalentResume.deleteOne({ applicationId: doc._id });
    if (doc.resume?.storageKey && isStorageEnabled()) {
      try {
        await deleteResume(doc.resume.storageKey);
      } catch (error) {
        console.error('[storage] could not delete CV file:', error.message);
      }
    }
  }
  res.json({ success: true, message: 'Deleted.' });
}

// .lean() returns Buffer fields as BSON Binary objects (not Node Buffers), and Express cannot send those.
// Convert whatever MongoDB gives us into a real Buffer.
function toBuffer(value) {
  if (!value) return null;
  if (Buffer.isBuffer(value)) return value;
  if (value.buffer) {
    // BSON Binary: only the first `position` bytes are real data
    const length = typeof value.position === 'number' ? value.position : value.buffer.length;
    return Buffer.from(value.buffer.subarray(0, length));
  }
  return null;
}

export async function downloadResume(req, res) {
  assertObjectId(req.params.id);

  const doc = await TalentApplication.findById(req.params.id).select('+resume.data');
  if (!doc?.resume) throw new ApiError(404, 'Resume not found.');

  let data = null;
  if (doc.resume.storageKey) {
    if (!isStorageEnabled()) throw new ApiError(500, 'CV storage is not configured on the server.');
    data = await getResume(doc.resume.storageKey);
  } else {
    const storedResume = await TalentResume.findOne({ applicationId: doc._id }).select('+data').lean();
    data = toBuffer(storedResume?.data) || toBuffer(doc.resume.data);
  }
  if (!data || data.length === 0) throw new ApiError(404, 'The CV file is missing for this application.');

  const { filename, mimetype } = doc.resume;
  res.setHeader('Content-Type', mimetype);
  res.setHeader('Content-Length', data.length);
  res.setHeader('Content-Disposition', `attachment; filename*=UTF-8''${encodeURIComponent(filename)}`);
  res.setHeader('Cache-Control', 'private, no-store');
  res.end(data);
}

// Columns for the Excel (CSV) export of each form. Fields that are not listed here are skipped.
const EXPORT_FIELDS = {
  contact: ['fullName', 'email', 'phone', 'company', 'country', 'helpOption', 'message', 'skill', 'experience', 'portfolio'],
  partners: ['companyName', 'companyWebsite', 'companyCountry', 'contactName', 'roleTitle', 'email', 'phone', 'partnershipType', 'industryServices', 'partnershipGoals'],
  talent: ['fullName', 'email', 'phone', 'country', 'countryOther', 'city', 'timeZone', 'linkedin', 'primaryField', 'otherField', 'professionalTitle', 'experience', 'skills', 'tools', 'certifications', 'education', 'languages', 'workInterests', 'hoursAvailable', 'startDate', 'preferredHours', 'ratePreference', 'expectedRate', 'internationalClients', 'summary', 'projects', 'portfolio', 'whyJoin', 'projectTypes', 'howHeard', 'referredBy', 'heardOther'],
  ventures: ['fullName', 'email', 'phone', 'country', 'ideaName', 'ideaStage', 'ideaDescription', 'targetCustomers', 'helpNeeded', 'budgetRange', 'startTime', 'howHeard']
};

const humanize = (key) => key.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/^./, (c) => c.toUpperCase());

// GET /api/admin/:type/export  ->  .csv that opens in Excel. For talent it adds the CV file name
// and a CV download link (an Excel file cannot contain the CV itself; the link works while signed in as admin).
export async function exportCsv(req, res) {
  const { Model } = getResource(req.params.type);
  const type = req.params.type;

  const docs = await Model.find().sort({ createdAt: -1 }).lean();
  const baseUrl = `${req.protocol}://${req.get('host')}`;

  const columns = [
    { label: 'Reference', get: (row) => String(row._id) },
    { label: 'Submitted at', get: (row) => row.createdAt },
    ...EXPORT_FIELDS[type].map((key) => ({ key, label: humanize(key) })),
    { label: 'Status', get: (row) => row.status },
    { label: 'Admin notes', get: (row) => row.adminNotes }
  ];

  if (type === 'talent') {
    columns.push(
      { label: 'CV file name', get: (row) => row.resume?.filename },
      { label: 'CV size (KB)', get: (row) => (row.resume?.size ? Math.round(row.resume.size / 1024) : '') },
      { label: 'CV download link', get: (row) => `${baseUrl}/api/admin/talent/${row._id}/resume` }
    );
  }

  const stamp = new Date().toISOString().slice(0, 10);
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="skilled-global-${type}-${stamp}.csv"`);
  res.setHeader('Cache-Control', 'private, no-store');
  res.send(toCsv(docs, columns));
}
