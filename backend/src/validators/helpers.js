import { z } from 'zod';

export const required = (label, max = 200) =>
  z
    .string({ error: `${label} is required` })
    .trim()
    .min(1, `${label} is required`)
    .max(max, `${label} must be at most ${max} characters`);

export const optional = (max = 200) =>
  z.string().trim().max(max, `Must be at most ${max} characters`).default('');

export const email = z
  .string({ error: 'Email is required' })
  .trim()
  .toLowerCase()
  .pipe(z.email('Enter a valid email address'))
  .refine((value) => value.length <= 254, 'Email is too long');

const PHONE_REGEX = /^[0-9+()\-.\s]{5,40}$/;
const phoneMessage = 'Enter a valid phone number (digits, +, spaces, dashes only)';

export const phoneRequired = z
  .string({ error: 'Phone number is required' })
  .trim()
  .regex(PHONE_REGEX, phoneMessage);

export const phoneOptional = z
  .string()
  .trim()
  .default('')
  .refine((value) => value === '' || PHONE_REGEX.test(value), phoneMessage);

// Only http/https links are accepted (blocks javascript:, data:, etc.)
export function isHttpUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

const urlMessage = 'Enter a valid link starting with http:// or https://';

export const urlRequired = (label = 'Link') =>
  z
    .string({ error: `${label} is required` })
    .trim()
    .min(1, `${label} is required`)
    .max(300, `${label} is too long`)
    .refine(isHttpUrl, urlMessage);

export const urlOptional = z
  .string()
  .trim()
  .max(300, 'Link is too long')
  .default('')
  .refine((value) => value === '' || isHttpUrl(value), urlMessage);

// Checkboxes arrive as true / "true" / "on" depending on JSON vs FormData.
export const mustBeChecked = (message) =>
  z.preprocess((value) => value === true || value === 'true' || value === 'on', z.literal(true, { error: message }));


// A multi-checkbox group arrives as a string (one value) or an array (many values).
export const stringArray = (message, max = 40) =>
  z.preprocess(
    (value) => (value === undefined || value === '' ? [] : Array.isArray(value) ? value : [value]),
    z
      .array(z.string().trim().min(1).max(max))
      .min(1, message)
      .max(20, 'Too many options selected')
  );
