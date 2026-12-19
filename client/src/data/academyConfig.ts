/**
 * CENTRAL ACADEMY CONFIGURATION & CONTENT FILE
 * ============================================
 * Edit this single file to customize all text, names, phone numbers,
 * social links, branch details, classes, gallery items, and form handlers.
 * Search for `TODO:` to find every placeholder item to replace.
 */

export interface ClassGalleryMedia {
  url: string;
  caption: string;
}

export interface ClassicalDanceClass {
  slug: 'bharatanatyam' | 'kuchipudi' | 'kathakali';
  title: string;
  subtitle: string;
  shortDescription: string;
  fullDescription: string;
  coverImage: string;
  schedule: string;
  ageGroup: string;
  gallery: ClassGalleryMedia[];
  videos: {
    url: string;
    poster?: string;
    title: string;
  }[];
}

export interface PerformanceGalleryItem {
  id: string;
  type: 'image' | 'video';
  url: string;
  thumbnailUrl?: string;
  title: string;
  danceForm: string;
}

export interface BranchDetail {
  slug: 'chintalapudi' | 'jangareddygudem' | 'koyyalagudem';
  name: string;
  place: string;
  tagline: string;
  coverImage: string;
  address: string;
  timings: string;
  phone: string;
  whatsappNumber: string;
  maintainer: {
    name: string;
    role: string;
    photo: string;
  };
  mapLat: number;
  mapLng: number;
  googleMapsShareUrl: string;
  images: string[];
  videos: {
    url: string;
    poster?: string;
    title: string;
  }[];
}

// Public placeholder dance videos (TODO: Replace with your academy's own MP4 / Cloudinary videos)
const PLACEHOLDER_VIDEO_1 =
  'https://assets.mixkit.co/videos/preview/mixkit-ballerina-dancing-in-a-dark-studio-42516-large.mp4';
const PLACEHOLDER_VIDEO_2 =
  'https://assets.mixkit.co/videos/preview/mixkit-woman-dancing-in-a-dark-room-with-colorful-lights-42494-large.mp4';

