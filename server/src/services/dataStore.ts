import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import type {
  BranchItem,
  ClassTypeItem,
  EnquiryItem,
  EnquiryStatus,
  GalleryItem,
  SiteSettingsData,
  TeacherProfile,
} from '@dance-academy/shared';
import { isMongoConnected } from '../config/db';
import { env } from '../config/env';
import { AdminUser } from '../models/AdminUser';
import { Branch } from '../models/Branch';
import { ClassType } from '../models/ClassType';
import { Enquiry } from '../models/Enquiry';
import { GalleryItem as GalleryModel } from '../models/GalleryItem';
import { SiteSettings } from '../models/SiteSettings';
import { Teacher } from '../models/Teacher';

const SAMPLE_DANCE_VIDEO =
  'https://assets.mixkit.co/videos/preview/mixkit-woman-dancing-in-a-dark-room-with-colorful-lights-42494-large.mp4';
const SAMPLE_DANCE_VIDEO_2 =
  'https://assets.mixkit.co/videos/preview/mixkit-ballerina-dancing-in-a-dark-studio-42516-large.mp4';

interface MemoryDb {
  initialized: boolean;
  admin: { _id: string; email: string; passwordHash: string; name: string; role: 'admin' } | null;
  teacher: TeacherProfile | null;
  classes: ClassTypeItem[];
  gallery: GalleryItem[];
  branches: BranchItem[];
  settings: SiteSettingsData | null;
  enquiries: EnquiryItem[];
}

const mem: MemoryDb = {
  initialized: false,
  admin: null,
  teacher: null,
  classes: [],
  gallery: [],
  branches: [],
  settings: null,
  enquiries: [],
};

function newId(): string {
  return crypto.randomBytes(12).toString('hex');
}

