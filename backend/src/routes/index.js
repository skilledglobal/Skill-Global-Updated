import { Router } from 'express';
import mongoose from 'mongoose';
import { submitContact, submitPartner, submitTalent, submitVenture } from '../controllers/forms.controller.js';
import { honeypot } from '../middleware/honeypot.js';
import { formLimiter } from '../middleware/rateLimit.js';
import { requireValidResume, uploadResume } from '../middleware/upload.js';
import { validate } from '../middleware/validate.js';
import { contactSchema, partnerSchema, ventureSchema, talentSchema } from '../validators/schemas.js';
import adminRoutes from './admin.routes.js';
import authRoutes from './auth.routes.js';

const router = Router();

router.get('/health', (_req, res) => {
  const states = ['disconnected', 'connected', 'connecting', 'disconnecting'];
  res.json({ success: true, status: 'ok', database: states[mongoose.connection.readyState] ?? 'unknown' });
});

router.use('/auth', authRoutes);
router.use('/admin', adminRoutes);

// Public forms
router.post('/contact', formLimiter, honeypot, validate(contactSchema), submitContact);
router.post('/partners', formLimiter, honeypot, validate(partnerSchema), submitPartner);
router.post('/ventures', formLimiter, honeypot, validate(ventureSchema), submitVenture);
// multipart/form-data (CV upload): multer must parse the body before anything else reads it
router.post('/talent', formLimiter, uploadResume, requireValidResume, honeypot, validate(talentSchema), submitTalent);

export default router;
