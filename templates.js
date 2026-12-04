// templates.js — 6 Curriculum Vitae Templates, Editorial Personas, Avatars & Renderers

function makePortraitSvg({ bg1, bg2, skin, hair, hairStyle, shirt, blazer, glasses, smileColor = '#8c4a42', accent = '#ffffff' }) {
  const hairBack = {
    longWavy: `<path d="M52,140 C48,92 66,46 120,44 C174,46 192,92 188,140 C192,168 184,194 172,202 L68,202 C56,194 48,168 52,140 Z" fill="${hair}"/>`,
    curlyTop: `<path d="M68,94 C64,66 86,44 120,44 C154,44 176,66 172,94 C166,82 150,76 120,76 C90,76 74,82 68,94 Z" fill="${hair}"/>
               <circle cx="84" cy="64" r="16" fill="${hair}"/><circle cx="106" cy="54" r="18" fill="${hair}"/><circle cx="134" cy="54" r="18" fill="${hair}"/><circle cx="156" cy="64" r="16" fill="${hair}"/>`,
    shortClassic: `<path d="M70,104 C68,64 88,46 120,46 C152,46 172,64 170,104 C164,84 146,74 120,74 C94,74 76,84 70,104 Z" fill="${hair}"/>`,
    blondeWavy: `<path d="M48,136 C46,84 72,42 120,42 C168,42 194,84 192,136 C194,168 184,194 170,206 L70,206 C56,194 46,168 48,136 Z" fill="${hair}"/>`,
    sleekLong: `<path d="M58,132 C56,82 76,46 120,46 C164,46 184,82 182,132 L182,204 L58,204 Z" fill="${hair}"/>`,
    layeredDark: `<path d="M56,136 C54,84 74,46 120,46 C166,46 186,84 184,136 C184,166 176,194 166,204 L74,204 C64,194 56,166 56,136 Z" fill="${hair}"/>`
  }[hairStyle] || '';

  const hairFront = {
    longWavy: `<path d="M74,98 C82,72 106,64 126,64 C148,64 164,78 168,100 C156,82 138,76 122,78 C102,80 86,88 74,98 Z" fill="${hair}"/>`,
    curlyTop: `<path d="M76,92 C86,74 104,70 120,70 C136,70 154,74 164,92 C152,82 138,78 120,78 C102,78 88,82 76,92 Z" fill="${hair}"/>`,
    shortClassic: `<path d="M74,96 C82,74 100,66 120,66 C140,66 158,74 166,96 C152,82 136,78 120,78 C104,78 88,82 74,96 Z" fill="${hair}"/>`,
    blondeWavy: `<path d="M72,102 C80,68 104,60 122,60 C144,60 162,72 168,100 C154,82 136,76 116,78 C98,80 84,90 72,102 Z" fill="${hair}"/>`,
    sleekLong: `<path d="M72,96 C84,70 106,64 124,64 C146,64 162,74 168,96 C152,80 134,74 118,76 C98,78 82,86 72,96 Z" fill="${hair}"/>`,
    layeredDark: `<path d="M72,100 C82,70 106,64 124,64 C146,64 162,76 168,100 C152,80 132,76 114,78 C96,80 82,88 72,100 Z" fill="${hair}"/>`
  }[hairStyle] || '';

  const glassesMarkup = glasses ? `
    <g stroke="#2a2f3a" stroke-width="2.5" fill="none">
      <rect x="82" y="106" width="28" height="19" rx="5"/>
      <rect x="130" y="106" width="28" height="19" rx="5"/>
      <line x1="110" y1="114" x2="130" y2="114"/>
    </g>
  ` : '';

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bg1}"/>
        <stop offset="100%" stop-color="${bg2}"/>
      </linearGradient>
    </defs>
    <rect width="240" height="240" fill="url(#bg)"/>
    <circle cx="120" cy="120" r="106" fill="${accent}" opacity="0.14"/>
    ${hairBack}
    <!-- Neck & Shoulders -->
    <path d="M44,240 C48,194 78,176 120,176 C162,176 192,194 196,240 Z" fill="${blazer}"/>
    <path d="M90,176 L120,214 L150,176 C138,174 102,174 90,176 Z" fill="${shirt}"/>
    <rect x="103" y="148" width="34" height="36" rx="14" fill="${skin}"/>
    <path d="M103,156 Q120,168 137,156 L137,164 Q120,174 103,164 Z" fill="rgba(0,0,0,0.08)"/>
    <!-- Ears -->
    <ellipse cx="75" cy="118" rx="7" ry="11" fill="${skin}"/>
    <ellipse cx="165" cy="118" rx="7" ry="11" fill="${skin}"/>
    <!-- Head -->
    <path d="M76,104 C76,72 96,58 120,58 C144,58 164,72 164,104 C164,138 145,160 120,160 C95,160 76,138 76,104 Z" fill="${skin}"/>
    ${hairFront}
    <!-- Brows -->
    <path d="M88,102 Q99,97 109,101" stroke="${hair}" stroke-width="3.2" stroke-linecap="round" fill="none"/>
    <path d="M131,101 Q141,97 152,102" stroke="${hair}" stroke-width="3.2" stroke-linecap="round" fill="none"/>
    <!-- Eyes -->
    <circle cx="99" cy="114" r="4.2" fill="#232023"/>
    <circle cx="141" cy="114" r="4.2" fill="#232023"/>
    <circle cx="100.5" cy="112.5" r="1.4" fill="#ffffff"/>
    <circle cx="142.5" cy="112.5" r="1.4" fill="#ffffff"/>
    <!-- Nose -->
    <path d="M120,112 L117,127 Q120,130 124,127" stroke="rgba(0,0,0,0.22)" stroke-width="2.2" stroke-linecap="round" fill="none"/>
    <!-- Smile -->
    <path d="M104,136 Q120,149 136,136" stroke="${smileColor}" stroke-width="2.8" stroke-linecap="round" fill="none"/>
    <path d="M107,137 Q120,146 133,137 Q120,141 107,137 Z" fill="#ffffff" opacity="0.9"/>
    ${glassesMarkup}
  </svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export const AVATAR_PRESETS = [
  {
    id: 'avatar-elena',
    label: 'Elena (Executive)',
    src: makePortraitSvg({
      bg1: '#e6eaef', bg2: '#cfd8e3',
      skin: '#f4cbb4', hair: '#4a2e20', hairStyle: 'longWavy',
      shirt: '#ffffff', blazer: '#ffffff', accent: '#c99e5a'
    })
  },
  {
    id: 'avatar-connor',
    label: 'Connor (Tech)',
    src: makePortraitSvg({
      bg1: '#112c22', bg2: '#091511',
      skin: '#c98e6b', hair: '#231b17', hairStyle: 'curlyTop',
      shirt: '#efe8da', blazer: '#e7decb', accent: '#34d399'
    })
  },
  {
    id: 'avatar-richard',
    label: 'Richard (Developer)',
    src: makePortraitSvg({
      bg1: '#d8dde3', bg2: '#bac3cc',
      skin: '#cf9570', hair: '#1e1c1a', hairStyle: 'shortClassic',
      shirt: '#475569', blazer: '#243b55', accent: '#5bc0eb'
    })
  },
  {
    id: 'avatar-greta',
    label: 'Greta (Minimal)',
    src: makePortraitSvg({
      bg1: '#e2e5e9', bg2: '#ccd1d8',
      skin: '#f6d2be', hair: '#b89768', hairStyle: 'blondeWavy',
      shirt: '#f7f3ed', blazer: '#efe8de', accent: '#d8b4a6'
    })
  },
  {
    id: 'avatar-sarah',
    label: 'Sarah (Creative)',
    src: makePortraitSvg({
      bg1: '#e4e7ec', bg2: '#d0d5dd',
      skin: '#f1c6ab', hair: '#2e2421', hairStyle: 'sleekLong',
      shirt: '#eef2f6', blazer: '#6d7382', accent: '#6366f1'
    })
  },
  {
    id: 'avatar-henrietta',
    label: 'Henrietta (Studio)',
    src: makePortraitSvg({
      bg1: '#e3e7ea', bg2: '#cfd5dc',
      skin: '#dba582', hair: '#1c1b1d', hairStyle: 'layeredDark',
      shirt: '#e5e7eb', blazer: '#9ca3af', accent: '#7b4b7a'
    })
  }
];

export const FONT_PAIRINGS = [
  { id: 'modern-sans', label: 'Plus Jakarta Sans (Clean Modern)', heading: "'Plus Jakarta Sans', system-ui, sans-serif", body: "'Plus Jakarta Sans', system-ui, sans-serif" },
  { id: 'editorial-serif', label: 'Cormorant + Jakarta (Executive)', heading: "'Cormorant Garamond', Georgia, serif", body: "'Plus Jakarta Sans', system-ui, sans-serif" },
  { id: 'geometric-display', label: 'Montserrat (Bold Geometric)', heading: "'Montserrat', system-ui, sans-serif", body: "'Plus Jakarta Sans', system-ui, sans-serif" },
  { id: 'tech-grotesk', label: 'Space Grotesk + Inter (Tech)', heading: "'Space Grotesk', system-ui, sans-serif", body: "'Plus Jakarta Sans', system-ui, sans-serif" },
  { id: 'classic-lora', label: 'Lora + Jakarta (Editorial)', heading: "'Lora', Georgia, serif", body: "'Plus Jakarta Sans', system-ui, sans-serif" }
];

