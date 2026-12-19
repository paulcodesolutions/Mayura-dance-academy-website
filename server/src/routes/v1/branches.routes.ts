import { Router } from 'express';
import { branchSchema } from '@dance-academy/shared';
import { requireAdmin } from '../../middleware/auth';
import { AppError, asyncHandler } from '../../middleware/errorHandler';
import { validateBody } from '../../middleware/validate';
import { dataStore } from '../../services/dataStore';

const router = Router();

router.get(
  '/',
  asyncHandler(async (_req, res) => {
    const branches = await dataStore.getBranches();
    res.json({ success: true, data: branches });
  })
);

router.post(
  '/',
  requireAdmin,
  validateBody(branchSchema),
  asyncHandler(async (req, res) => {
    const created = await dataStore.createBranch(req.body);
    res.status(201).json({ success: true, data: created });
  })
);

router.put(
  '/:id',
  requireAdmin,
  validateBody(branchSchema),
  asyncHandler(async (req, res) => {
    const updated = await dataStore.updateBranch(String(req.params.id), req.body);
    if (!updated) throw new AppError('Branch not found', 404);
    res.json({ success: true, data: updated });
  })
);

router.delete(
  '/:id',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const deleted = await dataStore.deleteBranch(String(req.params.id));
    if (!deleted) throw new AppError('Branch not found', 404);
    res.json({ success: true, message: 'Branch deleted' });
  })
);

export default router;
