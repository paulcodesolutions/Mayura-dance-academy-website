import { Router } from 'express';
import { siteSettingsSchema } from '@dance-academy/shared';
import { requireAdmin } from '../../middleware/auth';
import { asyncHandler } from '../../middleware/errorHandler';
import { validateBody } from '../../middleware/validate';
import { dataStore } from '../../services/dataStore';

const router = Router();

router.get(
  '/',
  asyncHandler(async (_req, res) => {
    const settings = await dataStore.getSettings();
    res.json({ success: true, data: settings });
  })
);

router.put(
  '/',
  requireAdmin,
  validateBody(siteSettingsSchema),
  asyncHandler(async (req, res) => {
    const updated = await dataStore.upsertSettings(req.body);
    res.json({ success: true, data: updated });
  })
);

export default router;
