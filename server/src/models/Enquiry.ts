import mongoose, { Document, Schema } from 'mongoose';
import type { EnquiryStatus } from '@dance-academy/shared';

export interface IEnquiry extends Document {
  name: string;
  phone: string;
  email: string;
  classInterest: string;
  branch: string;
  message: string;
  status: EnquiryStatus;
  createdAt: Date;
  updatedAt: Date;
}

const enquirySchema = new Schema<IEnquiry>(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    classInterest: { type: String, required: true, trim: true },
    branch: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true },
    status: { type: String, enum: ['new', 'contacted', 'archived'], default: 'new' },
  },
  { timestamps: true }
);

enquirySchema.index({ status: 1, createdAt: -1 });

export const Enquiry = mongoose.model<IEnquiry>('Enquiry', enquirySchema);