export async function initInMemoryStore(): Promise<void> {
  if (mem.initialized) return;
  const passwordHash = await bcrypt.hash(env.adminPassword, 10);
  mem.admin = {
    _id: newId(),
    email: env.adminEmail.toLowerCase(),
    passwordHash,
    name: 'Academy Director',
    role: 'admin',
  };

  mem.teacher = {
    _id: newId(),
    name: 'Konga Prasanth Kumar',
    title: 'Founder, Artistic Director & Principal Choreographer',
    bio: 'Trained for over 18 years in Kathak and Contemporary movement, Guru Ananya Sharma founded Aarohan Dance Academy to bridge timeless Indian classical discipline with modern theatrical choreography. She has choreographed for national cultural festivals, stage productions, and television showcases, mentoring thousands of students from their very first beat to international stages.',
    image: '/images/teacher.jpg',
    experienceYears: 18,
    quote:
      'Dance is not merely steps set to music—it is the moment breath, rhythm, and story become visible.',
    achievements: [
      {
        title: 'Sangeet Natak Yuva Puraskar Nominee',
        year: '2022',
        description: 'Recognized for excellence in classical & contemporary fusion choreography.',
      },
      {
        title: 'National Dance Championship — Best Choreography',
        year: '2020',
        description: 'Awarded 1st place for the ensemble production "Echoes of Ghungroo".',
      },
      {
        title: 'Visharad in Kathak (First Class Distinction)',
        year: '2012',
        description: 'Completed formal classical conservatory training under Pandit Rajendra Kulkarni.',
      },
      {
        title: '3,200+ Students Mentored',
        year: 'Ongoing',
        description: 'Guided students into conservatory programs, film choreography, and stage tours.',
      },
    ],
  };

  mem.classes = [
    {
      _id: newId(),
      title: 'Classical (Kathak & Bharatanatyam)',
      slug: 'classical',
      description:
        'Master intricate footwork (tatkar), graceful mudras, rhythmic chakkar spins, and expressive abhinaya rooted in traditional gharana lineage.',
      image:
        'https://images.unsplash.com/photo-1547153760-18fc86324498?auto=format&fit=crop&w=900&q=80',
      videoUrl: SAMPLE_DANCE_VIDEO_2,
      ageGroup: '6 – 45 Years',
      schedule: 'Tue, Thu, Sat • 5:00 PM – 6:30 PM',
      fee: '₹2,500 / month',
      category: ['Kids', 'Adults', 'Beginner', 'Advanced'],
      featured: true,
      order: 1,
    },
    {
      _id: newId(),
      title: 'Bollywood',
      slug: 'bollywood',
      description:
        'High-energy, expressive choreography blending classic Filmi grace with commercial grooves, stage presence, and infectious rhythm.',
      image:
        'https://images.unsplash.com/photo-1504609813442-a8924e83f76e?auto=format&fit=crop&w=900&q=80',
      videoUrl: SAMPLE_DANCE_VIDEO,
      ageGroup: '5 – 50 Years',
      schedule: 'Mon, Wed, Fri • 6:00 PM – 7:00 PM',
      fee: '₹2,000 / month',
      category: ['Kids', 'Adults', 'Beginner'],
      featured: true,
      order: 2,
    },
    {
      _id: newId(),
      title: 'Hip-Hop & Street',
      slug: 'hip-hop',
      description:
        'Build sharp isolations, grooving foundations, popping, locking, and freestyle confidence in an electrifying cypher environment.',
      image:
        'https://images.unsplash.com/photo-1535525153412-5a42439a210d?auto=format&fit=crop&w=900&q=80',
      videoUrl: SAMPLE_DANCE_VIDEO,
      ageGroup: '8 – 30 Years',
      schedule: 'Tue, Thu, Sat • 7:00 PM – 8:15 PM',
      fee: '₹2,400 / month',
      category: ['Kids', 'Adults', 'Beginner', 'Advanced'],
      featured: true,
      order: 3,
    },
    {
      _id: newId(),
      title: 'Contemporary',
      slug: 'contemporary',
      description:
        'Fluid floorwork, breath-driven phrasing, balance, and emotional storytelling combining modern technique with release-based movement.',
      image:
        'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?auto=format&fit=crop&w=900&q=80',
      videoUrl: SAMPLE_DANCE_VIDEO_2,
      ageGroup: '10 – 35 Years',
      schedule: 'Wed, Fri, Sun • 5:30 PM – 7:00 PM',
      fee: '₹2,800 / month',
      category: ['Adults', 'Advanced'],
      featured: true,
      order: 4,
    },
    {
      _id: newId(),
      title: 'Indian Folk',
      slug: 'folk',
      description:
        'Celebrate vibrant regional traditions including Garba, Bhangra, Lavani, and Kalbelia with authentic folk rhythms and group formations.',
      image:
        'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=900&q=80',
      videoUrl: SAMPLE_DANCE_VIDEO,
      ageGroup: '7 – 55 Years',
      schedule: 'Sat & Sun • 4:00 PM – 5:30 PM',
      fee: '₹1,800 / month',
      category: ['Kids', 'Adults', 'Beginner'],
      featured: false,
      order: 5,
    },
    {
      _id: newId(),
      title: 'Zumba Fitness',
      slug: 'zumba',
      description:
        'A joyful, calorie-burning dance fitness party fusing Latin, Bollywood, and international beats—no prior dance experience needed.',
      image:
        'https://images.unsplash.com/photo-1524594152303-9fd13543fe6e?auto=format&fit=crop&w=900&q=80',
      videoUrl: SAMPLE_DANCE_VIDEO,
      ageGroup: '16 – 60 Years',
      schedule: 'Mon – Fri • 7:30 AM – 8:30 AM',
      fee: '₹1,800 / month',
      category: ['Adults', 'Beginner'],
      featured: false,
      order: 6,
    },
  ];

  mem.gallery = [
    {
      _id: newId(),
      type: 'image',
      url: 'https://images.unsplash.com/photo-1508700929628-666bc8bd84ea?auto=format&fit=crop&w=1200&q=80',
      category: 'Stage Shows',
      caption: 'Annual Showcase — Spotlight Solo under Golden Beams',
      createdAt: new Date().toISOString(),
    },
    {
      _id: newId(),
      type: 'video',
      url: SAMPLE_DANCE_VIDEO,
      thumbnailUrl:
        'https://images.unsplash.com/photo-1504609813442-a8924e83f76e?auto=format&fit=crop&w=1000&q=80',
      category: 'Rehearsals',
      caption: 'Neon Stage Lighting Choreography Session',
      createdAt: new Date().toISOString(),
    },
    {
      _id: newId(),
      type: 'image',
      url: 'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?auto=format&fit=crop&w=1200&q=80',
      category: 'Contemporary',
      caption: 'Contemporary Ensemble — Fluidity in Motion',
      createdAt: new Date().toISOString(),
    },
    {
      _id: newId(),
      type: 'image',
      url: 'https://images.unsplash.com/photo-1535525153412-5a42439a210d?auto=format&fit=crop&w=1200&q=80',
      category: 'Hip-Hop',
      caption: 'Street Crew Cypher Night at Indiranagar Studio',
      createdAt: new Date().toISOString(),
    },
    {
      _id: newId(),
      type: 'video',
      url: SAMPLE_DANCE_VIDEO_2,
      thumbnailUrl:
        'https://images.unsplash.com/photo-1547153760-18fc86324498?auto=format&fit=crop&w=1000&q=80',
      category: 'Classical',
      caption: 'Classical Grace & Rhythm — Studio Film',
      createdAt: new Date().toISOString(),
    },
    {
      _id: newId(),
      type: 'image',
      url: 'https://images.unsplash.com/photo-1547153760-18fc86324498?auto=format&fit=crop&w=1200&q=80',
      category: 'Classical',
      caption: 'Kathak Arangetram & Ghungroo Recital',
      createdAt: new Date().toISOString(),
    },
    {
      _id: newId(),
      type: 'image',
      url: 'https://images.unsplash.com/photo-1524594152303-9fd13543fe6e?auto=format&fit=crop&w=1200&q=80',
      category: 'Workshops',
      caption: 'Weekend Dance & Fitness Intensive',
      createdAt: new Date().toISOString(),
    },
    {
      _id: newId(),
      type: 'image',
      url: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1200&q=80',
      category: 'Stage Shows',
      caption: 'Winter Theatrical Gala — Curtain Call',
      createdAt: new Date().toISOString(),
    },
  ];

  mem.branches = [
    {
      _id: newId(),
      name: 'Indiranagar Flagship Studio',
      address: '2nd Floor, 100 Feet Road, HAL 2nd Stage, Indiranagar, Bengaluru 560038',
      phone: '+91 94403 91307',
      mapLat: 12.9716,
      mapLng: 77.6412,
      images: [
        'https://images.unsplash.com/photo-1508700929628-666bc8bd84ea?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?auto=format&fit=crop&w=1000&q=80',
      ],
      videoUrl: SAMPLE_DANCE_VIDEO,
      timings: 'Mon – Sun: 6:30 AM – 9:30 PM',
      isMain: true,
    },
    {
      _id: newId(),
      name: 'Koramangala Performing Arts Center',
      address: '4th Block, 80 Feet Road, Near Sony Signal, Koramangala, Bengaluru 560034',
      phone: '+91 98668 18210',
      mapLat: 12.9352,
      mapLng: 77.6245,
      images: [
        'https://images.unsplash.com/photo-1535525153412-5a42439a210d?auto=format&fit=crop&w=1000&q=80',
      ],
      videoUrl: SAMPLE_DANCE_VIDEO_2,
      timings: 'Tue – Sun: 7:00 AM – 9:00 PM',
      isMain: false,
    },
    {
      _id: newId(),
      name: 'Jayanagar Cultural Wing',
      address: '11th Main, 4th Block, Jayanagar, Bengaluru 560011',
      phone: '+91 94403 91307',
      mapLat: 12.925,
      mapLng: 77.5938,
      images: [
        'https://images.unsplash.com/photo-1547153760-18fc86324498?auto=format&fit=crop&w=1000&q=80',
      ],
      timings: 'Mon – Sat: 4:00 PM – 8:30 PM',
      isMain: false,
    },
  ];

  mem.settings = {
    _id: newId(),
    academyName: 'Mayura Natyalaya Academy',
    tagline: 'Where Classical Discipline Meets Theatrical Spotlight',
    logo: '/images/logo.png',
    whatsappNumber: '+919440391307',
    phone: '+91 94403 91307',
    email: 'admissions@aarohandance.com',
    socialLinks: {
      instagram: 'https://www.instagram.com/p/DghPx7YGjd8/?gwpx=MTUxZGV0MHFmZjhhcg==',
      youtube: 'https://www.youtube.com/@MAYURANATYALAYA',
      facebook: 'https://facebook.com/aarohandance',
    },
    heroVideoUrl: SAMPLE_DANCE_VIDEO,
    heroPosterUrl:
      'https://images.unsplash.com/photo-1508700929628-666bc8bd84ea?auto=format&fit=crop&w=1600&q=80',
    story:
      'Born in 2012 inside a single sunlit rehearsal room, Aarohan Dance Academy has grown into a premier conservatory for classical, Bollywood, street, and contemporary dance. Our sprung-hardwood studios, theatrical lighting rigs, and nurturing faculty empower every learner—from 5-year-old beginners to touring professionals—to discover their signature voice.',
    mission:
      'To provide authentic, structured, and joyful dance education that honors classical roots while embracing global contemporary choreography.',
    vision:
      'To build a vibrant community of confident performers, creators, and lifelong lovers of movement across every stage.',
    stats: {
      yearsExperience: 14,
      studentsTrained: 3200,
      awardsWon: 48,
      branchesCount: 3,
    },
    testimonials: [
      {
        name: 'Meera Nair',
        role: 'Parent of Kathak Student (Age 9)',
        quote:
          'My daughter walked in shy and now commands the annual stage with poise. Guru Ananya balances warmth with extraordinary rigor.',
        rating: 5,
      },
      {
        name: 'Rohan Deshmukh',
        role: 'Contemporary & Hip-Hop Batch',
        quote:
          'The studio floors, sound system, and choreography quality rival professional touring companies. Every class feels electric.',
        rating: 5,
      },
      {
        name: 'Priya Menon',
        role: 'Adult Bollywood & Zumba Member',
        quote:
          'The morning Zumba and evening Bollywood batches are the highlight of my week—zero judgment, pure energy, and real technique.',
        rating: 5,
      },
    ],
  };

  mem.enquiries = [
    {
      _id: newId(),
      name: 'Kavya Iyer',
      phone: '+91 98450 11223',
      email: 'kavya.iyer@example.com',
      classInterest: 'Classical (Kathak & Bharatanatyam)',
      branch: 'Indiranagar Flagship Studio',
      message: 'Looking for weekend beginner Kathak batches for my 8-year-old daughter.',
      status: 'new',
      createdAt: new Date().toISOString(),
    },
    {
      _id: newId(),
      name: 'Arjun Kapoor',
      phone: '+91 99001 44556',
      email: 'arjun.k@example.com',
      classInterest: 'Hip-Hop & Street',
      branch: 'Koramangala Performing Arts Center',
      message: 'Interested in joining the evening adult Hip-Hop batch starting this month.',
      status: 'contacted',
      createdAt: new Date().toISOString(),
    },
  ];

  mem.initialized = true;
}

