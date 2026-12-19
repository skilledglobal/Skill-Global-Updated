import dotenv from 'dotenv';

dotenv.config({ quiet: true });

const required = ['MONGO_URI', 'JWT_SECRET'];
const missing = required.filter((key) => !process.env[key]);
if (missing.length) {
  console.error(`Missing required environment variables: ${missing.join(', ')}`);
  console.error('Copy .env.example to .env and fill the values.');
  process.exit(1);
}

const isProd = process.env.NODE_ENV === 'production';

if (isProd && process.env.JWT_SECRET.length < 32) {
  console.error('JWT_SECRET must be at least 32 characters in production.');
  process.exit(1);
}

export const config = {
  isProd,
  port: Number(process.env.PORT) || 5000,
  mongoUri: process.env.MONGO_URI,
  clientUrls: (process.env.CLIENT_URL || 'http://localhost:5173')
    .split(',')
    .map((url) => url.trim().replace(/\/$/, ''))
    .filter(Boolean),
  jwtSecret: process.env.JWT_SECRET,
  cookieSameSite: process.env.COOKIE_SAMESITE || 'lax',
  smtp: {
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  },
  // Optional S3-compatible file storage for CVs (Backblaze B2, Cloudflare R2, AWS S3...).
  // When all five values are set, CV files go there instead of MongoDB (keeps the free 512 MB database small).
  storage: {
    endpoint: process.env.S3_ENDPOINT,
    region: process.env.S3_REGION || 'auto',
    bucket: process.env.S3_BUCKET,
    keyId: process.env.S3_KEY_ID,
    appKey: process.env.S3_APP_KEY
  },
  emailFrom: process.env.EMAIL_FROM || 'Skilled Global <no-reply@skilledglobalusa.com>',
  notifyEmail: process.env.NOTIFY_EMAIL || ''
};
