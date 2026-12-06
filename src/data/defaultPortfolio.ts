import { PortfolioState } from '../types/portfolio';

export const DEFAULT_PORTFOLIO_STATE: PortfolioState = {
  profile: {
    brandName: 'FRIMPONG',
    firstName: 'FRIMPONG',
    fullName: 'Elijah Frimpong',
    roleTitle: 'Full-Stack Developer · Networking · Designer',
    education: 'HND Computer Networking Management (KTU)',
    heroSummary:
      'Final-year Computer Networking student building web portals, desktop systems, 3D visuals, and brand design in Koforidua, Ghana.',
    aboutHeading: 'Elijah Frimpong.',
    aboutBio:
      'Level 300 HND Computer Networking Management student at Koforidua Technical University (KTU) with hands-on experience in OS installation, network setup, full-stack web apps, JavaFX systems, graphic design, 3D modeling, and music production.',
    email: 'frimpongvhasty@gmail.com',
    location: 'Koforidua, Ghana',
    portraitUrl: '/assets/aistudio/contact_portrait_fit_cutout.png',
  },
  projects: [
    {
      id: 'elifrent-portal',
      title: 'ElifRent — Hostel Portal',
      client: 'Hostels & Homes Ghana',
      year: '2025',
      category: 'Web & Full-Stack',
      role: 'Full-Stack Developer',
      summary:
        'Deployed student hostel booking portal built with Node.js, Express, MongoDB Atlas, and EJS featuring location search, price filtering, and Mobile Money verification.',
      deliverables: [
        'Node.js',
        'Express',
        'MongoDB Atlas',
        'EJS',
        'Mobile Money',
      ],
      artworkKey: 'custom',
      customImageUrl: '/assets/aistudio/elifrent_clean.png',
      featured: true,
      liveUrl: 'https://ghana-rent-portal.onrender.com',
    },
    {
      id: 'mira-ai-companion',
      title: 'Mira — AI Companion',
      client: 'Personal Desktop Assistant',
      year: '2026',
      category: 'Desktop & Systems',
      role: 'Creator & Developer',
      summary:
        'Stylized voice-enabled personal desktop AI companion featuring a glowing holographic avatar interface.',
      deliverables: [
        'Desktop AI Assistant',
        'Voice Interaction',
        '3D Avatar UI',
        'Custom Interface',
      ],
      artworkKey: 'custom',
      customImageUrl: '/assets/aistudio/mira_companion_cutout.png',
    },
    {
      id: 'rollcall-attendance',
      title: 'RollCall Attendance Tracker',
      client: 'Koforidua Technical University',
      year: '2026',
      category: 'Desktop & Systems',
      role: 'Full-Stack Developer',
      summary:
        'Role-based KTU attendance management application supporting Student, Lecturer, and Admin portals with mobile companion support.',
      deliverables: [
        'Student / Lecturer / Admin Auth',
        'Attendance Tracking',
        'Desktop & Mobile UI',
      ],
      artworkKey: 'custom',
      customImageUrl: '/assets/aistudio/rollcall_tracker_clean.png',
    },
    {
      id: 'brender-studio',
      title: 'B-Render Visualization',
      client: 'Architectural Visualization Studio',
      year: '2026',
      category: 'Design & 3D',
      role: 'Web Designer & Developer',
      summary:
        'Live architectural visualization showcase and booking website featuring Aburi Horizon Villa with light/dark mode and client inquiry workflow.',
      deliverables: [
        'Web Design',
        'Node.js & Express',
        'Booking Flow',
        '3D Showcase',
      ],
      artworkKey: 'custom',
      customImageUrl: '/assets/aistudio/brender_web_clean.png',
      liveUrl: 'https://b-render-website.onrender.com',
    },
    {
      id: 'brender-links',
      title: 'B-Render Official Links',
      client: 'B-Render Studio Hub',
      year: '2026',
      category: 'Web & Full-Stack',
      role: 'Web Developer',
      summary:
        'Custom dark-mode link hub connecting B-Render architectural visualization social channels, WhatsApp booking, and portfolio platforms.',
      deliverables: [
        'Custom Link Hub',
        'Responsive UI',
        'Render Deployment',
      ],
      artworkKey: 'custom',
      customImageUrl: '/assets/aistudio/brender_links_clean.png',
      liveUrl: 'https://b-render1.onrender.com',
    },
    {
      id: 'vastitech-vhasty',
      title: 'Vhasty Tech & Social Hub',
      client: 'Koforidua Services & Social Hub',
      year: '2025',
      category: 'Web & Full-Stack',
      role: 'Founder & Developer',
      summary:
        'Official Vhasty Tech web hub and services platform for laptop and smartphone repair, web development, and direct contact links.',
      deliverables: [
        'Web Development',
        'Hardware Repair',
        'Render Deployment',
      ],
      artworkKey: 'custom',
      customImageUrl: '/assets/aistudio/vhasty_links_clean.png',
      liveUrl: 'https://my-social-media-online-2.onrender.com',
    },
  ],
};

export const CAPABILITIES = [
  {
    index: '01.',
    title: 'Web & Mobile — Node.js, Express, React, MongoDB, Capacitor',
  },
  {
    index: '02.',
    title: 'Networking & Hardware — OS Setup, Network Config, Vhasty Tech',
  },
  {
    index: '03.',
    title: 'Desktop & OOP — Java, JavaFX, MySQL/SQLite, C++, VB.NET',
  },
  {
    index: '04.',
    title: 'Creative & 3D — Photoshop (Vastitech), Blender, Motion UI, Music',
  },
];

export const CONTACT_AVATAR_URL =
  '/assets/aistudio/contact_portrait_fit_cutout.png';