export const PALETTE_PRESETS = [
  { name: 'Navy & Gold', primary: '#122338', accent: '#c99e5a', bg: '#f9f8f6', text: '#1f2937' },
  { name: 'Obsidian Tech', primary: '#08090c', accent: '#2563eb', bg: '#ffffff', text: '#111827' },
  { name: 'Oceanic Teal', primary: '#00557a', accent: '#5bc0eb', bg: '#ffffff', text: '#1e293b' },
  { name: 'Blush Sand', primary: '#eee4e1', accent: '#9d6b5e', bg: '#ffffff', text: '#1e1c1c' },
  { name: 'Studio Slate', primary: '#eff1f3', accent: '#1e1f22', bg: '#ffffff', text: '#1e1f22' },
  { name: 'Arch Lavender', primary: '#c5c6d8', accent: '#7b4b7a', bg: '#ffffff', text: '#262626' },
  { name: 'Forest Emerald', primary: '#13382c', accent: '#d4a359', bg: '#fcfbf8', text: '#1a2e25' },
  { name: 'Burgundy Noir', primary: '#4a1525', accent: '#c88a9b', bg: '#ffffff', text: '#24151a' }
];

export const TEMPLATES = [
  {
    id: 'executive-navy',
    name: 'Executive Navy & Gold',
    tagline: 'Dark sidebar, gold bars & serif header',
    layoutType: 'sidebar-left',
    defaultColors: {
      primary: '#122338',
      accent: '#c99e5a',
      bg: '#f9f8f6',
      text: '#1f2937'
    },
    defaultFont: 'editorial-serif',
    defaultPhotoShape: 'circle'
  },
  {
    id: 'modern-tech',
    name: 'Modern Tech Banner',
    tagline: 'Obsidian top banner & 5-dot skill meter',
    layoutType: 'banner-two-col',
    defaultColors: {
      primary: '#08090c',
      accent: '#08090c',
      bg: '#ffffff',
      text: '#1f2937'
    },
    defaultFont: 'geometric-display',
    defaultPhotoShape: 'circle'
  },
  {
    id: 'classic-teal',
    name: 'Classic Teal Sidebar',
    tagline: 'Deep teal column, cyan bars & dot ratings',
    layoutType: 'sidebar-teal',
    defaultColors: {
      primary: '#00557a',
      accent: '#5bc0eb',
      bg: '#ffffff',
      text: '#1e293b'
    },
    defaultFont: 'modern-sans',
    defaultPhotoShape: 'circle'
  },
  {
    id: 'minimal-blush',
    name: 'Minimal Blush Editorial',
    tagline: 'Soft sand column, rectangular photo & editorial type',
    layoutType: 'sidebar-blush',
    defaultColors: {
      primary: '#eee4e1',
      accent: '#7a5c53',
      bg: '#ffffff',
      text: '#1e1c1c'
    },
    defaultFont: 'geometric-display',
    defaultPhotoShape: 'square'
  },
  {
    id: 'centered-timeline',
    name: 'Centered Timeline Studio',
    tagline: 'Centered photo header & vertical timeline',
    layoutType: 'centered-timeline',
    defaultColors: {
      primary: '#eff1f3',
      accent: '#1e1f22',
      bg: '#ffffff',
      text: '#1e1f22'
    },
    defaultFont: 'geometric-display',
    defaultPhotoShape: 'circle'
  },
  {
    id: 'arch-lavender',
    name: 'Arch Lavender Creative',
    tagline: 'Pill-arch sidebar & plum display typography',
    layoutType: 'arch-lavender',
    defaultColors: {
      primary: '#c5c6d8',
      accent: '#7b4b7a',
      bg: '#ffffff',
      text: '#2d2d2d'
    },
    defaultFont: 'modern-sans',
    defaultPhotoShape: 'circle'
  }
];

