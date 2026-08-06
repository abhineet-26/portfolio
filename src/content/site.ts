/**
 * Single source of truth for every word and asset rendered on the site.
 * Copy is taken from Abhineet's approved resume / LinkedIn / GitHub README.
 * Update this file to update the site — no component holds its own prose.
 */

export interface NavLink {
  label: string
  href: string
}

export interface SkillGroup {
  category: string
  items: string[]
}

export interface ExperienceEntry {
  role: string
  organization: string
  period: string
  bullets: string[]
}

export interface Project {
  id: string
  name: string
  tagline: string
  description: string
  stack: string[]
  impact: string
  metric: {
    value: string
    label: string
  }
  image: string
  imageAlt: string
}

export interface LeadershipEntry {
  role: string
  organization: string
  period?: string
}

export interface Certification {
  title: string
  issuer: string
  note?: string
}

export interface ContactLink {
  label: string
  value: string
  href: string
  external: boolean
}

export const meta = {
  title: 'Abhineet — Software Engineer & Researcher',
  description:
    'Portfolio of Abhineet — software engineer and researcher demystifying AI by wrapping it in deterministic code, WebSockets, and fallback architectures. Explore projects, skills, and experience.',
  brand: 'Abhineet',
  shortName: 'Abhi',
  url: 'https://abhineet-26.github.io/portfolio/',
  resumeUrl: 'Professional_Resume.pdf',
  avatar: 'avatar-cutout.png',
} as const

export const nav: NavLink[] = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
]

export const hero = {
  eyebrow: 'Software Engineer & Researcher',
  heading: 'Demystifying AI by wrapping it in deterministic code.',
  headingLines: [
    'Demystifying AI by',
    'wrapping it in',
    'deterministic code.',
  ],
  // Hero tagline shown in the marquee band beneath the hero headline.
  tagline: 'Demystifying AI by wrapping it in deterministic code.',
  subheading:
    'I build high-performance, fallback-safe web systems — where generative models meet rock-solid architecture. Software Engineering Intern @ Infosys. Google Cloud Legend.',
  credibility: [
    { value: 'Google Cloud Legend', label: 'Tier achiever' },
    { value: 'Top 1%', label: 'national DSA rank' },
    { value: '500+', label: 'peers mentored' },
  ],
  primaryCta: { label: 'View My Projects', href: '#work' },
  secondaryCta: { label: 'Get In Touch', href: '#contact' },
} as const

export const about = {
  heading: 'About Me',
  paragraphs: [
    "I'm a performance-oriented software engineer and researcher fascinated by emerging technologies and the evolution of Artificial Intelligence (AI) and Machine Learning (ML). I believe the best AI is the kind that degrades gracefully — deterministic code wrapped around a model, with fallbacks you can actually trust.",
    'With a Computer Science and Engineering background from C. V. Raman Global University (CGPA 8.31), I rank in the top 1% nationally on Data Structures and Algorithms, and I have managed data for 1,300+ records while optimizing system latencies by 40%.',
    'Beyond building, I help grow a developer community on campus as a Core Member of the Coding Club CGU and a Google Gemini Student Ambassador — mentoring peers in full-stack patterns, WebSockets, and cloud deployments.',
  ],
  highlights: [
    { value: '8.31', label: 'CGPA · C. V. Raman Global University' },
    { value: 'Top 1%', label: 'Nationally on DSA assessments' },
  ],
  avatarAlt: 'Portrait of Abhineet',
} as const

export const skills = {
  heading: 'Technical Expertise',
  groups: [
    {
      category: 'Languages',
      items: ['Java', 'Python', 'C++', 'SQL', 'JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3', 'C'],
    },
    {
      category: 'AI & Machine Learning',
      items: ['Generative AI (GenAI)', 'Random Forest (RF)', 'Gemini 1.5/2.0 Flash', 'RAG'],
    },
    {
      category: 'Frameworks & Cloud',
      items: ['FastAPI', 'Flask', 'React.js', 'Google Cloud Platform (GCP)', 'Firebase', 'Tailwind CSS'],
    },
    {
      category: 'Databases & Tools',
      items: ['MySQL', 'PostgreSQL', 'Cloud Firestore', 'Docker Compose', 'Nginx', 'Git', 'GitHub', 'Postman', 'Figma (UI/UX)'],
    },
    {
      category: 'Fundamentals',
      items: ['Data Structures & Algorithms (DSA)', 'OOP', 'Operating Systems', 'Networking'],
    },
  ] satisfies SkillGroup[],
} as const

export const experience = {
  heading: 'Professional Experience',
  entries: [
    {
      role: 'Software Engineering Intern',
      organization: 'Infosys Springboard',
      period: 'June 2026 – Present',
      bullets: [
        'Selected for the competitive Infosys Springboard Virtual Internship 7.0 (Batch 1) following proctored technical evaluations, backend evaluations, and live verification.',
        'Cleared core competency pipelines across Database Management Systems (DBMS), NoSQL architectures, and Agile Scrum methodologies.',
      ],
    },
  ] satisfies ExperienceEntry[],
} as const

