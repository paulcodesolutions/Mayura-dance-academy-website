import { Router } from 'express';
import authRoutes from './auth.routes';
import branchesRoutes from './branches.routes';
import classesRoutes from './classes.routes';
import enquiriesRoutes from './enquiries.routes';
import galleryRoutes from './gallery.routes';
import settingsRoutes from './settings.routes';
import teacherRoutes from './teacher.routes';
import uploadRoutes from './upload.routes';

const router = Router();

router.get('/health', (_req, res) => {
  res.json({ success: true, status: 'ok', timestamp: new Date().toISOString() });
});

router.use('/auth', authRoutes);
router.use('/teacher', teacherRoutes);
router.use('/classes', classesRoutes);
router.use('/gallery', galleryRoutes);
router.use('/branches', branchesRoutes);
router.use('/enquiries', enquiriesRoutes);
router.use('/settings', settingsRoutes);
router.use('/upload', uploadRoutes);

export default router;
