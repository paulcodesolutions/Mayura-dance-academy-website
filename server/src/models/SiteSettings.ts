import mongoose, { Document, Schema } from 'mongoose';
import type { AcademyStats, SocialLinks, TestimonialItem } from '@dance-academy/shared';

export interface ISiteSettings extends Document {
  academyName: string;
  tagline: string;
  logo: string;
  whatsappNumber: string;
  phone: string;
  email: string;
  socialLinks: SocialLinks;
  heroVideoUrl?: string;
  heroPosterUrl?: string;
  story: string;
  mission: string;
  vision: string;
  stats: AcademyStats;
  testimonials: TestimonialItem[];
  updatedAt: Date;
}

const testimonialSchema = new Schema<TestimonialItem>(
  {
    name: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    quote: { type: String, required: true, trim: true },
    rating: { type: Number, default: 5, min: 1, max: 5 },
  },
  { _id: false }
);

const siteSettingsSchema = new Schema<ISiteSettings>(
  {
    academyName: { type: String, required: true, trim: true },
    tagline: { type: String, required: true, trim: true },
    logo: { type: String, default: '' },
    whatsappNumber: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    socialLinks: {
      instagram: { type: String, default: '' },
      youtube: { type: String, default: '' },
      facebook: { type: String, default: '' },
    },
    heroVideoUrl: { type: String, default: '' },
    heroPosterUrl: { type: String, default: '' },
    story: { type: String, required: true },
    mission: { type: String, required: true },
    vision: { type: String, required: true },
    stats: {
      yearsExperience: { type: Number, default: 14 },
      studentsTrained: { type: Number, default: 3200 },
      awardsWon: { type: Number, default: 48 },
      branchesCount: { type: Number, default: 3 },
    },
    testimonials: { type: [testimonialSchema], default: [] },
  },
  { timestamps: true }
);

export const SiteSettings = mongoose.model<ISiteSettings>('SiteSettings', siteSettingsSchema);
