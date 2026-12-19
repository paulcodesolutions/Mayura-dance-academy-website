import mongoose, { Document, Schema } from 'mongoose';
import type { TeacherAchievement } from '@dance-academy/shared';

export interface ITeacher extends Document {
  name: string;
  title: string;
  bio: string;
  image: string;
  experienceYears: number;
  quote: string;
  achievements: TeacherAchievement[];
  createdAt: Date;
  updatedAt: Date;
}

const achievementSchema = new Schema<TeacherAchievement>(
  {
    title: { type: String, required: true, trim: true },
    year: { type: String, trim: true },
    description: { type: String, trim: true },
  },
  { _id: false }
);

const teacherSchema = new Schema<ITeacher>(
  {
    name: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true },
    bio: { type: String, required: true },
    image: { type: String, required: true },
    experienceYears: { type: Number, required: true, default: 10 },
    quote: { type: String, required: true },
    achievements: { type: [achievementSchema], default: [] },
  },
  { timestamps: true }
);

export const Teacher = mongoose.model<ITeacher>('Teacher', teacherSchema);
