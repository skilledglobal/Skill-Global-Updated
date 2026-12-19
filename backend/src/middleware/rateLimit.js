import rateLimit from 'express-rate-limit';

const make = ({ windowMs, limit, message, skipFailedRequests = false }) =>
  rateLimit({
    windowMs,
    limit,
    skipFailedRequests,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    handler: (_req, res) => res.status(429).json({ success: false, message })
  });

// Whole API
export const apiLimiter = make({
  windowMs: 15 * 60 * 1000,
  limit: 300,
  message: 'Too many requests. Please try again in a few minutes.'
});

// Public forms (contact, partner, talent, venture): stops spam floods.
// Only successful submissions count, so a user fixing typos is never blocked.
export const formLimiter = make({
  windowMs: 60 * 60 * 1000,
  limit: 10,
  skipFailedRequests: true,
  message: 'You have submitted too many forms. Please try again in an hour.'
});

// Login / register: slows down password guessing
export const authLimiter = make({
  windowMs: 15 * 60 * 1000,
  limit: 15,
  message: 'Too many attempts. Please try again in 15 minutes.'
});