export const PERSONA_PRESETS = {
  'executive-navy': {
    photoSrc: AVATAR_PRESETS[0].src,
    name: 'ELENA VANCE',
    title: 'SENIOR PRODUCT STRATEGIST',
    summary: 'Results-driven product leader with 7+ years of experience scaling B2B SaaS platforms, aligning cross-functional engineering teams, and delivering measurable revenue growth across global enterprise accounts.',
    phone: '+1 234 567 890',
    email: 'elena.vance@example.com',
    location: 'San Francisco, USA',
    linkedin: 'linkedin.com/in/elenavance',
    website: 'elenavance.studio',
    experience: [
      {
        id: 'exp-1',
        role: 'Lead Product Manager',
        company: 'Apex Cloud Systems',
        location: 'San Francisco, CA',
        date: '2022 – Present',
        bullets: [
          'Led a cross-functional team of 18 engineers and designers across core workflow automation.',
          'Increased enterprise annual recurring revenue by 34% through self-serve onboarding.',
          'Applied data-driven experimentation to lift 90-day retention from 71% to 88%.'
        ]
      },
      {
        id: 'exp-2',
        role: 'Senior Product Manager',
        company: 'Meridian Analytics',
        location: 'New York, NY',
        date: '2019 – 2022',
        bullets: [
          'Owned the flagship analytics dashboard used daily by 45,000+ corporate analysts.',
          'Designed scalable permission architecture and enterprise SSO workflows.',
          'Collaborated with sales engineering to close $4.2M in new enterprise contracts.'
        ]
      },
      {
        id: 'exp-3',
        role: 'Product Analyst',
        company: 'Northstar Digital',
        location: 'Boston, MA',
        date: '2017 – 2019',
        bullets: [
          'Conducted cohort retention analysis uncovering high-impact activation milestones.',
          'Built and maintained executive KPI scorecards and quarterly roadmap reviews.'
        ]
      }
    ],
    education: [
      {
        id: 'edu-1',
        degree: 'M.B.A., Technology Management',
        school: 'University of California, Berkeley',
        date: '2015 – 2017',
        details: 'Dean’s Honors List, Product Innovation Fellowship Lead.'
      },
      {
        id: 'edu-2',
        degree: 'B.S., Industrial Engineering',
        school: 'Boston University',
        date: '2011 – 2015',
        details: 'Magna Cum Laude, Operations Research Society.'
      }
    ],
    projects: [
      {
        id: 'proj-1',
        title: 'Global Billing Migration',
        date: '2023',
        bullets: [
          'Architected multi-currency subscription billing engine with 99.98% reconciliation accuracy.'
        ]
      },
      {
        id: 'proj-2',
        title: 'AI Copilot Adoption Initiative',
        date: '2024',
        bullets: [
          'Drove 62% weekly active usage within 60 days of launch across 1,400 enterprise workspaces.'
        ]
      }
    ],
    skills: [
      { id: 'sk-1', name: 'Product Strategy', level: 95 },
      { id: 'sk-2', name: 'Roadmap & OKRs', level: 90 },
      { id: 'sk-3', name: 'Data Analytics & SQL', level: 85 },
      { id: 'sk-4', name: 'UX Research', level: 82 },
      { id: 'sk-5', name: 'Go-To-Market', level: 88 }
    ],
    languages: [
      { id: 'lang-1', name: 'English', proficiency: 'Fluent', dots: 5 },
      { id: 'lang-2', name: 'French', proficiency: 'Conversational', dots: 3 },
      { id: 'lang-3', name: 'Spanish', proficiency: 'Basic', dots: 2 }
    ],
    certifications: [
      { id: 'cert-1', name: 'Pragmatic Institute Certified, 2022' },
      { id: 'cert-2', name: 'Reforge Product Strategy, 2021' },
      { id: 'cert-3', name: 'AWS Cloud Practitioner, 2020' }
    ],
    awards: [
      { id: 'aw-1', text: 'Product Leader of the Year — Apex Cloud, 2023' },
      { id: 'aw-2', text: 'Available upon request — Executive References' }
    ],
    interests: ['Architecture', 'Endurance Running', 'Editorial Typography']
  },

  'modern-tech': {
    photoSrc: AVATAR_PRESETS[1].src,
    name: 'CONNOR HOWARD',
    title: 'IT PROFESSIONAL',
    summary: 'Highly skilled and experienced IT professional with 4 years of expertise in managing and optimizing technology infrastructure.',
    phone: '218-237-5684',
    email: 'connorhoward@teleworm.us',
    location: 'Damunt 13036 Oberruntigend',
    linkedin: 'linkedin.com/in/connorhoward',
    website: 'www.connorhoward.com',
    experience: [
      {
        id: 'exp-1',
        role: 'IT SPECIALIST',
        company: 'ABC Corporation',
        location: 'Oberruntigend',
        date: '2025 - Present',
        bullets: [
          "Manage and maintain the organization's network infrastructure, ensuring high availability and optimal performance.",
          'Provide end-user support, troubleshooting hardware and software issues, and resolving technical problems promptly.'
        ]
      },
      {
        id: 'exp-2',
        role: 'SYSTEM ADMIN',
        company: 'XYZ Technology',
        location: 'Anytown',
        date: '2024 - 2025',
        bullets: [
          'Administered and supported enterprise-level systems, including servers, storage, and virtualization platforms.',
          'Oversaw system backups, disaster recovery planning, and implemented security policies and procedures.'
        ]
      }
    ],
    education: [
      {
        id: 'edu-1',
        degree: 'Bachelor of Science in Information Technology',
        school: 'Anytown University, Anytown, USA',
        date: '2024 - 2026',
        details: 'Network Systems & Cloud Security Concentration'
      }
    ],
    projects: [],
    skills: [
      { id: 'sk-1', name: 'Network', level: 100 },
      { id: 'sk-2', name: 'System', level: 70 },
      { id: 'sk-3', name: 'IT Security', level: 70 }
    ],
    languages: [
      { id: 'lang-1', name: 'English', proficiency: 'Native', dots: 5 },
      { id: 'lang-2', name: 'German', proficiency: 'Conversational', dots: 3 }
    ],
    certifications: [
      { id: 'cert-1', name: 'CompTIA A+, Network+, Security+' },
      { id: 'cert-2', name: 'Cisco Certified Network Associate (CCNA)' },
      { id: 'cert-3', name: 'Microsoft Certified Solutions Associate (MCSA)' }
    ],
    awards: [],
    interests: ['Homelab Virtualization', 'Network Automation']
  },

  'classic-teal': {
    photoSrc: AVATAR_PRESETS[2].src,
    name: 'RICHARD SCOTT',
    title: 'WEB DEVELOPER',
    summary: 'Self-independent, reliable and friendly individual who works hard to achieve goals. Adapts quickly, stays organized, and enjoys learning the latest web and software engineering technologies.',
    phone: '202-555-0120',
    email: 'info@resumekraft.com',
    location: 'Chicago, Illinois, US',
    linkedin: 'linkedin.com/resumekraft',
    website: 'richardscott.dev',
    experience: [
      {
        id: 'exp-1',
        role: 'Web Developer',
        company: 'Graficon',
        location: 'Chicago, IL',
        date: 'Apr 2018 - Present',
        bullets: [
          'Developing full-stack PHP and JavaScript web applications for enterprise retail clients.'
        ]
      },
      {
        id: 'exp-2',
        role: 'Software Eng',
        company: 'Foxmedia',
        location: 'Chicago, IL',
        date: 'Nov 2017 - Nov 2017',
        bullets: [
          'Intensive post-graduation engineering sprint delivering 2 production React & Redux applications.'
        ]
      }
    ],
    education: [
      {
        id: 'edu-1',
        degree: 'British Bachelor Degree',
        school: 'San Jose State University',
        date: 'Sep 2014 - May 2017',
        details: 'Computing program study focusing on Web/Software development and Network.'
      }
    ],
    projects: [
      {
        id: 'proj-1',
        title: 'Costs Calculator for a socks company',
        date: 'Jan 2017 - Apr 2017',
        bullets: [
          'Developed in PHP & MySQL (Yii 2 framework Adv-template).',
          'Calculate product pricing and automatically issue price lists and invoices.',
          'Enabled sales representatives to configure shipping cost and commission rules.'
        ]
      },
      {
        id: 'proj-2',
        title: 'Website similar to YouTube',
        date: 'Nov 2016 - Dec 2016',
        bullets: [
          'Developed in PHP & MySQL (Yii 2 framework basic template).',
          'Registered users can upload videos, like, dislike, comment, with admin moderation.'
        ]
      },
      {
        id: 'proj-3',
        title: 'Medicine E-commerce',
        date: 'Apr 2015 - Apr 2015',
        bullets: [
          'Developed in OOP, ADO.NET in C# with inventory, customer management, and audit logs.'
        ]
      }
    ],
    skills: [
      { id: 'sk-1', name: 'PHP OOPs', level: 95 },
      { id: 'sk-2', name: 'Yii 2 MVC', level: 82 },
      { id: 'sk-3', name: 'JavaScript', level: 88 },
      { id: 'sk-4', name: 'Node.js', level: 86 },
      { id: 'sk-5', name: 'C#, C++', level: 80 },
      { id: 'sk-6', name: 'MySQL, SQL Server', level: 92 },
      { id: 'sk-7', name: 'JSON, REST API', level: 85 },
      { id: 'sk-8', name: 'Git', level: 90 }
    ],
    languages: [
      { id: 'lang-1', name: 'English', proficiency: 'Native', dots: 5 },
      { id: 'lang-2', name: 'French', proficiency: 'Upper Intermediate', dots: 4 },
      { id: 'lang-3', name: 'Arabic', proficiency: 'Conversational', dots: 3 },
      { id: 'lang-4', name: 'German', proficiency: 'Conversational', dots: 3 }
    ],
    certifications: [],
    awards: [],
    interests: ['Open Source', 'API Design']
  },

  'minimal-blush': {
    photoSrc: AVATAR_PRESETS[3].src,
    name: 'GRETA MAE EVANS',
    title: 'Student',
    summary: 'Business Administration student. I consider myself a responsible and orderly person. I am looking forward to my first work experience.',
    phone: '123-456-7890',
    email: 'hello@reallygreatsite.com',
    location: '123 Anywhere St., Any city',
    linkedin: '',
    website: '',
    experience: [
      {
        id: 'exp-1',
        role: 'Volunteer Coordinator',
        company: 'INGOUDE COMPANY',
        location: 'Any city',
        date: '2024 - present',
        bullets: [
          'Participation in community supply collections and distribution across local under-resourced schools.'
        ]
      }
    ],
    education: [
      {
        id: 'edu-1',
        degree: 'Business Administration career, in progress.',
        school: 'BORCELLE UNIVERSITY',
        date: '2020-2024',
        details: ''
      },
      {
        id: 'edu-2',
        degree: 'High school Diploma.',
        school: 'BORCELLE SCHOOL',
        date: '2015-2019',
        details: ''
      }
    ],
    projects: [],
    skills: [
      { id: 'sk-1', name: 'Text processor.', level: 90 },
      { id: 'sk-2', name: 'Spreadsheet.', level: 85 },
      { id: 'sk-3', name: 'Slide presentation.', level: 92 }
    ],
    languages: [
      { id: 'lang-1', name: 'Native English.', proficiency: 'Native', dots: 5 },
      { id: 'lang-2', name: 'Advanced Spanish.', proficiency: 'Advanced', dots: 4 }
    ],
    certifications: [],
    awards: [],
    interests: ['Community Outreach', 'Financial Literacy']
  },

  'centered-timeline': {
    photoSrc: AVATAR_PRESETS[4].src,
    name: 'SARAH WILSON',
    title: 'Art Director',
    summary: 'Creative Art Director with over 7 years shaping cohesive brand identities, digital campaign systems, and multi-disciplinary design teams for lifestyle and technology brands.',
    phone: '+123-456-7890',
    email: 'hello@reallygreatsite.com',
    location: '123 Anywhere St., Any City',
    linkedin: '',
    website: 'www.reallygreatsite.com',
    experience: [
      {
        id: 'exp-1',
        role: 'SENIOR GRAPHIC DESIGNER',
        company: 'STUDIO SHODWE',
        location: 'Any City',
        date: '2020 - 2025',
        bullets: [
          'Directed visual identity overhauls and packaging systems across 14 flagship product launches.'
        ]
      },
      {
        id: 'exp-2',
        role: 'SENIOR GRAPHIC DESIGNER',
        company: 'INGOUDE COMPANY',
        location: 'Any City',
        date: '2018 - 2020',
        bullets: [
          'Managed art direction for seasonal print campaigns and interactive web lookbooks.'
        ]
      },
      {
        id: 'exp-3',
        role: 'SENIOR GRAPHIC DESIGNER',
        company: 'KEITHSTON AND PARTNERS',
        location: 'Any City',
        date: '2018 - 2020',
        bullets: [
          'Partnered with copywriters and motion artists to produce high-converting brand guidelines.'
        ]
      }
    ],
    education: [
      {
        id: 'edu-1',
        degree: 'BACHELOR OF DESIGN',
        school: 'WARDIERE UNIVERSITY',
        date: '2014 - 2017',
        details: 'Graduated in Web Designing.'
      },
      {
        id: 'edu-2',
        degree: 'BACHELOR OF DESIGN',
        school: 'WARDIERE UNIVERSITY',
        date: '2012 - 2015',
        details: 'Graduated in Visual Communications.'
      }
    ],
    projects: [],
    skills: [
      { id: 'sk-1', name: 'Management Skills', level: 92 },
      { id: 'sk-2', name: 'Creativity', level: 96 },
      { id: 'sk-3', name: 'Digital Marketing', level: 85 },
      { id: 'sk-4', name: 'Negotiation', level: 80 },
      { id: 'sk-5', name: 'Critical Thinking', level: 90 },
      { id: 'sk-6', name: 'Leadership', level: 94 }
    ],
    languages: [
      { id: 'lang-1', name: 'English', proficiency: 'Fluent', dots: 5 },
      { id: 'lang-2', name: 'German', proficiency: 'basic', dots: 2 },
      { id: 'lang-3', name: 'Spanish', proficiency: 'basic', dots: 2 }
    ],
    certifications: [],
    awards: [],
    interests: ['Editorial Art', 'Exhibition Design']
  },

  'arch-lavender': {
    photoSrc: AVATAR_PRESETS[5].src,
    name: 'HENRIETTA MITCHELL',
    title: 'MARKETING MANAGER',
    summary: 'I am a qualified and professional marketing & web specialist with five years of experience in campaign operations, database administration, and website design. Strong creative and analytical skills with an eye for detail.',
    phone: '123-456-7890',
    email: 'hello@reallygreatsite.com',
    location: '123 Anywhere St., Any City',
    linkedin: '',
    website: 'reallygreatsite.com',
    experience: [
      {
        id: 'exp-1',
        role: 'APPLICATIONS DEVELOPER',
        company: 'Really Great Company',
        location: 'Any City',
        date: '2016 - Present',
        bullets: [
          'Database administration and responsive website architecture.',
          'Built the logic for a streamlined ad-serving platform that scaled across regional markets.',
          'Educational institutions and online classroom management.'
        ]
      },
      {
        id: 'exp-2',
        role: 'WEB CONTENT MANAGER',
        company: 'Really Great Company',
        location: 'Any City',
        date: '2014 - 2016',
        bullets: [
          'Editorial calendar strategy, landing page optimization, and analytics.',
          'Built conversion funnels for digital product launches.',
          'Coordinated design and SEO teams across quarterly campaigns.'
        ]
      },
      {
        id: 'exp-3',
        role: 'ANALYSIS CONTENT',
        company: 'Really Great Company',
        location: 'Any City',
        date: '2010 - 2014',
        bullets: [
          'Audience research, A/B testing reports, and stakeholder presentations.',
          'Maintained brand taxonomy and content library standards.'
        ]
      }
    ],
    education: [
      {
        id: 'edu-1',
        degree: 'BACHELOR OF TECHNOLOGY',
        school: 'Really Great University',
        date: '2014 - 2016',
        details: ''
      },
      {
        id: 'edu-2',
        degree: 'SECONDARY SCHOOL',
        school: 'Really Great High School',
        date: '2010 - 2014',
        details: ''
      }
    ],
    projects: [],
    skills: [
      { id: 'sk-1', name: 'Web Design', level: 92 },
      { id: 'sk-2', name: 'Design Thinking', level: 90 },
      { id: 'sk-3', name: 'Wireframe Creation', level: 88 },
      { id: 'sk-4', name: 'Front End Coding', level: 84 },
      { id: 'sk-5', name: 'Problem-Solving', level: 90 },
      { id: 'sk-6', name: 'Computer Literacy', level: 95 },
      { id: 'sk-7', name: 'Project Management Tools', level: 88 },
      { id: 'sk-8', name: 'Strong Communication', level: 94 }
    ],
    languages: [
      { id: 'lang-1', name: 'English', proficiency: 'Fluent', dots: 5 },
      { id: 'lang-2', name: 'Spanish', proficiency: 'Conversational', dots: 3 },
      { id: 'lang-3', name: 'German', proficiency: 'Basic', dots: 2 }
    ],
    certifications: [],
    awards: [],
    interests: ['Brand Storytelling', 'Digital Typography']
  }
};

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function editableAttrs(field, inlineEdit) {
  if (!inlineEdit) return `data-field="${esc(field)}"`;
  return `data-field="${esc(field)}" contenteditable="true" spellcheck="false"`;
}

