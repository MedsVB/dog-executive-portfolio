/**
 * =============================================================================
 * DOG PROFILE CONFIG — Customize everything here
 * =============================================================================
 * Edit the values below to personalize the site for your dog.
 * All sections pull from this single source of truth.
 */

export const dogProfile = {
  // --- Basic Info ---
  name: 'Albie',
  title: 'Chief Morale Officer',
  subtitle: 'Senior Snack Strategy Consultant · Director of Workplace Joy',
  tagline:
    'Driving cross-functional happiness through strategic tail-wagging and stakeholder engagement.',
  breed: 'Cavador',
  age: '1',
  location: 'Bowral',

  // --- Photo ---
  // Replace with your dog's photo path (e.g. "/images/my-dog.jpg")
  // Place image files in the public/ folder
  photo: {
    src: '/Albie-headshot.png',
    alt: 'Albie — professional headshot, executive portrait',
    caption: 'Albert Barnett 2026',
  },

  // --- Contact ---
  email: 'thesnackseeker@dogmail.com',
  linkedIn: 'https://linkedin.com/in/your-dog',
  instagram: 'https://instagram.com/your-dog',

  // --- Source Repository ---
  // Update YOUR_USERNAME after creating the repo on GitHub
  sourceRepo: 'https://github.com/YOUR_USERNAME/dog-executive-portfolio',

  // --- Executive Summary ---
  executiveSummary: `Albie is a results-oriented morale executive with a proven track record in team engagement, emotional support, and high-impact cuteness deployment. Known for building inclusive, high-energy environments, he specializes in snack acquisition, nap optimization, and rapid response enthusiasm.

With deep expertise in stakeholder relations and floor-level operational awareness, Albie consistently delivers measurable improvements in household morale, guest satisfaction, and treat-adjacent opportunity capture. A trusted advisor to kitchen, couch, and backyard divisions alike.`,

  // --- Core Competencies ---
  competencies: [
    'Stakeholder Engagement',
    'Morale Optimization',
    'Snack Negotiation',
    'Doorbell Alert Systems',
    'Tail-Wag-Based Communication',
    'Nap Strategy',
    'Food wastage reduction',
    'Cross-Functional Cuteness',
    'Package Arrival Monitoring',
    'Emotional Support Operations',
    'Tail search and retrieval (ongoing)',
    'Barking at nothing in particular',
    'Toy Lifecycle Management',
  ],

  // --- Professional Experience ---
  experience: [
    {
      title: 'Chief Morale Officer',
      company: 'Home Office',
      period: 'Present',
      highlights: [
        'Increased household morale by 87% through daily enthusiasm initiatives.',
        'Led rapid-response greeting operations for all visitors, delivery drivers, and suspicious leaves.',
        'Optimized afternoon productivity through mandatory nap-alignment sessions.',
        'Maintained strong cross-department relationships with kitchen, couch, and backyard teams.',
      ],
    },
    {
      title: 'Junior Barking Analyst',
      company: 'Front Window Division',
      period: '2023 – Present',
      highlights: [
        'Developed early-warning systems for mail carriers, squirrels, and unidentified foot traffic.',
        'Reduced undetected perimeter events to near-zero through sustained vocal diligence.',
        'Collaborated with blinds team to optimize sightline coverage across primary windows.',
      ],
    },
    {
      title: 'Snack Acquisition Intern',
      company: 'Kitchen Department',
      period: '2022 – 2023',
      highlights: [
        'Pioneered persistent eye-contact methodology for treat pipeline acceleration.',
        'Achieved 100% attendance at all meal-prep and dish-rinsing sessions.',
        'Identified and escalated 340+ dropped food opportunities with zero false negatives.',
      ],
    },
    {
      title: 'Director of Guest Relations',
      company: 'Living Room Operations',
      period: '2021 – 2022',
      highlights: [
        'Designed high-energy visitor onboarding with full-body welcome protocols.',
        'Maintained 5-star guest satisfaction through strategic lap placement and warmth deployment.',
        'Streamlined post-arrival de-escalation via targeted toy distribution.',
      ],
    },
  ],

  // --- Selected Projects ---
  projects: [
    {
      name: 'Operation Squeaky Toy',
      description:
        'Led a full-scale investigation into the structural integrity of plush assets. Conducted rigorous stress testing, identified critical squeaker failure points, and implemented iterative destruction cycles to validate durability benchmarks.',
      tags: ['Asset Management', 'QA', 'R&D'],
    },
    {
      name: 'The Backyard Minefield Initiative',
      description:
        'Conducted recurring field research into grass, smells, and bird-related opportunities. Delivered comprehensive coverage of using sustainable resources, repurposing wastage.',
      tags: ['In Field Operations', 'Strategy', 'Extra smell'],
    },
    {
      name: 'Treat Pipeline Optimization',
      description:
        'Improved treat visibility through persistent eye contact and strategic sitting. Reduced time-to-treat by 42% via optimized positioning near the treat jar and enhanced whimper-based follow-up.',
      tags: ['Process Improvement', 'Negotiation'],
    },
    {
      name: 'Guest Welcome Protocol',
      description:
        'Designed and implemented a high-energy visitor onboarding experience. Standardized greeting velocity, tail-wag intensity, and post-entry cuddling workflows across all guest segments.',
      tags: ['CX Design', 'Onboarding', 'Hospitality'],
    },
  ],

  // --- Key Achievements (metrics) ---
  achievements: [
    { value: '10,000+', label: 'Successful tail wags delivered' },
    { value: '100%', label: 'Attendance at meal-related meetings' },
    { value: '0', label: 'Missed opportunities to investigate dropped food' },
    {
      value: '5★',
      label: 'Rating in cuteness, loyalty, and unsolicited emotional support',
    },
    {
      value: '12/12',
      label: 'Employee of the Month — every month, immediate family',
    },
  ],

  // --- Testimonials ---
  testimonials: [
    {
      quote:
        'A transformational presence in our home-office culture. Morale has never been higher.',
      author: 'Primary Household Stakeholder',
      role: 'VP of Remote Work & Treat Distribution',
    },
    {
      quote:
        'His ability to identify cheese from three rooms away is unmatched. A true strategic asset.',
      author: 'Kitchen Operations Lead',
      role: 'Director of Refrigerator Access',
    },
    {
      quote:
        'Consistently exceeds expectations in enthusiasm, companionship, and floor-cleaning support.',
      author: 'Living Room Committee Chair',
      role: 'Head of Couch & Blanket Relations',
    },
  ],

  // --- Contact ---
  contactNote:
    'Available for collaborations in morale, cuddles, guest relations, and snack strategy.',
  contactDisclaimer: 'Serious inquiries only. Treat-based compensation preferred.',
} as const;

export type DogProfile = typeof dogProfile;