export const dataStore = {
  async findAdminByEmail(email: string) {
    if (isMongoConnected) return AdminUser.findOne({ email: email.toLowerCase() });
    await initInMemoryStore();
    return mem.admin && mem.admin.email === email.toLowerCase() ? mem.admin : null;
  },

  async getTeacher() {
    if (isMongoConnected) return Teacher.findOne().lean();
    await initInMemoryStore();
    return mem.teacher;
  },
  async upsertTeacher(data: TeacherProfile) {
    if (isMongoConnected) {
      const existing = await Teacher.findOne();
      return existing
        ? Teacher.findByIdAndUpdate(existing._id, data, { new: true, runValidators: true })
        : Teacher.create(data);
    }
    await initInMemoryStore();
    mem.teacher = { ...data, _id: mem.teacher?._id || newId() };
    return mem.teacher;
  },

  async getClasses(category?: string) {
    if (isMongoConnected) {
      const filter = category && category !== 'All' ? { category } : {};
      return ClassType.find(filter).sort({ order: 1, createdAt: 1 }).lean();
    }
    await initInMemoryStore();
    return category && category !== 'All'
      ? mem.classes.filter((c) => c.category.includes(category as ClassTypeItem['category'][number]))
      : mem.classes;
  },
  async createClass(data: Omit<ClassTypeItem, '_id'>) {
    if (isMongoConnected) return ClassType.create(data);
    await initInMemoryStore();
    const created: ClassTypeItem = { ...data, _id: newId(), createdAt: new Date().toISOString() };
    mem.classes.push(created);
    return created;
  },
  async updateClass(id: string, data: Omit<ClassTypeItem, '_id'>) {
    if (isMongoConnected) {
      return ClassType.findByIdAndUpdate(id, data, { new: true, runValidators: true });
    }
    await initInMemoryStore();
    const idx = mem.classes.findIndex((c) => c._id === id);
    if (idx === -1) return null;
    mem.classes[idx] = { ...mem.classes[idx], ...data, _id: id };
    return mem.classes[idx];
  },
  async deleteClass(id: string) {
    if (isMongoConnected) return ClassType.findByIdAndDelete(id);
    await initInMemoryStore();
    const idx = mem.classes.findIndex((c) => c._id === id);
    if (idx === -1) return null;
    return mem.classes.splice(idx, 1)[0];
  },

  async getGallery(category?: string) {
    if (isMongoConnected) {
      const filter = category && category !== 'All' ? { category } : {};
      return GalleryModel.find(filter).sort({ createdAt: -1 }).lean();
    }
    await initInMemoryStore();
    return category && category !== 'All'
      ? mem.gallery.filter((g) => g.category === category)
      : mem.gallery;
  },
  async createGalleryItem(data: Omit<GalleryItem, '_id'>) {
    if (isMongoConnected) return GalleryModel.create(data);
    await initInMemoryStore();
    const created: GalleryItem = { ...data, _id: newId(), createdAt: new Date().toISOString() };
    mem.gallery.unshift(created);
    return created;
  },
  async deleteGalleryItem(id: string) {
    if (isMongoConnected) return GalleryModel.findByIdAndDelete(id);
    await initInMemoryStore();
    const idx = mem.gallery.findIndex((g) => g._id === id);
    if (idx === -1) return null;
    return mem.gallery.splice(idx, 1)[0];
  },

  async getBranches() {
    if (isMongoConnected) return Branch.find().sort({ isMain: -1, createdAt: 1 }).lean();
    await initInMemoryStore();
    return mem.branches;
  },
  async createBranch(data: Omit<BranchItem, '_id'>) {
    if (isMongoConnected) return Branch.create(data);
    await initInMemoryStore();
    const created: BranchItem = { ...data, _id: newId(), createdAt: new Date().toISOString() };
    mem.branches.push(created);
    return created;
  },
  async updateBranch(id: string, data: Omit<BranchItem, '_id'>) {
    if (isMongoConnected) {
      return Branch.findByIdAndUpdate(id, data, { new: true, runValidators: true });
    }
    await initInMemoryStore();
    const idx = mem.branches.findIndex((b) => b._id === id);
    if (idx === -1) return null;
    mem.branches[idx] = { ...mem.branches[idx], ...data, _id: id };
    return mem.branches[idx];
  },
  async deleteBranch(id: string) {
    if (isMongoConnected) return Branch.findByIdAndDelete(id);
    await initInMemoryStore();
    const idx = mem.branches.findIndex((b) => b._id === id);
    if (idx === -1) return null;
    return mem.branches.splice(idx, 1)[0];
  },

  async getSettings() {
    if (isMongoConnected) return SiteSettings.findOne().lean();
    await initInMemoryStore();
    return mem.settings;
  },
  async upsertSettings(data: SiteSettingsData) {
    if (isMongoConnected) {
      const existing = await SiteSettings.findOne();
      return existing
        ? SiteSettings.findByIdAndUpdate(existing._id, data, { new: true, runValidators: true })
        : SiteSettings.create(data);
    }
    await initInMemoryStore();
    mem.settings = { ...data, _id: mem.settings?._id || newId() };
    return mem.settings;
  },

  async createEnquiry(data: Omit<EnquiryItem, '_id' | 'status'>) {
    if (isMongoConnected) return Enquiry.create({ ...data, status: 'new' });
    await initInMemoryStore();
    const created: EnquiryItem = {
      ...data,
      _id: newId(),
      status: 'new',
      createdAt: new Date().toISOString(),
    };
    mem.enquiries.unshift(created);
    return created;
  },
  async getEnquiries(status?: string) {
    if (isMongoConnected) {
      const filter =
        status && ['new', 'contacted', 'archived'].includes(status) ? { status } : {};
      return Enquiry.find(filter).sort({ createdAt: -1 }).lean();
    }
    await initInMemoryStore();
    return status && ['new', 'contacted', 'archived'].includes(status)
      ? mem.enquiries.filter((e) => e.status === status)
      : mem.enquiries;
  },
  async updateEnquiryStatus(id: string, status: EnquiryStatus) {
    if (isMongoConnected) {
      return Enquiry.findByIdAndUpdate(id, { status }, { new: true, runValidators: true });
    }
    await initInMemoryStore();
    const idx = mem.enquiries.findIndex((e) => e._id === id);
    if (idx === -1) return null;
    mem.enquiries[idx] = { ...mem.enquiries[idx], status, updatedAt: new Date().toISOString() };
    return mem.enquiries[idx];
  },
  async deleteEnquiry(id: string) {
    if (isMongoConnected) return Enquiry.findByIdAndDelete(id);
    await initInMemoryStore();
    const idx = mem.enquiries.findIndex((e) => e._id === id);
    if (idx === -1) return null;
    return mem.enquiries.splice(idx, 1)[0];
  },
};
