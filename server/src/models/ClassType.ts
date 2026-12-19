import mongoose, { Document, Schema } from 'mongoose';
import type { ClassCategory } from '@dance-academy/shared';

export interface IClassType extends Document {
  title: string;
  slug: string;
  description: string;
  image: string;
  videoUrl?: string;
  ageGroup: string;
  schedule: string;
  fee?: string;
  category: ClassCategory[];
  featured: boolean;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

const classTypeSchema = new Schema<IClassType>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    description: { type: String, required: true },
    image: { type: String, required: true },
    videoUrl: { type: String, default: '' },
    ageGroup: { type: String, required: true, trim: true },
    schedule: { type: String, required: true, trim: true },
    fee: { type: String, default: '' },
    category: {
      type: [String],
      enum: ['Kids', 'Adults', 'Beginner', 'Advanced'],
      required: true,
    },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

classTypeSchema.index({ order: 1, createdAt: 1 });

export const ClassType = mongoose.model<IClassType>('ClassType', classTypeSchema);