// Clean inline SVG icons so PDF export and print always render sharp vector icons
const ICONS = {
  phone: `<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.25 1.01l-2.2 2.2z"/></svg>`,
  email: `<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>`,
  location: `<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z"/></svg>`,
  home: `<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>`,
  web: `<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm6.93 6h-3.17a15.65 15.65 0 00-1.38-3.56A8.03 8.03 0 0118.93 8zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2s.06 1.34.14 2H4.26zm.81 2h3.17c.32 1.25.78 2.45 1.38 3.56A8.03 8.03 0 015.07 16zm3.17-8H5.07a8.03 8.03 0 014.55-3.56A15.65 15.65 0 008.24 8zM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96zM14.34 14H9.66c-.09-.66-.16-1.32-.16-2s.07-1.35.16-2h4.68c.09.65.16 1.32.16 2s-.07 1.34-.16 2zm.04 5.56c.6-1.11 1.06-2.31 1.38-3.56h3.17a8.03 8.03 0 01-4.55 3.56zM16.36 14c.08-.66.14-1.32.14-2s-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2h-3.38z"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>`
};

function renderPhoto(state, defaultShape, extraClass = '') {
  if (!state.photo.show) return '';
  const shape = state.photo.shape === 'default' ? defaultShape : state.photo.shape;
  const radius = shape === 'circle' ? '9999px' : shape === 'rounded' ? '14px' : '2px';
  const zoom = state.photo.zoom ?? 1;
  const panX = state.photo.panX ?? 50;
  const panY = state.photo.panY ?? 50;
  return `
    <div class="cv-photo-frame cv-photo-${shape} ${extraClass}" style="border-radius:${radius};overflow:hidden;">
      <img
        src="${esc(state.photo.src)}"
        alt="${esc(state.cv.name || 'Profile photo')}"
        class="cv-photo-img"
        style="object-position:${panX}% ${panY}%;transform:scale(${zoom});"
      />
    </div>
  `;
}

function splitNameLines(name) {
  const parts = String(name || '').trim().split(/\s+/).filter(Boolean);
  if (parts.length <= 1) return [name || 'YOUR NAME'];
  if (parts.length === 2) return [parts[0], parts[1]];
  return [parts.slice(0, -1).join(' '), parts[parts.length - 1]];
}