export const academyConfig = {
  // TODO: Replace with your Academy Name, Logo image URL/path (e.g. "/images/logo.png"), and Tagline
  academyName: 'Mayura Natyalaya Academy',
  shortName: 'Mayura Natyalaya Academy',
  tagline: 'Preserving the Sacred Grace of Classical Kuchipudi Dance',
  logoUrl: '/images/logo.png',
  establishedYear: 2010,

  // TODO: Replace with your primary Contact Phone, WhatsApp, Email, and Formspree endpoint
  contact: {
    phone: '+91 94403 91307',
    secondaryPhone: '+91 98668 18210',
    whatsappNumber: '+919440391307',
    email: '',
    // Formspree integration: create a free form at https://formspree.io and paste your form ID/URL
    // Can also be set via NEXT_PUBLIC_FORMSPREE_ENDPOINT in .env.local
    formspreeEndpoint: process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || '', // TODO: e.g. 'https://formspree.io/f/yourFormId'
    socialLinks: {
      instagram: 'https://www.instagram.com/p/DghPx7YGjd8/?gwpx=MTUxZGV0MHFmZjhhcg==',
      youtube: 'https://www.youtube.com/@MAYURANATYALAYA',
      facebook: 'https://facebook.com/natyakalakshetra', // TODO: Replace with real Facebook URL
    },
  },

  // Hero background video and academy pamphlet
  hero: {
    posterImage: '',
    pamphletImage: '/images/pamphlet.jpg',
    backgroundVideoUrl: '/videos/hero-bg.mp4',
    fallbackVideoUrl: '/videos/hero-bg.mp4',
  },

  // Teacher details, portrait photo, qualifications, specializations, and achievements
  teacher: {
    fullName: 'Konga Prasanth Kumar',
    honorificTitle: 'Founder & Principal Guru',
    qualifications: 'Kuchipudi Diploma',
    experienceYears: 20,
    photo: '/images/teacher.jpg',
    specializations: ['Kuchipudi', 'Bhavam & Abhinayam', 'Laya & Footwork (Adugulu)'],
    intro:
      'Having rendered distinguished service in the field of Kuchipudi dance for over 20 years, he has been molding and shaping numerous students. With immense dedication to the art of dance, he patiently teaches his disciples the expression (bhavam), rhythmic footwork/steps (bharagimalu/adugulu), rhythm (laya), and acting/expression (abhinayam) of classical dance.',
    quote:
      'When the foot meets the earth in rhythm and the hand speaks in mudra, tradition comes alive in every heartbeat.',
    achievements: [
      'Natya Manjeera',
      'Acharya Devo Bhava',
      'Natya Mayuri',
      'Sandi Award',
      'Natya Mayukha',
      'Natya Bhageeratha',
      'Adi Yogi',
      'Nritya Tapaswi',
      'Natya Kalaprapoorna',
      'Natya Sarathi',
    ],
    guinnessRecord: {
      title: 'Guinness World Record',
      description: 'He has received special recognition as a Guinness World Record Holder.',
    },
  },

  // Page 5: About the Academy
  aboutAcademy: {
    intro:
      'Founded in 2010, Mayura Natyalaya Academy is a sanctuary for classical Indian performing arts in Eluru and West Godavari. Our structured gurukul-inspired curriculum nurtures discipline, cultural pride, and stage confidence in children and adults alike.',
    vision:
      'Preserving the grandeur of traditional Kuchipudi dance and fostering interest in Indian culture and traditions among the youth.',
    mission:
      'Providing dedicated, patient training in classical dance fundamentals (bhavam, laya, abhinayam), guiding students to excel in competitions and certificate exams, and organizing platforms like the Summer Dance Completion program to showcase student talent.',
    prominentPerformances: [
      'Srisailam',
      'Tamil Nadu',
      'Thanjavur',
      'Melattur',
      'Kerala',
      'Andhra Bhavan, Delhi',
      'Ravindra Bharathi Auditorium, Hyderabad',
      'YMCA Hall, Eluru',
      'Tummalapalli Kalakshetram, Vijayawada',
      'Pedda Tirupati Devasthanam',
      'Mahati Auditorium, Visakhapatnam',
    ],
  },

  // Page 3: Classical Dance Forms (reusable component driven by this array)
  classes: [
    {
      slug: 'kuchipudi',
      title: 'Kuchipudi',
      subtitle: 'Graceful Telugu Classical Dance-Drama',
      shortDescription:
        'Vibrant Telugu classical tradition blending brisk footwork, fluid sculpturesque movements, tarangam plate-dancing, and expressive drama.',
      fullDescription:
        'Celebrated for its lyrical grace and dramatic vitality, our Kuchipudi curriculum trains students in Manduka Shabdam, Tarangam (brass plate rhythm), Bhama Kalapam excerpts, and classical Carnatic tala mastery.',
      coverImage: '/images/gallery/academy-stage-5.jpg',
      schedule: 'Mon, Wed, Fri • 5:30 PM – 7:00 PM',
      ageGroup: '7 Years & Above',
      gallery: [
        {
          url: '/images/gallery/academy-stage-5.jpg',
          caption: 'Kuchipudi Ensemble — Venkateswara Temple Stage',
        },
        {
          url: '/images/gallery/academy-solo-6.jpg',
          caption: 'Classical Nataraja Posture & Mudra Solo',
        },
        {
          url: '/images/gallery/academy-stage-9.jpg',
          caption: 'Kuchipudi Classical Pose Formation',
        },
      ],
      videos: [
        {
          url: '/videos/kuchipudi-performance-1.mp4',
          poster: '/images/gallery/academy-stage-5.jpg',
          title: 'Kuchipudi Stage Performance — Mayura Natyalaya Academy',
        },
        {
          url: '/videos/kuchipudi-performance-2.mp4',
          poster: '/images/gallery/academy-stage-9.jpg',
          title: 'Kuchipudi Classical Recital — Mayura Natyalaya Academy',
        },
      ],
    },
  ] as ClassicalDanceClass[],

  // Page 4: Performance Gallery (All / Stage / Awards / Videos)
  gallery: [
    {
      id: 'gal-real-vid-1',
      type: 'video',
      url: '/videos/kuchipudi-performance-1.mp4',
      thumbnailUrl: '/images/gallery/academy-stage-5.jpg',
      title: 'Kuchipudi Stage Performance — Mayura Natyalaya Academy',
      danceForm: 'Kuchipudi',
    },
    {
      id: 'gal-real-vid-2',
      type: 'video',
      url: '/videos/kuchipudi-performance-2.mp4',
      thumbnailUrl: '/images/gallery/academy-stage-9.jpg',
      title: 'Kuchipudi Classical Recital — Mayura Natyalaya Academy',
      danceForm: 'Kuchipudi',
    },
    {
      id: 'gal-real-1',
      type: 'image',
      url: '/images/gallery/academy-stage-3.jpg',
      title: 'Trimurti Classical Dance Recital — Sankranti Sambaraalu',
      danceForm: 'Kuchipudi',
    },
    {
      id: 'gal-real-2',
      type: 'image',
      url: '/images/gallery/academy-stage-4.jpg',
      title: 'Sankranti Sambaraalu Ensemble Stage Performance',
      danceForm: 'Kuchipudi',
    },
    {
      id: 'gal-real-3',
      type: 'image',
      url: '/images/gallery/academy-awards-2.jpg',
      title: 'Mayura Natyalaya Academy — Awards & Certificates Felicitation',
      danceForm: 'Awards & Honors',
    },
    {
      id: 'gal-real-4',
      type: 'image',
      url: '/images/gallery/academy-group-1.jpg',
      title: 'Kuchipudi Prarambhika Exam Batch — Mayura Natyalaya',
      danceForm: 'Kuchipudi',
    },
    {
      id: 'gal-real-5',
      type: 'image',
      url: '/images/gallery/academy-stage-5.jpg',
      title: 'Kuchipudi Ensemble — Venkateswara Temple Stage',
      danceForm: 'Kuchipudi',
    },
    {
      id: 'gal-real-6',
      type: 'image',
      url: '/images/gallery/academy-solo-6.jpg',
      title: 'Classical Nataraja Posture & Mudra Solo',
      danceForm: 'Kuchipudi',
    },
    {
      id: 'gal-real-7',
      type: 'image',
      url: '/images/gallery/academy-stage-7.jpg',
      title: 'Mythological Kuchipudi Dance-Drama Showcase',
      danceForm: 'Kuchipudi',
    },
    {
      id: 'gal-real-8',
      type: 'image',
      url: '/images/gallery/academy-stage-8.jpg',
      title: 'Sankranti Sambaraalu — Academy Team & Guests',
      danceForm: 'Academy Event',
    },
    {
      id: 'gal-real-9',
      type: 'image',
      url: '/images/gallery/academy-stage-9.jpg',
      title: 'Kuchipudi Classical Pose Formation',
      danceForm: 'Kuchipudi',
    },
    {
      id: 'gal-real-10',
      type: 'image',
      url: '/images/gallery/academy-stage-10.jpg',
      title: 'Guru & Kuchipudi Dancers — Stage Recital',
      danceForm: 'Kuchipudi',
    },
    {
      id: 'gal-real-11',
      type: 'image',
      url: '/images/gallery/academy-group-11.jpg',
      title: 'Mayura Natyalaya Academy — Jangareddygudem Studio Batch',
      danceForm: 'Academy Event',
    },
    {
      id: 'gal-real-12',
      type: 'image',
      url: '/images/gallery/academy-prize-12.jpg',
      title: 'Nritya Tapaswi Award Felicitation — Eluru',
      danceForm: 'Awards & Honors',
    },
    {
      id: 'gal-real-13',
      type: 'image',
      url: '/images/gallery/academy-prize-13.jpg',
      title: 'Stage Honor & Trophy Presentation — Kuchipudi Recital',
      danceForm: 'Awards & Honors',
    },
  ] as PerformanceGalleryItem[],

  // Page 6: Three Branches (Jangareddygudem [Main], Chintalapudi, Koyyalagudem)
  branches: [
    {
      slug: 'jangareddygudem',
      name: 'Jangareddygudem Branch',
      place: 'Jangareddygudem',
      tagline: 'Main Branch & Kuchipudi Performing Wing',
      coverImage: '/images/logo.png',
      address:
        'Opposite Palakollu Tiffin Center, on the street across from Sonovision, Ashwaraopeta Road, Jangareddygudem, Andhra Pradesh',
      timings: 'Tue – Sun: 4:30 PM – 8:00 PM',
      phone: '+91 98668 18210',
      whatsappNumber: '+919866818210',
      maintainer: {
        name: 'Konga Prasanth Kumar',
        role: 'Founder & Principal Guru',
        photo: '/images/teacher.jpg',
      },
      mapLat: 17.1225833,
      mapLng: 81.2938333,
      googleMapsShareUrl:
        "https://www.google.com/maps/place/17%C2%B007'21.3%22N+81%C2%B017'37.8%22E/@17.1225833,81.2912584,17z/data=!3m1!4b1!4m4!3m3!8m2!3d17.1225833!4d81.2938333?hl=en&entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D",
      images: [
        '/images/branches/jangareddygudem-1.jpg',
        '/images/branches/jangareddygudem-2.jpg',
        '/images/branches/jangareddygudem-3.jpg',
      ],
      videos: [],
    },
    {
      slug: 'chintalapudi',
      name: 'Chintalapudi Branch',
      place: 'Chintalapudi',
      tagline: 'Cultural Studio & Classical Conservatory',
      coverImage: '/images/logo.png',
      address:
        'Opposite the Government Hospital, Brahmin Street, across from Shubhamastu, Chintalapudi, Andhra Pradesh',
      timings: 'Mon – Sun: 6:00 AM – 8:30 AM & 4:30 PM – 8:00 PM',
      phone: '+91 94403 91307',
      whatsappNumber: '+919440391307',
      maintainer: {
        name: 'Konga Prasanth Kumar',
        role: 'Founder & Principal Guru',
        photo: '/images/teacher.jpg',
      },
      mapLat: 17.06975,
      mapLng: 80.9850556,
      googleMapsShareUrl:
        "https://www.google.com/maps/place/17%C2%B004'11.1%22N+80%C2%B059'06.2%22E/@17.06975,80.9850556,17z/data=!3m1!4b1!4m4!3m3!8m2!3d17.06975!4d80.9850556?hl=en",
      images: [
        '/images/branches/chintalapudi-1.jpg',
        '/images/branches/chintalapudi-2.jpg',
        '/images/branches/chintalapudi-3.jpg',
        '/images/branches/chintalapudi-4.jpg',
      ],
      videos: [],
    },
    {
      slug: 'koyyalagudem',
      name: 'Koyyalagudem Branch',
      place: 'Koyyalagudem',
      tagline: 'Classical Heritage & Youth Training Center',
      coverImage: '/images/logo.png',
      address: 'Kanyaka Parameswari Temple, Kannapuram Road, Koyyalagudem, Andhra Pradesh',
      timings: 'Mon – Sat: 4:30 PM – 7:30 PM • Sun: 8:00 AM – 11:00 AM',
      phone: '+91 94403 91307',
      whatsappNumber: '+919440391307',
      maintainer: {
        name: 'Konga Prasanth Kumar',
        role: 'Founder & Principal Guru',
        photo: '/images/teacher.jpg',
      },
      mapLat: 17.1268,
      mapLng: 81.4184,
      googleMapsShareUrl: 'https://www.google.com/maps/dir/?api=1&destination=17.1268,81.4184', // TODO: Replace with exact Google Maps pin
      images: [],
      videos: [],
    },
  ] as BranchDetail[],
};