export const work = {
  heading: 'Featured Projects',
  projects: [
    {
      id: 'emergix',
      name: 'Emergix',
      tagline: 'Real-Time Critical Care Platform',
      description:
        'A low-latency, city-wide hospital bed tracking network. Scaled real-time critical care infrastructure with Flask-SocketIO thread pools for sub-second bed updates, secure admin dashboards, and geospatial ranking.',
      stack: ['Python 3.11', 'Flask 3.x', 'Flask-SocketIO', 'Docker Compose', 'Nginx', 'PostgreSQL'],
      impact:
        'Decreased ER resource allocation latency by 50% across 50+ patient beds; integrated Google OAuth 2.0 SSO, custom RBAC, and Haversine geofencing within a 10 km radius.',
      metric: { value: '50%', label: 'lower ER allocation latency' },
      image: 'projects/emergix.png',
      imageAlt: 'Emergix — real-time critical care hospital bed dashboard',
    },
    {
      id: 'ecopulse',
      name: 'EcoPulse',
      tagline: 'Privacy-First Carbon Tracker',
      description:
        'An offline-first carbon footprint optimizer for the Google PromptWars challenge. Pairs a deterministic rule-based decision tree with Gemini 2.0 Flash for tailored, localized daily feedback.',
      stack: ['React', 'Vite', 'TypeScript', 'Tailwind CSS', 'Recharts', 'Gemini 2.0 Flash API'],
      impact:
        'Architected an offline-first system processing logs in under 30 seconds via typed localStorage wrappers and 8-second AbortController fallbacks, mapped to full WCAG 2.1 AA accessibility.',
      metric: { value: '<30s', label: 'offline-first log processing' },
      image: 'projects/ecopulse.png',
      imageAlt: 'EcoPulse — daily carbon footprint optimization dashboard',
    },
    {
      id: 'urbanmind-ai',
      name: 'UrbanMind AI',
      tagline: 'Civic Intelligence System',
      description:
        'An MLH hackathon civic hazard platform. Layers Gemini 1.5 Flash over FastAPI to extract structured hazard data from user-uploaded images in under a second, then plots incidents on a coordinated admin map.',
      stack: ['React.js', 'FastAPI', 'Google Gemini 1.5 Flash', 'Leaflet.js', 'Pydantic', 'Zustand'],
      impact:
        'Extracted structured hazards from images in 0.8s; plotted 200+ daily civic incidents and reduced municipal triage processing overhead by 30% via Open311 schemas.',
      metric: { value: '0.8s', label: 'hazard extraction latency' },
      image: 'projects/urbanmind.jpeg',
      imageAlt: 'UrbanMind AI — civic incident hazard map',
    },
  ] satisfies Project[],
} as const

export const leadership = {
  heading: 'Leadership & Community',
  entries: [
    { role: 'Core Member', organization: 'Coding Club CGU', period: 'April 2025 – Present' },
    { role: 'Gemini Student Ambassador', organization: 'Google Gemini Student Ambassador Program', period: 'June 2026 – Present' },
  ] satisfies LeadershipEntry[],
} as const

export const certifications = {
  heading: 'Certifications & Recognition',
  items: [
    { title: 'Software Programmer — Python', issuer: 'Nasscom FutureSkills Prime' },
    { title: 'Certificate of Excellence — Foundations Round (MCQ)', issuer: 'CodeClash: The August Arena' },
    { title: 'Gen AI Academy Course Completion', issuer: 'Generative AI Academy' },
    { title: 'Google Solution Challenge', issuer: 'Google Developers' },
    { title: 'Certificate of Merit of Young Turks 2025', issuer: 'Young Turks' },
    { title: 'Google Cloud Legend (Tier achiever, rank 36 / 4,930+)', issuer: 'Google Cloud' },
  ] satisfies Certification[],
} as const

export const contact = {
  heading: "Let's Connect",
  body: 'Interested in collaborating on scalable web platforms or production-level AI infrastructure? Reach out — I’d love to hear from you.',
  links: [
    {
      label: 'Email',
      value: 'abhi040307@gmail.com',
      href: 'mailto:abhi040307@gmail.com',
      external: false,
    },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/abhineet-ai-dev',
      href: 'https://linkedin.com/in/abhineet-ai-dev',
      external: true,
    },
    {
      label: 'GitHub',
      value: 'github.com/abhineet-26',
      href: 'https://github.com/abhineet-26',
      external: true,
    },
    {
      label: 'X',
      value: 'x.com/abhineet_26',
      href: 'https://x.com/abhineet_26',
      external: true,
    },
    {
      label: 'Medium',
      value: 'medium.com/@abhi040307',
      href: 'https://medium.com/@abhi040307',
      external: true,
    },
    {
      label: 'Instagram',
      value: 'instagram.com/abhi.iiiv',
      href: 'https://instagram.com/abhi.iiiv',
      external: true,
    },
  ] satisfies ContactLink[],
} as const
