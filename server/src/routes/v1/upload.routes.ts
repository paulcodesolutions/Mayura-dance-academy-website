import { Router } from 'express';
import multer from 'multer';
import { cloudinary, isCloudinaryConfigured } from '../../config/cloudinary';
import { requireAdmin } from '../../middleware/auth';
import { AppError, asyncHandler } from '../../middleware/errorHandler';

const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'video/mp4',
  'video/webm',
]);

const router = Router();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 50 * 1024 * 1024 }, // 50 MB max for video/image uploads
  fileFilter: (_req, file, cb) => {
    if (ALLOWED_MIME_TYPES.has(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new AppError('Unsupported file type. Allowed: JPEG, PNG, WebP, MP4, WebM.', 400));
    }
  },
});

router.post(
  '/',
  requireAdmin,
  upload.single('file'),
  asyncHandler(async (req, res) => {
    if (!isCloudinaryConfigured) {
      throw new AppError(
        'Cloudinary is not configured. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET in .env, or paste a direct media URL.',
        400
      );
    }

    if (!req.file) {
      throw new AppError('No file provided', 400);
    }

    const resourceType = req.file.mimetype.startsWith('video/') ? 'video' : 'image';

    const result = await new Promise<{ secure_url: string; public_id: string; resource_type: string }>(
      (resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          {
            folder: 'dance-academy',
            resource_type: resourceType,
          },
          (error, uploadResult) => {
            if (error || !uploadResult) {
              return reject(error || new Error('Cloudinary upload failed'));
            }
            resolve({
              secure_url: uploadResult.secure_url,
              public_id: uploadResult.public_id,
              resource_type: uploadResult.resource_type,
            });
          }
        );
        stream.end(req.file!.buffer);
      }
    );

    res.status(201).json({
      success: true,
      data: {
        url: result.secure_url,
        publicId: result.public_id,
        type: result.resource_type,
      },
    });
  })
);

export default router;
