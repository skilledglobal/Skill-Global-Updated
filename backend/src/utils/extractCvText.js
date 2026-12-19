import { PDFParse } from 'pdf-parse';
import mammoth from 'mammoth';

// A CV is normally 3-10 thousand characters. The cap only protects the database from huge files.
export const MAX_CV_TEXT = 30000;

function tidy(text) {
  return String(text || '')
    .replace(/\r\n?/g, '\n')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .replace(/^\s*-- \d+ of \d+ --\s*$/gm, '') // page markers added by the PDF reader
    .trim()
    .slice(0, MAX_CV_TEXT);
}

/**
 * Reads the readable text out of a CV so admins can see it next to the other applicant data in MongoDB.
 * Never throws: if the file is scanned/image-only, an old .doc, or unreadable, it returns '' and the
 * application is still saved normally (the original file is always kept).
 */
export async function extractCvText(buffer, mimetype) {
  try {
    if (mimetype === 'application/pdf') {
      const parser = new PDFParse({ data: new Uint8Array(buffer) });
      try {
        const result = await parser.getText();
        return tidy(result.text);
      } finally {
        await parser.destroy();
      }
    }

    if (mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
      const result = await mammoth.extractRawText({ buffer });
      return tidy(result.value);
    }
  } catch (error) {
    console.warn(`[cv text] could not read text from the CV: ${error.message}`);
  }
  return ''; // legacy .doc and unreadable files: no text, download still works
}
