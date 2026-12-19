import bcrypt from 'bcryptjs';
import { env } from '../config/env';
import { AdminUser } from '../models/AdminUser';
import { Branch } from '../models/Branch';
import { ClassType } from '../models/ClassType';
import { Enquiry } from '../models/Enquiry';
import { GalleryItem } from '../models/GalleryItem';
import { SiteSettings } from '../models/SiteSettings';
import { Teacher } from '../models/Teacher';

// Public sample dance/stage video for placeholder previews
const SAMPLE_DANCE_VIDEO =
  'https://assets.mixkit.co/videos/preview/mixkit-woman-dancing-in-a-dark-room-with-colorful-lights-42494-large.mp4';
const SAMPLE_DANCE_VIDEO_2 =
  'https://assets.mixkit.co/videos/preview/mixkit-ballerina-dancing-in-a-dark-studio-42516-large.mp4';

/**
 * Seeds initial sample data if collections are empty.
 * Safe to call on server startup (idempotent).
 */
export async function seedIfEmpty(force = false): Promise<void> {
  if (force) {
    await Promise.all([
      AdminUser.deleteMany({}),
      Teacher.deleteMany({}),
      ClassType.deleteMany({}),
      GalleryItem.deleteMany({}),
      Branch.deleteMany({}),
      SiteSettings.deleteMany({}),
      Enquiry.deleteMany({}),
    ]);
  }

  const adminCount = await AdminUser.countDocuments();
  if (adminCount === 0) {
    const passwordHash = await bcrypt.hash(env.adminPassword, 12);
    await AdminUser.create({
      email: env.adminEmail,
      passwordHash,
      name: 'Academy Director',
      role: 'admin',
    });
  }

  const teacherCount = await Teacher.countDocuments();
  if (teacherCount === 0) {
    await Teacher.create({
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
    });
  }

  const classesCount = await ClassType.countDocuments();
  if (classesCount === 0) {
    await ClassType.insertMany([
      {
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
    ]);
  }

  const galleryCount = await GalleryItem.countDocuments();
  if (galleryCount === 0) {
    await GalleryItem.insertMany([
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1508700929628-666bc8bd84ea?auto=format&fit=crop&w=1200&q=80',
        category: 'Stage Shows',
        caption: 'Annual Showcase — Spotlight Solo under Golden Beams',
      },
      {
        type: 'video',
        url: SAMPLE_DANCE_VIDEO,
        thumbnailUrl:
          'https://images.unsplash.com/photo-1504609813442-a8924e83f76e?auto=format&fit=crop&w=1000&q=80',
        category: 'Rehearsals',
        caption: 'Neon Stage Lighting Choreography Session',
      },
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?auto=format&fit=crop&w=1200&q=80',
        category: 'Contemporary',
        caption: 'Contemporary Ensemble — Fluidity in Motion',
      },
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1535525153412-5a42439a210d?auto=format&fit=crop&w=1200&q=80',
        category: 'Hip-Hop',
        caption: 'Street Crew Cypher Night at Indiranagar Studio',
      },
      {
        type: 'video',
        url: SAMPLE_DANCE_VIDEO_2,
        thumbnailUrl:
          'https://images.unsplash.com/photo-1547153760-18fc86324498?auto=format&fit=crop&w=1000&q=80',
        category: 'Classical',
        caption: 'Classical Grace & Rhythm — Studio Film',
      },
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1547153760-18fc86324498?auto=format&fit=crop&w=1200&q=80',
        category: 'Classical',
        caption: 'Kathak Arangetram & Ghungroo Recital',
      },
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1524594152303-9fd13543fe6e?auto=format&fit=crop&w=1200&q=80',
        category: 'Workshops',
        caption: 'Weekend Dance & Fitness Intensive',
      },
      {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1200&q=80',
        category: 'Stage Shows',
        caption: 'Winter Theatrical Gala — Curtain Call',
      },
    ]);
  }

  const branchCount = await Branch.countDocuments();
  if (branchCount === 0) {
    await Branch.insertMany([
      {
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
    ]);
  }

  const settingsCount = await SiteSettings.countDocuments();
  if (settingsCount === 0) {
    await SiteSettings.create({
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
    });
  }

  const enquiryCount = await Enquiry.countDocuments();
  if (enquiryCount === 0) {
    await Enquiry.insertMany([
      {
        name: 'Kavya Iyer',
        phone: '+91 98450 11223',
        email: 'kavya.iyer@example.com',
        classInterest: 'Classical (Kathak & Bharatanatyam)',
        branch: 'Indiranagar Flagship Studio',
        message: 'Looking for weekend beginner Kathak batches for my 8-year-old daughter.',
        status: 'new',
      },
      {
        name: 'Arjun Kapoor',
        phone: '+91 99001 44556',
        email: 'arjun.k@example.com',
        classInterest: 'Hip-Hop & Street',
        branch: 'Koramangala Performing Arts Center',
        message: 'Interested in joining the evening adult Hip-Hop batch starting this month.',
        status: 'contacted',
      },
    ]);
  }
}