// 1. EXECUTIVE NAVY & GOLD (matches image.png)
function renderExecutiveNavy(state) {
  const { cv, inlineEdit } = state;
  const contactLines = [cv.phone, cv.email, cv.location, cv.linkedin, cv.website].filter(Boolean);

  return `
    <div class="tpl-exec-navy">
      <aside class="exec-sidebar">
        ${state.photo.show ? `<div class="exec-photo-wrap">${renderPhoto(state, 'circle', 'exec-photo')}</div>` : ''}

        <section class="exec-side-sec">
          <h3 class="exec-side-h">CONTACT</h3>
          <div class="exec-contact-list">
            ${cv.phone ? `<div class="exec-contact-item" ${editableAttrs('phone', inlineEdit)}>${esc(cv.phone)}</div>` : ''}
            ${cv.email ? `<div class="exec-contact-item" ${editableAttrs('email', inlineEdit)}>${esc(cv.email)}</div>` : ''}
            ${cv.location ? `<div class="exec-contact-item" ${editableAttrs('location', inlineEdit)}>${esc(cv.location)}</div>` : ''}
            ${cv.linkedin ? `<div class="exec-contact-item" ${editableAttrs('linkedin', inlineEdit)}>${esc(cv.linkedin)}</div>` : ''}
            ${cv.website ? `<div class="exec-contact-item" ${editableAttrs('website', inlineEdit)}>${esc(cv.website)}</div>` : ''}
            ${contactLines.length === 0 ? `<div class="exec-contact-item">Add contact info</div>` : ''}
          </div>
        </section>

        ${cv.skills.length ? `
          <section class="exec-side-sec">
            <h3 class="exec-side-h">SKILLS</h3>
            <div class="exec-skills-list">
              ${cv.skills.map((sk, i) => `
                <div class="exec-skill-row">
                  <div class="exec-skill-name" ${editableAttrs(`skills.${i}.name`, inlineEdit)}>${esc(sk.name)}</div>
                  <div class="exec-skill-bar-wrap">
                    <div class="exec-skill-track"><div class="exec-skill-fill" style="width:${Math.max(5, Math.min(100, sk.level))}%"></div></div>
                    <span class="exec-skill-pct">${Math.round(sk.level)}%</span>
                  </div>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        ${cv.languages.length ? `
          <section class="exec-side-sec">
            <h3 class="exec-side-h">LANGUAGES</h3>
            <div class="exec-lang-list">
              ${cv.languages.map((lg, i) => `
                <div class="exec-lang-item">
                  <span ${editableAttrs(`languages.${i}.name`, inlineEdit)}>${esc(lg.name)}</span>
                  ${lg.proficiency ? ` &mdash; <span ${editableAttrs(`languages.${i}.proficiency`, inlineEdit)}>${esc(lg.proficiency)}</span>` : ''}
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        ${cv.certifications.length ? `
          <section class="exec-side-sec">
            <h3 class="exec-side-h">CERTIFICATIONS</h3>
            <div class="exec-cert-list">
              ${cv.certifications.map((c, i) => `
                <div class="exec-cert-item" ${editableAttrs(`certifications.${i}.name`, inlineEdit)}>${esc(c.name)}</div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        ${cv.interests.length ? `
          <section class="exec-side-sec">
            <h3 class="exec-side-h">INTERESTS</h3>
            <div class="exec-interest-list">
              ${cv.interests.map((item, i) => `<span class="exec-interest-item" ${editableAttrs(`interests.${i}`, inlineEdit)}>${esc(item)}</span>`).join(' • ')}
            </div>
          </section>
        ` : ''}
      </aside>

      <main class="exec-main">
        <header class="exec-header">
          <h1 class="exec-name" ${editableAttrs('name', inlineEdit)}>${esc(cv.name)}</h1>
          <div class="exec-title" ${editableAttrs('title', inlineEdit)}>${esc(cv.title)}</div>
        </header>

        ${cv.summary ? `
          <section class="exec-sec">
            <h2 class="exec-main-h">PROFILE</h2>
            <p class="exec-summary" ${editableAttrs('summary', inlineEdit)}>${esc(cv.summary)}</p>
          </section>
        ` : ''}

        ${cv.experience.length ? `
          <section class="exec-sec">
            <h2 class="exec-main-h">WORK EXPERIENCE</h2>
            <div class="exec-entries">
              ${cv.experience.map((exp, i) => `
                <article class="exec-entry">
                  <div class="exec-entry-top">
                    <div class="exec-entry-role">
                      <span ${editableAttrs(`experience.${i}.role`, inlineEdit)}>${esc(exp.role)}</span>${exp.company ? `, <span ${editableAttrs(`experience.${i}.company`, inlineEdit)}>${esc(exp.company)}</span>` : ''}
                    </div>
                    <div class="exec-entry-date" ${editableAttrs(`experience.${i}.date`, inlineEdit)}>${esc(exp.date)}</div>
                  </div>
                  ${exp.location ? `<div class="exec-entry-loc" ${editableAttrs(`experience.${i}.location`, inlineEdit)}>${esc(exp.location)}</div>` : ''}
                  ${exp.bullets?.length ? `
                    <ul class="exec-bullets">
                      ${exp.bullets.map((b, bi) => `<li ${editableAttrs(`experience.${i}.bullets.${bi}`, inlineEdit)}>${esc(b)}</li>`).join('')}
                    </ul>
                  ` : ''}
                </article>
              `).join('')}
            </div>
          </section>
        ` : ''}

        ${cv.education.length ? `
          <section class="exec-sec">
            <h2 class="exec-main-h">EDUCATION</h2>
            <div class="exec-entries">
              ${cv.education.map((edu, i) => `
                <article class="exec-entry">
                  <div class="exec-entry-top">
                    <div class="exec-entry-role">
                      <span ${editableAttrs(`education.${i}.degree`, inlineEdit)}>${esc(edu.degree)}</span>${edu.school ? ` &mdash; <span ${editableAttrs(`education.${i}.school`, inlineEdit)}>${esc(edu.school)}</span>` : ''}
                    </div>
                    <div class="exec-entry-date" ${editableAttrs(`education.${i}.date`, inlineEdit)}>${esc(edu.date)}</div>
                  </div>
                  ${edu.details ? `
                    <ul class="exec-bullets">
                      <li ${editableAttrs(`education.${i}.details`, inlineEdit)}>${esc(edu.details)}</li>
                    </ul>
                  ` : ''}
                </article>
              `).join('')}
            </div>
          </section>
        ` : ''}

        ${cv.projects.length ? `
          <section class="exec-sec">
            <h2 class="exec-main-h">PROJECTS &amp; ACHIEVEMENTS</h2>
            <ul class="exec-bullets">
              ${cv.projects.map((p, i) => `
                <li>
                  <strong ${editableAttrs(`projects.${i}.title`, inlineEdit)}>${esc(p.title)}</strong>${p.date ? ` (<span ${editableAttrs(`projects.${i}.date`, inlineEdit)}>${esc(p.date)}</span>)` : ''}${p.bullets?.[0] ? ` &mdash; <span ${editableAttrs(`projects.${i}.bullets.0`, inlineEdit)}>${esc(p.bullets[0])}</span>` : ''}
                </li>
              `).join('')}
            </ul>
          </section>
        ` : ''}

        ${cv.awards.length ? `
          <section class="exec-sec">
            <h2 class="exec-main-h">AWARDS &amp; REFERENCES</h2>
            <ul class="exec-bullets">
              ${cv.awards.map((a, i) => `<li ${editableAttrs(`awards.${i}.text`, inlineEdit)}>${esc(a.text)}</li>`).join('')}
            </ul>
          </section>
        ` : ''}
      </main>
    </div>
  `;
}

// 2. MODERN TECH BANNER (matches image_2.png)
function renderModernTech(state) {
  const { cv, inlineEdit } = state;
  const [line1, line2] = splitNameLines(cv.name);

  const globeSvg = `
    <svg class="mt-globe-svg" viewBox="0 0 200 180" fill="none" stroke="rgba(255,255,255,0.34)" stroke-width="1.2" aria-hidden="true">
      <circle cx="52" cy="48" r="95"/>
      <ellipse cx="52" cy="48" rx="68" ry="95"/>
      <ellipse cx="52" cy="48" rx="38" ry="95"/>
      <ellipse cx="52" cy="48" rx="14" ry="95"/>
      <line x1="-43" y1="48" x2="147" y2="48"/>
      <path d="M-38,16 Q52,32 142,16"/>
      <path d="M-38,80 Q52,64 142,80"/>
      <path d="M-20,112 Q52,98 124,112"/>
    </svg>
  `;

  const waveSvg = `
    <svg class="mt-wave-svg" viewBox="0 0 800 160" preserveAspectRatio="none" fill="none" aria-hidden="true">
      ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(n => `
        <path d="M0,${95 + n * 4} C210,${145 - n * 3} 410,${15 + n * 5} 800,${115 - n * 4}" stroke="rgba(140,145,155,${0.28 - n * 0.015})" stroke-width="1"/>
      `).join('')}
    </svg>
  `;

  function renderDotCircles(level) {
    const score = (Math.max(0, Math.min(100, level)) / 100) * 5;
    let html = '';
    for (let idx = 1; idx <= 5; idx++) {
      if (score >= idx - 0.15) {
        html += `<span class="mt-dot mt-dot-full"></span>`;
      } else if (score >= idx - 0.65) {
        html += `<span class="mt-dot mt-dot-half"></span>`;
      } else {
        html += `<span class="mt-dot mt-dot-empty"></span>`;
      }
    }
    return html;
  }

  return `
    <div class="tpl-modern-tech">
      <header class="mt-banner">
        ${globeSvg}
        <div class="mt-banner-left">
          ${state.photo.show ? renderPhoto(state, 'circle', 'mt-photo') : ''}
        </div>
        <div class="mt-banner-right">
          <h1 class="mt-name" ${editableAttrs('name', inlineEdit)}>
            ${line2 ? `<span>${esc(line1)}</span><span>${esc(line2)}</span>` : esc(line1)}
          </h1>
          <div class="mt-subtitle" ${editableAttrs('title', inlineEdit)}>${esc(cv.title)}</div>
          ${cv.summary ? `<p class="mt-summary" ${editableAttrs('summary', inlineEdit)}>${esc(cv.summary)}</p>` : ''}
        </div>
      </header>

      <div class="mt-body">
        <div class="mt-col-left">
          <section class="mt-sec">
            <h2 class="mt-h">CONTACT</h2>
            <div class="mt-contact-list">
              ${cv.location ? `<div class="mt-contact-row"><span class="mt-ico">${ICONS.home}</span><span ${editableAttrs('location', inlineEdit)}>${esc(cv.location)}</span></div>` : ''}
              ${cv.phone ? `<div class="mt-contact-row"><span class="mt-ico">${ICONS.phone}</span><span ${editableAttrs('phone', inlineEdit)}>${esc(cv.phone)}</span></div>` : ''}
              ${cv.email ? `<div class="mt-contact-row"><span class="mt-ico">${ICONS.email}</span><span ${editableAttrs('email', inlineEdit)}>${esc(cv.email)}</span></div>` : ''}
              ${cv.website ? `<div class="mt-contact-row"><span class="mt-ico">${ICONS.web}</span><span ${editableAttrs('website', inlineEdit)}>${esc(cv.website)}</span></div>` : ''}
              ${cv.linkedin ? `<div class="mt-contact-row"><span class="mt-ico">${ICONS.linkedin}</span><span ${editableAttrs('linkedin', inlineEdit)}>${esc(cv.linkedin)}</span></div>` : ''}
            </div>
          </section>

          ${cv.education.length ? `
            <section class="mt-sec">
              <h2 class="mt-h">EDUCATION</h2>
              ${cv.education.map((edu, i) => `
                <div class="mt-edu-item">
                  <div class="mt-edu-degree" ${editableAttrs(`education.${i}.degree`, inlineEdit)}>${esc(edu.degree)}</div>
                  <div class="mt-edu-school" ${editableAttrs(`education.${i}.school`, inlineEdit)}>${esc(edu.school)}</div>
                  <div class="mt-edu-date" ${editableAttrs(`education.${i}.date`, inlineEdit)}>${esc(edu.date)}</div>
                </div>
              `).join('')}
            </section>
          ` : ''}

          ${cv.certifications.length ? `
            <section class="mt-sec">
              <h2 class="mt-h">CERTIFICATION</h2>
              <ul class="mt-bullets">
                ${cv.certifications.map((c, i) => `<li ${editableAttrs(`certifications.${i}.name`, inlineEdit)}>${esc(c.name)}</li>`).join('')}
              </ul>
            </section>
          ` : ''}

          ${cv.languages.length ? `
            <section class="mt-sec">
              <h2 class="mt-h">LANGUAGES</h2>
              <ul class="mt-bullets">
                ${cv.languages.map((l, i) => `<li><span ${editableAttrs(`languages.${i}.name`, inlineEdit)}>${esc(l.name)}</span>${l.proficiency ? ` (${esc(l.proficiency)})` : ''}</li>`).join('')}
              </ul>
            </section>
          ` : ''}
        </div>

        <div class="mt-divider"></div>

        <div class="mt-col-right">
          ${cv.experience.length ? `
            <section class="mt-sec">
              <h2 class="mt-h">EXPERIENCE</h2>
              ${cv.experience.map((exp, i) => `
                <article class="mt-exp-item">
                  <div class="mt-exp-top">
                    <div class="mt-exp-role" ${editableAttrs(`experience.${i}.role`, inlineEdit)}>${esc(exp.role)}</div>
                    <div class="mt-exp-date" ${editableAttrs(`experience.${i}.date`, inlineEdit)}>${esc(exp.date)}</div>
                  </div>
                  <div class="mt-exp-company" ${editableAttrs(`experience.${i}.company`, inlineEdit)}>${esc(exp.company)}</div>
                  ${exp.bullets?.length ? `
                    <ul class="mt-bullets">
                      ${exp.bullets.map((b, bi) => `<li ${editableAttrs(`experience.${i}.bullets.${bi}`, inlineEdit)}>${esc(b)}</li>`).join('')}
                    </ul>
                  ` : ''}
                </article>
              `).join('')}
            </section>
          ` : ''}

          ${cv.projects.length ? `
            <section class="mt-sec">
              <h2 class="mt-h">PROJECTS</h2>
              ${cv.projects.map((p, i) => `
                <article class="mt-exp-item">
                  <div class="mt-exp-top">
                    <div class="mt-exp-role" ${editableAttrs(`projects.${i}.title`, inlineEdit)}>${esc(p.title)}</div>
                    <div class="mt-exp-date" ${editableAttrs(`projects.${i}.date`, inlineEdit)}>${esc(p.date)}</div>
                  </div>
                  ${p.bullets?.length ? `<ul class="mt-bullets">${p.bullets.map((b, bi) => `<li ${editableAttrs(`projects.${i}.bullets.${bi}`, inlineEdit)}>${esc(b)}</li>`).join('')}</ul>` : ''}
                </article>
              `).join('')}
            </section>
          ` : ''}

          ${cv.skills.length ? `
            <section class="mt-sec">
              <h2 class="mt-h">SKILLS</h2>
              <div class="mt-skills-grid">
                ${cv.skills.map((sk, i) => `
                  <div class="mt-skill-row">
                    <span class="mt-skill-label" ${editableAttrs(`skills.${i}.name`, inlineEdit)}>${esc(sk.name)}</span>
                    <div class="mt-dots-row" title="${Math.round(sk.level)}%">${renderDotCircles(sk.level)}</div>
                  </div>
                `).join('')}
              </div>
            </section>
          ` : ''}
        </div>
      </div>

      ${waveSvg}
    </div>
  `;
}

// 3. CLASSIC TEAL SIDEBAR (matches image_3.png)
function renderClassicTeal(state) {
  const { cv, inlineEdit } = state;

  return `
    <div class="tpl-classic-teal">
      <aside class="ct-sidebar">
        ${state.photo.show ? `
          <div class="ct-photo-wrap">
            <div class="ct-top-rule"></div>
            ${renderPhoto(state, 'circle', 'ct-photo')}
          </div>
        ` : ''}

        <section class="ct-side-sec">
          <h3 class="ct-side-h">CONTACT</h3>
          <div class="ct-contact-list">
            ${cv.email ? `<div class="ct-contact-row"><span class="ct-ico">${ICONS.email}</span><span ${editableAttrs('email', inlineEdit)}>${esc(cv.email)}</span></div>` : ''}
            ${cv.phone ? `<div class="ct-contact-row"><span class="ct-ico">${ICONS.phone}</span><span ${editableAttrs('phone', inlineEdit)}>${esc(cv.phone)}</span></div>` : ''}
            ${cv.location ? `<div class="ct-contact-row"><span class="ct-ico">${ICONS.location}</span><span ${editableAttrs('location', inlineEdit)}>${esc(cv.location)}</span></div>` : ''}
            ${cv.linkedin ? `<div class="ct-contact-row"><span class="ct-ico">${ICONS.linkedin}</span><span ${editableAttrs('linkedin', inlineEdit)}>${esc(cv.linkedin)}</span></div>` : ''}
            ${cv.website ? `<div class="ct-contact-row"><span class="ct-ico">${ICONS.web}</span><span ${editableAttrs('website', inlineEdit)}>${esc(cv.website)}</span></div>` : ''}
          </div>
        </section>

        ${cv.skills.length ? `
          <section class="ct-side-sec">
            <h3 class="ct-side-h">SKILLS</h3>
            <div class="ct-skills-list">
              ${cv.skills.map((sk, i) => `
                <div class="ct-skill-row">
                  <div class="ct-skill-name" ${editableAttrs(`skills.${i}.name`, inlineEdit)}>${esc(sk.name)}</div>
                  <div class="ct-skill-track">
                    <div class="ct-skill-fill" style="width:${Math.max(8, Math.min(100, sk.level))}%"></div>
                  </div>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        ${cv.languages.length ? `
          <section class="ct-side-sec">
            <h3 class="ct-side-h">LANGUAGES</h3>
            <div class="ct-lang-list">
              ${cv.languages.map((lg, i) => {
                const filled = Math.max(1, Math.min(5, lg.dots || 4));
                return `
                  <div class="ct-lang-row">
                    <span class="ct-lang-name" ${editableAttrs(`languages.${i}.name`, inlineEdit)}>${esc(lg.name)}</span>
                    <span class="ct-lang-dots">
                      ${[1, 2, 3, 4, 5].map(d => `<span class="ct-lang-dot ${d <= filled ? 'is-filled' : ''}"></span>`).join('')}
                    </span>
                  </div>
                `;
              }).join('')}
            </div>
          </section>
        ` : ''}
      </aside>

      <main class="ct-main">
        <header class="ct-name-box">
          <h1 class="ct-name" ${editableAttrs('name', inlineEdit)}>${esc(cv.name)}</h1>
          <div class="ct-name-rule"></div>
          <div class="ct-title" ${editableAttrs('title', inlineEdit)}>${esc(cv.title)}</div>
        </header>

        ${cv.summary ? `
          <section class="ct-sec">
            <h2 class="ct-main-h">SUMMARY</h2>
            <p class="ct-summary-p" ${editableAttrs('summary', inlineEdit)}>${esc(cv.summary)}</p>
          </section>
        ` : ''}

        ${cv.experience.length ? `
          <section class="ct-sec">
            <h2 class="ct-main-h">EXPERIENCE</h2>
            ${cv.experience.map((exp, i) => `
              <article class="ct-entry">
                <div class="ct-entry-top">
                  <strong class="ct-entry-role" ${editableAttrs(`experience.${i}.role`, inlineEdit)}>${esc(exp.role)}</strong>
                  <span class="ct-entry-date" ${editableAttrs(`experience.${i}.date`, inlineEdit)}>${esc(exp.date)}</span>
                </div>
                <div class="ct-entry-org" ${editableAttrs(`experience.${i}.company`, inlineEdit)}>${esc(exp.company)}</div>
                ${exp.bullets?.length ? `
                  <ul class="ct-bullets">
                    ${exp.bullets.map((b, bi) => `<li ${editableAttrs(`experience.${i}.bullets.${bi}`, inlineEdit)}>${esc(b)}</li>`).join('')}
                  </ul>
                ` : ''}
              </article>
            `).join('')}
          </section>
        ` : ''}

        ${cv.projects.length ? `
          <section class="ct-sec">
            <h2 class="ct-main-h">PROJECTS</h2>
            ${cv.projects.map((p, i) => `
              <article class="ct-entry">
                <div class="ct-entry-top">
                  <strong class="ct-entry-role" ${editableAttrs(`projects.${i}.title`, inlineEdit)}>${esc(p.title)}</strong>
                  <span class="ct-entry-date" ${editableAttrs(`projects.${i}.date`, inlineEdit)}>${esc(p.date)}</span>
                </div>
                ${p.bullets?.length ? `
                  <ul class="ct-bullets">
                    ${p.bullets.map((b, bi) => `<li ${editableAttrs(`projects.${i}.bullets.${bi}`, inlineEdit)}>${esc(b)}</li>`).join('')}
                  </ul>
                ` : ''}
              </article>
            `).join('')}
          </section>
        ` : ''}

        ${cv.education.length ? `
          <section class="ct-sec">
            <h2 class="ct-main-h">EDUCATION</h2>
            ${cv.education.map((edu, i) => `
              <article class="ct-entry">
                <div class="ct-entry-top">
                  <strong class="ct-entry-role" ${editableAttrs(`education.${i}.degree`, inlineEdit)}>${esc(edu.degree)}</strong>
                  <span class="ct-entry-date" ${editableAttrs(`education.${i}.date`, inlineEdit)}>${esc(edu.date)}</span>
                </div>
                <div class="ct-entry-org" ${editableAttrs(`education.${i}.school`, inlineEdit)}>${esc(edu.school)}</div>
                ${edu.details ? `<p class="ct-edu-detail" ${editableAttrs(`education.${i}.details`, inlineEdit)}>${esc(edu.details)}</p>` : ''}
              </article>
            `).join('')}
          </section>
        ` : ''}
      </main>
    </div>
  `;
}

// 4. MINIMAL BLUSH EDITORIAL (matches image_4.png)
function renderMinimalBlush(state) {
  const { cv, inlineEdit } = state;
  const [line1, line2] = splitNameLines(cv.name);

  return `
    <div class="tpl-minimal-blush">
      <aside class="mb-sidebar">
        ${state.photo.show ? `<div class="mb-photo-wrap">${renderPhoto(state, 'square', 'mb-photo')}</div>` : ''}

        ${cv.summary ? `
          <section class="mb-side-sec">
            <h3 class="mb-h">PROFILE</h3>
            <p class="mb-profile-p" ${editableAttrs('summary', inlineEdit)}>${esc(cv.summary)}</p>
          </section>
        ` : ''}

        <section class="mb-side-sec mb-contact-sec">
          <h3 class="mb-h">CONTACT ME</h3>
          <div class="mb-contact-list">
            ${cv.phone ? `<div class="mb-contact-row"><span class="mb-ico">${ICONS.phone}</span><span ${editableAttrs('phone', inlineEdit)}>${esc(cv.phone)}</span></div>` : ''}
            ${cv.email ? `<div class="mb-contact-row"><span class="mb-ico">${ICONS.email}</span><span ${editableAttrs('email', inlineEdit)}>${esc(cv.email)}</span></div>` : ''}
            ${cv.location ? `<div class="mb-contact-row"><span class="mb-ico">${ICONS.location}</span><span ${editableAttrs('location', inlineEdit)}>${esc(cv.location)}</span></div>` : ''}
            ${cv.website ? `<div class="mb-contact-row"><span class="mb-ico">${ICONS.web}</span><span ${editableAttrs('website', inlineEdit)}>${esc(cv.website)}</span></div>` : ''}
          </div>
        </section>
      </aside>

      <main class="mb-main">
        <header class="mb-header">
          <h1 class="mb-name" ${editableAttrs('name', inlineEdit)}>
            ${line2 ? `<span>${esc(line1)}</span><span>${esc(line2)}</span>` : esc(line1)}
          </h1>
          <div class="mb-title" ${editableAttrs('title', inlineEdit)}>${esc(cv.title)}</div>
        </header>

        ${cv.education.length ? `
          <section class="mb-sec">
            <h2 class="mb-h">EDUCATION</h2>
            ${cv.education.map((edu, i) => `
              <div class="mb-item">
                <div class="mb-italic-caps" ${editableAttrs(`education.${i}.school`, inlineEdit)}>${esc(edu.school)}</div>
                <div class="mb-italic" ${editableAttrs(`education.${i}.date`, inlineEdit)}>${esc(edu.date)}</div>
                <div class="mb-italic" ${editableAttrs(`education.${i}.degree`, inlineEdit)}>${esc(edu.degree)}</div>
              </div>
            `).join('')}
          </section>
        ` : ''}

        ${cv.languages.length ? `
          <section class="mb-sec">
            <h2 class="mb-h">LANGUAGE</h2>
            <div class="mb-simple-list">
              ${cv.languages.map((lg, i) => `
                <div class="mb-simple-item" ${editableAttrs(`languages.${i}.name`, inlineEdit)}>${esc(lg.name)}${lg.proficiency && !lg.name.toLowerCase().includes(lg.proficiency.toLowerCase()) ? ` (${esc(lg.proficiency)})` : ''}</div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        ${cv.skills.length ? `
          <section class="mb-sec">
            <h2 class="mb-h">COMPUTER SKILLS</h2>
            <div class="mb-simple-list">
              ${cv.skills.map((sk, i) => `<div class="mb-simple-item" ${editableAttrs(`skills.${i}.name`, inlineEdit)}>${esc(sk.name)}</div>`).join('')}
            </div>
          </section>
        ` : ''}

        ${cv.experience.length ? `
          <section class="mb-sec">
            <h2 class="mb-h">VOLUNTEER &amp; EXPERIENCE</h2>
            ${cv.experience.map((exp, i) => `
              <div class="mb-item">
                <div class="mb-italic-caps" ${editableAttrs(`experience.${i}.company`, inlineEdit)}>${esc(exp.company || exp.role)}</div>
                <div class="mb-italic" ${editableAttrs(`experience.${i}.date`, inlineEdit)}>${esc(exp.date)}</div>
                ${exp.bullets?.length ? `<div class="mb-exp-desc" ${editableAttrs(`experience.${i}.bullets.0`, inlineEdit)}>${esc(exp.bullets[0])}</div>` : ''}
              </div>
            `).join('')}
          </section>
        ` : ''}
      </main>
    </div>
  `;
}

// 5. CENTERED TIMELINE STUDIO (matches image_5.png)
function renderCenteredTimeline(state) {
  const { cv, inlineEdit } = state;

  return `
    <div class="tpl-centered-timeline">
      <header class="ctl-header">
        ${state.photo.show ? `<div class="ctl-photo-wrap">${renderPhoto(state, 'circle', 'ctl-photo')}</div>` : ''}
        <h1 class="ctl-name" ${editableAttrs('name', inlineEdit)}>${esc(cv.name)}</h1>
        <div class="ctl-title" ${editableAttrs('title', inlineEdit)}>${esc(cv.title)}</div>
      </header>

      <div class="ctl-body">
        <aside class="ctl-col-left">
          ${cv.education.length ? `
            <section class="ctl-sec">
              <h2 class="ctl-h">EDUCATION</h2>
              ${cv.education.map((edu, i) => `
                <div class="ctl-edu-item">
                  <div class="ctl-edu-year" ${editableAttrs(`education.${i}.date`, inlineEdit)}>${esc(edu.date)}</div>
                  <div class="ctl-edu-degree" ${editableAttrs(`education.${i}.degree`, inlineEdit)}>${esc(edu.degree)}</div>
                  <div class="ctl-edu-school" ${editableAttrs(`education.${i}.school`, inlineEdit)}>${esc(edu.school)}</div>
                  ${edu.details ? `<ul class="ctl-bullets"><li ${editableAttrs(`education.${i}.details`, inlineEdit)}>${esc(edu.details)}</li></ul>` : ''}
                </div>
              `).join('')}
            </section>
          ` : ''}

          ${cv.skills.length ? `
            <section class="ctl-sec">
              <h2 class="ctl-h">SKILLS</h2>
              <ul class="ctl-bullets">
                ${cv.skills.map((sk, i) => `<li ${editableAttrs(`skills.${i}.name`, inlineEdit)}>${esc(sk.name)}</li>`).join('')}
              </ul>
            </section>
          ` : ''}

          ${cv.languages.length ? `
            <section class="ctl-sec">
              <h2 class="ctl-h">LANGUAGES</h2>
              <ul class="ctl-bullets">
                ${cv.languages.map((lg, i) => `<li><span ${editableAttrs(`languages.${i}.name`, inlineEdit)}>${esc(lg.name)}</span>${lg.proficiency ? ` (${esc(lg.proficiency)})` : ''}</li>`).join('')}
              </ul>
            </section>
          ` : ''}

          <section class="ctl-sec">
            <h2 class="ctl-h">CONTACT</h2>
            <div class="ctl-contact-list">
              ${cv.phone ? `<div class="ctl-contact-row"><span class="ctl-ico">${ICONS.phone}</span><span ${editableAttrs('phone', inlineEdit)}>${esc(cv.phone)}</span></div>` : ''}
              ${cv.email ? `<div class="ctl-contact-row"><span class="ctl-ico">${ICONS.email}</span><span ${editableAttrs('email', inlineEdit)}>${esc(cv.email)}</span></div>` : ''}
              ${cv.location ? `<div class="ctl-contact-row"><span class="ctl-ico">${ICONS.location}</span><span ${editableAttrs('location', inlineEdit)}>${esc(cv.location)}</span></div>` : ''}
              ${cv.website ? `<div class="ctl-contact-row"><span class="ctl-ico">${ICONS.web}</span><span ${editableAttrs('website', inlineEdit)}>${esc(cv.website)}</span></div>` : ''}
            </div>
          </section>
        </aside>

        <main class="ctl-col-right">
          ${cv.summary ? `
            <section class="ctl-sec">
              <h2 class="ctl-h">PROFILE INFO</h2>
              <p class="ctl-summary" ${editableAttrs('summary', inlineEdit)}>${esc(cv.summary)}</p>
            </section>
          ` : ''}

          ${cv.experience.length ? `
            <section class="ctl-sec">
              <h2 class="ctl-h">EXPERIENCE</h2>
              <div class="ctl-timeline">
                ${cv.experience.map((exp, i) => `
                  <article class="ctl-tl-item">
                    <span class="ctl-tl-node"></span>
                    <div class="ctl-tl-content">
                      <div class="ctl-tl-top">
                        <strong class="ctl-tl-role" ${editableAttrs(`experience.${i}.role`, inlineEdit)}>${esc(exp.role)}</strong>
                        <span class="ctl-tl-date" ${editableAttrs(`experience.${i}.date`, inlineEdit)}>${esc(exp.date)}</span>
                      </div>
                      <div class="ctl-tl-company" ${editableAttrs(`experience.${i}.company`, inlineEdit)}>${esc(exp.company)}</div>
                      ${exp.bullets?.length ? `
                        <ul class="ctl-bullets">
                          ${exp.bullets.map((b, bi) => `<li ${editableAttrs(`experience.${i}.bullets.${bi}`, inlineEdit)}>${esc(b)}</li>`).join('')}
                        </ul>
                      ` : ''}
                    </div>
                  </article>
                `).join('')}
              </div>
            </section>
          ` : ''}

          ${cv.projects.length ? `
            <section class="ctl-sec">
              <h2 class="ctl-h">PROJECTS</h2>
              ${cv.projects.map((p, i) => `
                <div class="ctl-proj-item">
                  <div class="ctl-tl-top">
                    <strong class="ctl-tl-role" ${editableAttrs(`projects.${i}.title`, inlineEdit)}>${esc(p.title)}</strong>
                    <span class="ctl-tl-date" ${editableAttrs(`projects.${i}.date`, inlineEdit)}>${esc(p.date)}</span>
                  </div>
                  ${p.bullets?.length ? `<ul class="ctl-bullets">${p.bullets.map((b, bi) => `<li ${editableAttrs(`projects.${i}.bullets.${bi}`, inlineEdit)}>${esc(b)}</li>`).join('')}</ul>` : ''}
                </div>
              `).join('')}
            </section>
          ` : ''}
        </main>
      </div>
    </div>
  `;
}

// 6. ARCH LAVENDER CREATIVE (matches image_6.png)
function renderArchLavender(state) {
  const { cv, inlineEdit } = state;
  const [line1, line2] = splitNameLines(cv.name);

  return `
    <div class="tpl-arch-lavender">
      <aside class="al-arch">
        ${state.photo.show ? `<div class="al-photo-wrap">${renderPhoto(state, 'circle', 'al-photo')}</div>` : ''}

        <section class="al-side-sec al-contact-list">
          ${cv.phone ? `<div class="al-contact-row"><span class="al-ico">${ICONS.phone}</span><span ${editableAttrs('phone', inlineEdit)}>${esc(cv.phone)}</span></div>` : ''}
          ${cv.email ? `<div class="al-contact-row"><span class="al-ico">${ICONS.email}</span><span ${editableAttrs('email', inlineEdit)}>${esc(cv.email)}</span></div>` : ''}
          ${cv.location ? `<div class="al-contact-row"><span class="al-ico">${ICONS.location}</span><span ${editableAttrs('location', inlineEdit)}>${esc(cv.location)}</span></div>` : ''}
          ${cv.website ? `<div class="al-contact-row"><span class="al-ico">${ICONS.web}</span><span ${editableAttrs('website', inlineEdit)}>${esc(cv.website)}</span></div>` : ''}
        </section>

        ${cv.skills.length ? `
          <section class="al-side-sec">
            <h3 class="al-side-h">SKILLS</h3>
            <ul class="al-bullets">
              ${cv.skills.map((sk, i) => `<li ${editableAttrs(`skills.${i}.name`, inlineEdit)}>${esc(sk.name)}</li>`).join('')}
            </ul>
          </section>
        ` : ''}

        ${cv.education.length ? `
          <section class="al-side-sec">
            <h3 class="al-side-h">EDUCATION</h3>
            ${cv.education.map((edu, i) => `
              <div class="al-edu-item">
                <div class="al-edu-degree" ${editableAttrs(`education.${i}.degree`, inlineEdit)}>${esc(edu.degree)}</div>
                <div class="al-edu-school" ${editableAttrs(`education.${i}.school`, inlineEdit)}>${esc(edu.school)}</div>
                <div class="al-edu-date" ${editableAttrs(`education.${i}.date`, inlineEdit)}>${esc(edu.date)}</div>
              </div>
            `).join('')}
          </section>
        ` : ''}

        ${cv.languages.length ? `
          <section class="al-side-sec">
            <h3 class="al-side-h">LANGUAGE</h3>
            <div class="al-lang-list">
              ${cv.languages.map((lg, i) => `<div ${editableAttrs(`languages.${i}.name`, inlineEdit)}>${esc(lg.name)}</div>`).join('')}
            </div>
          </section>
        ` : ''}
      </aside>

      <main class="al-main">
        <header class="al-header">
          <h1 class="al-name" ${editableAttrs('name', inlineEdit)}>
            ${line2 ? `<span>${esc(line1)}</span><span>${esc(line2)}</span>` : esc(line1)}
          </h1>
          <div class="al-title" ${editableAttrs('title', inlineEdit)}>${esc(cv.title)}</div>
        </header>

        ${cv.summary ? `
          <div class="al-summary-band">
            <p class="al-summary" ${editableAttrs('summary', inlineEdit)}>${esc(cv.summary)}</p>
          </div>
        ` : ''}

        ${cv.experience.length ? `
          <section class="al-sec">
            <h2 class="al-main-h">EXPERIENCE</h2>
            ${cv.experience.map((exp, i) => `
              <article class="al-exp-item">
                <div class="al-exp-role" ${editableAttrs(`experience.${i}.role`, inlineEdit)}>${esc(exp.role)}</div>
                <div class="al-exp-company" ${editableAttrs(`experience.${i}.company`, inlineEdit)}>${esc(exp.company)}</div>
                <div class="al-exp-date" ${editableAttrs(`experience.${i}.date`, inlineEdit)}>${esc(exp.date)}</div>
                ${exp.bullets?.length ? `
                  <ul class="al-bullets">
                    ${exp.bullets.map((b, bi) => `<li ${editableAttrs(`experience.${i}.bullets.${bi}`, inlineEdit)}>${esc(b)}</li>`).join('')}
                  </ul>
                ` : ''}
              </article>
            `).join('')}
          </section>
        ` : ''}

        ${cv.projects.length ? `
          <section class="al-sec">
            <h2 class="al-main-h">PROJECTS</h2>
            ${cv.projects.map((p, i) => `
              <article class="al-exp-item">
                <div class="al-exp-role" ${editableAttrs(`projects.${i}.title`, inlineEdit)}>${esc(p.title)}</div>
                ${p.date ? `<div class="al-exp-date" ${editableAttrs(`projects.${i}.date`, inlineEdit)}>${esc(p.date)}</div>` : ''}
                ${p.bullets?.length ? `<ul class="al-bullets">${p.bullets.map((b, bi) => `<li ${editableAttrs(`projects.${i}.bullets.${bi}`, inlineEdit)}>${esc(b)}</li>`).join('')}</ul>` : ''}
              </article>
            `).join('')}
          </section>
        ` : ''}
      </main>
    </div>
  `;
}

export function renderCVTemplate(state) {
  switch (state.templateId) {
    case 'modern-tech':
      return renderModernTech(state);
    case 'classic-teal':
      return renderClassicTeal(state);
    case 'minimal-blush':
      return renderMinimalBlush(state);
    case 'centered-timeline':
      return renderCenteredTimeline(state);
    case 'arch-lavender':
      return renderArchLavender(state);
    case 'executive-navy':
    default:
      return renderExecutiveNavy(state);
  }
}
