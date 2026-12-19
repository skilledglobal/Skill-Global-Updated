import { Router } from 'express';
import { downloadResume, exportCsv, getOne, list, remove, stats, update } from '../controllers/admin.controller.js';
import { protect, requireRole } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { statusUpdateSchema } from '../validators/schemas.js';

const router = Router();

// Everything below needs a signed-in admin.
router.use(protect, requireRole('admin'));

router.get('/stats', stats);
router.get('/talent/:id/resume', downloadResume);
// must come before '/:type/:id' or "export" would be read as an id
router.get('/:type/export', exportCsv);

// :type is one of contact | partners | talent | ventures
router.get('/:type', list);
router.get('/:type/:id', getOne);
router.patch('/:type/:id', validate(statusUpdateSchema), update);
router.delete('/:type/:id', remove);

export default router;
