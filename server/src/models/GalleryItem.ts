import mongoose, { Document, Schema } from 'mongoose';
import type { GalleryMediaType } from '@dance-academy/shared';

export interface IGalleryItem extends Document {
  type: GalleryMediaType;
  url: string;
  thumbnailUrl?: string;
  category: string;
  caption: string;
  createdAt: Date;
  updatedAt: Date;
}

const galleryItemSchema = new Schema<IGalleryItem>(
  {
    type: { type: String, enum: ['image', 'video'], required: true },
    url: { type: String, required: true },
    thumbnailUrl: { type: String, default: '' },
    category: { type: String, required: true, trim: true },
    caption: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

galleryItemSchema.index({ category: 1, createdAt: -1 });

export const GalleryItem = mongoose.model<IGalleryItem>('GalleryItem', galleryItemSchema);
