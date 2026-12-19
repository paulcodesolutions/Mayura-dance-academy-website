import mongoose, { Document, Schema } from 'mongoose';

export interface IBranch extends Document {
  name: string;
  address: string;
  phone: string;
  mapLat: number;
  mapLng: number;
  images: string[];
  videoUrl?: string;
  timings: string;
  isMain: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const branchSchema = new Schema<IBranch>(
  {
    name: { type: String, required: true, trim: true },
    address: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    mapLat: { type: Number, required: true },
    mapLng: { type: Number, required: true },
    images: { type: [String], required: true, default: [] },
    videoUrl: { type: String, default: '' },
    timings: { type: String, required: true, trim: true },
    isMain: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Branch = mongoose.model<IBranch>('Branch', branchSchema);
