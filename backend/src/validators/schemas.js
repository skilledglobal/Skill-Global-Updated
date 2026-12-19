import { z } from 'zod';
import {
  required,
  optional,
  email,
  phoneRequired,
  phoneOptional,
  urlRequired,
  urlOptional,
  mustBeChecked,
  stringArray
} from './helpers.js';

const PASSWORD_MESSAGE = 'Password must be 8-128 characters and include at least one letter and one number';

const password = z
  .string({ error: 'Password is required' })
  .min(8, PASSWORD_MESSAGE)
  .max(128, PASSWORD_MESSAGE)
  .regex(/[A-Za-z]/, PASSWORD_MESSAGE)
  .regex(/[0-9]/, PASSWORD_MESSAGE);

/* ------------------------------ Auth ------------------------------ */

export const registerSchema = z
  .object({
    name: required('Full name', 120),
    email,
    phone: phoneOptional,
    password,
    confirmPassword: z.string({ error: 'Please confirm your password' }),
    acceptedTerms: mustBeChecked('You must accept the terms to register')
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ['confirmPassword'],
    message: 'The passwords do not match.'
  });

export const loginSchema = z.object({
  email,
  password: z.string({ error: 'Password is required' }).min(1, 'Password is required').max(128),
  rememberMe: z
    .preprocess((value) => value === true || value === 'true' || value === 'on', z.boolean())
    .default(false)
});

export const forgotPasswordSchema = z.object({ email });

export const resetPasswordSchema = z
  .object({
    token: z.string().regex(/^[a-f0-9]{64}$/i, 'This password reset link is invalid or expired.'),
    password,
    confirmPassword: z.string({ error: 'Please confirm your password' })
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ['confirmPassword'],
    message: 'The passwords do not match.'
  });

/* ------------------------- Public form schemas ------------------------- */

export const contactSchema = z.object({
  fullName: required('Full name', 120),
  email,
  phone: phoneOptional,
  company: optional(160),
  country: required('Country', 80),
  helpOption: z.enum(['service', 'partner', 'talent', 'general'], {
    error: 'Please select what you need help with'
  }),
  message: required('Message', 5000),
  skill: optional(160),
  experience: optional(80),
  portfolio: urlOptional
});

export const partnerSchema = z.object({
  companyName: required('Company name', 200),
  companyWebsite: urlRequired('Company website'),
  companyCountry: required('Country', 80),
  contactName: required('Your full name', 120),
  roleTitle: required('Your role or title', 160),
  email,
  phone: phoneOptional,
  partnershipType: required('Type of partnership', 120),
  industryServices: required('Industry and main services', 300),
  partnershipGoals: required('Partnership goals', 5000),
  contactConsent: mustBeChecked('Please agree to be contacted about this inquiry')
});

export const ventureSchema = z.object({
  fullName: required('Full name', 120),
  email,
  phone: phoneOptional,
  country: required('Country', 80),
  ideaName: required('Name of your idea or business', 200),
  ideaStage: required('Stage', 80),
  ideaDescription: required('Idea description', 5000),
  targetCustomers: optional(500),
  helpNeeded: stringArray('Select at least one type of help.', 80),
  budgetRange: optional(80),
  startTime: optional(80),
  howHeard: optional(80),
  contactConsent: mustBeChecked('Please agree to be contacted about this idea')
});

export const talentSchema = z.object({
  fullName: required('Full name', 120),
  email,
  phone: phoneRequired,
  country: required('Country of residence', 80),
  countryOther: optional(80),
  city: optional(120),
  timeZone: optional(80),
  linkedin: urlRequired('LinkedIn profile link'),

  primaryField: required('Primary field', 120),
  otherField: optional(120),
  professionalTitle: required('Professional title', 160),
  experience: required('Years of experience', 80),
  skills: required('Key skills', 2000),
  tools: optional(2000),
  certifications: optional(2000),
  education: optional(2000),
  languages: optional(1000),

  workInterests: stringArray('Select at least one way you would like to work.', 80),
  hoursAvailable: required('Hours available per week', 40),
  startDate: required('Start date', 60),
  preferredHours: optional(120),
  ratePreference: optional(40),
  expectedRate: optional(120),
  internationalClients: required('International clients answer', 40),

  summary: required('Summary', 4000),
  projects: required('Projects', 4000),
  portfolio: urlOptional,
  whyJoin: required('This answer', 4000),
  projectTypes: optional(2000),
  howHeard: optional(80),
  referredBy: optional(160),
  heardOther: optional(160)
});

/* ------------------------------ Admin ------------------------------ */

export const statusUpdateSchema = z
  .object({
    status: z.enum(['new', 'reviewed', 'contacted', 'closed']).optional(),
    adminNotes: z.string().trim().max(3000).optional()
  })
  .refine((data) => data.status !== undefined || data.adminNotes !== undefined, {
    message: 'Provide status and/or adminNotes'
  });
