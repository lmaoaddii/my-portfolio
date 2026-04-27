import { Project, Skill, Tool } from './types';

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'KIITFEST 8.0',
    category: 'Events / Branding / Print',
    description: 'Comprehensive branding and print design for KIITFEST 8.0, a premier cultural and technical festival.',
    thumbnail: 'https://mir-s3-cdn-cf.behance.net/project_modules/fs/b50458224610735.680e705edd08b.png',
    year: '2024',
    client: 'KIIT University',
    link: 'https://www.behance.net/gallery/224610735/KIITFEST-80',
    caseStudy: {
      overview: 'KIITFEST 8.0 is one of the largest cultural and technical festivals. The project involved creating a cohesive visual identity that spanned across digital platforms and physical print materials, capturing the vibrant and dynamic energy of the event.',
      goal: 'To design a bold, engaging, and memorable brand identity that resonates with a diverse student audience while maintaining a professional standard for sponsors and partners.',
      process: 'The design process started with establishing a core visual theme, followed by the creation of promotional posters, event schedules, ID cards, banners, and social media creatives. We ensured consistent typography and color palettes across all mediums.',
      images: [
        'https://picsum.photos/seed/kiitfest1/1200/800',
        'https://picsum.photos/seed/kiitfest2/1200/800',
        'https://picsum.photos/seed/kiitfest3/1200/800'
      ],
      outcome: 'The branding successfully elevated the festival\'s presence, leading to record-breaking registrations and a highly cohesive visual experience for all attendees.'
    }
  },
  {
    id: '2',
    title: 'TEDX KIIT DU',
    category: 'Events / Branding / Print',
    description: 'Comprehensive branding and print design for TEDx KIIT DU, an independently organized TED event.',
    thumbnail: 'https://picsum.photos/seed/tedx/1200/800',
    year: '2026',
    client: 'TEDx KIIT University',
    caseStudy: {
      overview: 'TEDx KIIT DU brought together thought leaders, innovators, and creators under one roof. The project involved creating a cohesive visual identity that aligned with global TEDx standards while bringing in a localized, impactful touch through digital and print assets.',
      goal: 'To design a bold, engaging, and memorable brand identity that captures the spirit of Ideas Worth Spreading while elevating the visual standard of the speaker sessions and venue design.',
      process: 'The design process started with establishing a core visual theme around the primary TEDx red and black palette. This extended into promotional posters, speaker announcements, stage standees, ID cards, and social media collateral, ensuring maximum visibility and consistency.',
      images: [
        'https://picsum.photos/seed/tedx1/1200/800',
        'https://picsum.photos/seed/tedx2/1200/800',
        'https://picsum.photos/seed/tedx3/1200/800'
      ],
      outcome: 'The branding successfully elevated the event\'s impact, leading to a sold-out venue and a highly cohesive, globally-recognized visual experience for the attendees.'
    }
  }
];

export const SKILLS: Skill[] = [
  { name: 'Graphic Design' },
  { name: 'Motion Graphics' },
  { name: 'Event Creatives' },
  { name: 'Poster Design' },
  { name: 'Video Editing' },
  { name: 'Short Form Editing (Reels)' },
  { name: 'Visual Identity' }
];

export const TOOLS: Tool[] = [
  { name: 'Photoshop' },
  { name: 'Illustrator' },
  { name: 'After Effects' },
  { name: 'Premiere Pro' },
  { name: 'Blender' },
  { name: 'Figma' }
];
