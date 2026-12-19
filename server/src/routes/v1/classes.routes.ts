import { Router } from 'express';
import { classTypeSchema } from '@dance-academy/shared';
import { requireAdmin } from '../../middleware/auth';
import { AppError, asyncHandler } from '../../middleware/errorHandler';
import { validateBody } from '../../middleware/validate';
import { dataStore } from '../../services/dataStore';

const router = Router();

function toSlug(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

router.get(
  '/',
  asyncHandler(async (req, res) => {
    const category = typeof req.query.category === 'string' ? req.query.category : undefined;
    const classes = await dataStore.getClasses(category);
    res.json({ success: true, data: classes });
  })
);

router.post(
  '/',
  requireAdmin,
  validateBody(classTypeSchema),
  asyncHandler(async (req, res) => {
    const payload = {
      ...req.body,
      slug: req.body.slug ? toSlug(req.body.slug) : toSlug(req.body.title),
    };
    const created = await dataStore.createClass(payload);
    res.status(201).json({ success: true, data: created });
  })
);

router.put(
  '/:id',
  requireAdmin,
  validateBody(classTypeSchema),
  asyncHandler(async (req, res) => {
    const payload = {
      ...req.body,
      slug: req.body.slug ? toSlug(req.body.slug) : toSlug(req.body.title),
    };
    const updated = await dataStore.updateClass(String(req.params.id), payload);
    if (!updated) throw new AppError('Class not found', 404);
    res.json({ success: true, data: updated });
  })
);

router.delete(
  '/:id',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const deleted = await dataStore.deleteClass(String(req.params.id));
    if (!deleted) throw new AppError('Class not found', 404);
    res.json({ success: true, message: 'Class deleted' });
  })
);

export default router;
