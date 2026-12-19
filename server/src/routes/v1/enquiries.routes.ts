import { Router } from 'express';
import { enquiryCreateSchema, enquiryStatusUpdateSchema } from '@dance-academy/shared';
import { requireAdmin } from '../../middleware/auth';
import { AppError, asyncHandler } from '../../middleware/errorHandler';
import { enquiryLimiter } from '../../middleware/rateLimiter';
import { verifySpamProtection } from '../../middleware/spamGuard';
import { validateBody } from '../../middleware/validate';
import { dataStore } from '../../services/dataStore';
import { sendEnquiryNotification } from '../../services/email.service';

const router = Router();

router.post(
  '/',
  enquiryLimiter,
  verifySpamProtection,
  validateBody(enquiryCreateSchema),
  asyncHandler(async (req, res) => {
    const { name, phone, email, classInterest, branch, message } = req.body as {
      name: string;
      phone: string;
      email: string;
      classInterest: string;
      branch: string;
      message: string;
    };

    const enquiry = await dataStore.createEnquiry({
      name,
      phone,
      email,
      classInterest,
      branch,
      message,
    });

    const settings = await dataStore.getSettings();
    if (settings?.email) {
      sendEnquiryNotification({
        name,
        phone,
        email,
        classInterest,
        branch,
        message,
        toEmail: settings.email,
        academyName: settings.academyName,
      }).catch((err) => console.error('[Email] Notification failed:', err));
    }

    res.status(201).json({
      success: true,
      message: 'Thank you! Your enquiry has been received. Our team will contact you shortly.',
      data: enquiry,
    });
  })
);

router.get(
  '/',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const status = typeof req.query.status === 'string' ? req.query.status : undefined;
    const enquiries = await dataStore.getEnquiries(status);
    res.json({ success: true, data: enquiries });
  })
);

router.patch(
  '/:id',
  requireAdmin,
  validateBody(enquiryStatusUpdateSchema),
  asyncHandler(async (req, res) => {
    const updated = await dataStore.updateEnquiryStatus(String(req.params.id), req.body.status);
    if (!updated) throw new AppError('Enquiry not found', 404);
    res.json({ success: true, data: updated });
  })
);

router.delete(
  '/:id',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const deleted = await dataStore.deleteEnquiry(String(req.params.id));
    if (!deleted) throw new AppError('Enquiry not found', 404);
    res.json({ success: true, message: 'Enquiry deleted' });
  })
);

export default router;
