import { Router } from 'express';
import { galleryItemSchema } from '@dance-academy/shared';
import { requireAdmin } from '../../middleware/auth';
import { AppError, asyncHandler } from '../../middleware/errorHandler';
import { validateBody } from '../../middleware/validate';
import { dataStore } from '../../services/dataStore';

const router = Router();

router.get(
  '/',
  asyncHandler(async (req, res) => {
    const category = typeof req.query.category === 'string' ? req.query.category : undefined;
    const items = await dataStore.getGallery(category);
    res.json({ success: true, data: items });
  })
);

router.post(
  '/',
  requireAdmin,
  validateBody(galleryItemSchema),
  asyncHandler(async (req, res) => {
    const created = await dataStore.createGalleryItem(req.body);
    res.status(201).json({ success: true, data: created });
  })
);

router.delete(
  '/:id',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const deleted = await dataStore.deleteGalleryItem(String(req.params.id));
    if (!deleted) throw new AppError('Gallery item not found', 404);
    res.json({ success: true, message: 'Gallery item removed' });
  })
);

export default router;
