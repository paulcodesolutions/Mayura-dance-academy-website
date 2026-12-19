import { Router } from 'express';
import { teacherUpdateSchema } from '@dance-academy/shared';
import { requireAdmin } from '../../middleware/auth';
import { asyncHandler } from '../../middleware/errorHandler';
import { validateBody } from '../../middleware/validate';
import { dataStore } from '../../services/dataStore';

const router = Router();

router.get(
  '/',
  asyncHandler(async (_req, res) => {
    const teacher = await dataStore.getTeacher();
    res.json({ success: true, data: teacher });
  })
);

router.put(
  '/',
  requireAdmin,
  validateBody(teacherUpdateSchema),
  asyncHandler(async (req, res) => {
    const updated = await dataStore.upsertTeacher(req.body);
    res.json({ success: true, data: updated });
  })
);

export default router;
