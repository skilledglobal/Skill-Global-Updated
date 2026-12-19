import path from 'node:path';
import multer from 'multer';
import { ApiError } from '../utils/ApiError.js';

export const MAX_RESUME_BYTES = 2 * 1024 * 1024; // 2 MB (same limit as the frontend)

const ALLOWED = {
  '.pdf': 'application/pdf',
  '.doc': 'application/msword',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
};

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_RESUME_BYTES, files: 1, fields: 60, fieldSize: 20 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (!file.originalname) return cb(null, false);

    const ext = path.extname(file.originalname).toLowerCase();
    if (!ALLOWED[ext]) {
      return cb(new ApiError(400, 'Upload your CV or resume as a PDF or Word document.', { resume: 'Only PDF, DOC or DOCX files are allowed' }));
    }
    cb(null, true);
  }
});

function startsWith(buffer, bytes) {
  return bytes.every((byte, index) => buffer[index] === byte);
}

// Do not trust the file extension alone: check the real file signature ("magic bytes").
function hasValidSignature(ext, buffer) {
  if (!buffer || buffer.length < 8) return false;
  if (ext === '.pdf') return startsWith(buffer, [0x25, 0x50, 0x44, 0x46]); // %PDF
  if (ext === '.docx') return startsWith(buffer, [0x50, 0x4b, 0x03, 0x04]); // PK.. (zip)
  if (ext === '.doc') return startsWith(buffer, [0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1]); // OLE
  return false;
}

export const uploadResume = upload.single('resume');

export function requireValidResume(req, _res, next) {
  const file = req.file;
  if (!file) {
    return next(new ApiError(400, 'Please upload your CV or resume.', { resume: 'CV or resume is required' }));
  }

  const ext = path.extname(file.originalname).toLowerCase();
  if (!hasValidSignature(ext, file.buffer)) {
    return next(new ApiError(400, 'The uploaded file is not a valid PDF or Word document.', { resume: 'Invalid or corrupted file' }));
  }

  // Replace the client supplied mimetype with the one we know is correct.
  file.mimetype = ALLOWED[ext];
  next();
}
