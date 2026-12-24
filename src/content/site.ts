/** Portfolio content based on the current resume. */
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
  location: string
  logo: string
  projectName: string
  projectImage: string
  demo: string | null
  bullets: string[]
  repository: string | null
}

export interface Project {
  id: string
  name: string
  tagline: string
  status: string
  summary: string
  description: string
  stack: string[]
  impact: string
  metric: { value: string; label: string }
  image: string | null
  imageAlt: string
  links: { demo: string | null; repository: string | null }
}

export interface LeadershipEntry {
  role: string
  organization: string
  period: string
  location: string
  logo: string
}

export interface Certification {
  title: string
  issuer: string
  image: string | null
  verificationUrl: string | null
}

export interface ContactLink {
  label: string
  value: string
  href: string
  external: boolean
}

export const meta = {
  title: 'Abhineet — Software Engineer & AI Developer',
  description: 'Abhineet is a computer science and engineering student building software, AI assistants, and interactive applications.',
  brand: 'Abhineet',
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
  role: 'Computer Science & Engineering Student',
  firstLine: 'Software Engineer',
  secondLine: '& AI Developer',
  title: 'Software Engineer and AI Developer',
} as const

export const about = {
  heading: 'About',
  subtitle: 'I am Abhineet.',
  summary: "I'm a computer science and engineering student at C. V. Raman Global University in Bhubaneswar. I build software and AI applications, from local-first assistants to interactive 3D learning experiences.",
  academicStat: { value: '8.43', label: 'CGPA · C. V. Raman Global University' },
  avatarAlt: 'Portrait of Abhineet',
} as const

export const skills = {
  heading: 'Technical Expertise',
  groups: [
    { category: 'Languages', items: ['Python', 'C++', 'TypeScript', 'JavaScript (ES6+)', 'SQL', 'Java', 'C', 'HTML5', 'CSS3'] },
    { category: 'AI & Computer Vision', items: ['Generative AI (GenAI)', 'Ollama (Llama 3.1/Phi-3)', 'Google Gemini API', 'Multi-Agent Systems', 'RAG', 'MediaPipe'] },
    { category: 'Frameworks & Libraries', items: ['React 19', 'FastAPI', 'Uvicorn', 'Pydantic', 'Three.js', 'Crow', 'WebSockets', 'Flask', 'Express', 'Tailwind CSS', 'Vite'] },
    { category: 'Cloud, DevOps & Tools', items: ['Google Cloud Platform (GCP / Cloud Run)', 'Docker', 'Nginx', 'Tailscale', 'Selenium', 'PyAutoGUI', 'Twilio', 'Git', 'GitHub'] },
    { category: 'Databases', items: ['PostgreSQL', 'SQLite', 'ChromaDB', 'MySQL', 'Cloud Firestore'] },
    { category: 'Fundamentals', items: ['Data Structures & Algorithms (DSA)', 'OOP', 'Operating Systems', 'Networking', 'DBMS'] },
  ] satisfies SkillGroup[],
} as const

export const experience = {
  heading: 'Professional Experience',
  entries: [
    {
      role: 'Software Engineering Intern',
      organization: 'Infosys Springboard',
      period: 'June 2026 – August 2026',
      location: 'Remote, India',
      logo: 'logos/springboard.avif',
      projectName: 'FleetFlow — Fleet Management & Logistics Tracking Platform',
      projectImage: 'projects/fleetflow.webp',
      demo: 'https://fleetflow-mauve.vercel.app/login',
      repository: 'https://github.com/springboardmentor553-maker/Fleet-Management-Logistics-Tracking-Platform/tree/abhineet',
      bullets: [
        'Built backend services and REST APIs for a Fleet Management & Logistics Tracking Platform, processing vehicle telemetry and route assignments.',
        'Optimized PostgreSQL queries and transactional schemas for multi-vehicle state updates, reducing query retrieval times by 35%.',
        'Worked with senior mentors in Agile Scrum to translate requirements into modular code with 85%+ unit test coverage.',
      ],
    },
  ] satisfies ExperienceEntry[],
} as const

export const work = {
  heading: 'Featured Projects',
  projects: [
    {
      id: 'edith',
      name: 'EDITH',
      tagline: 'Local-First Personal AI Assistant',
      status: 'In progress',
      summary: 'A local-first, multi-agent assistant for terminal, web, and mobile interactions.',
      description: 'Designed across 17 phases and 6 planning specifications, EDITH routes interactions through a shared turn handler. Its seven specialist agents share semantic recall through ChromaDB and fact storage through SQLite.',
      stack: ['Python', 'Ollama', 'Llama 3.1', 'Phi-3', 'FastAPI', 'WebSockets', 'ChromaDB', 'SQLite', 'Selenium', 'Twilio', 'Tailscale'],
      impact: 'Designed for 8–16 GB RAM systems without a dedicated GPU. Software costs are $0, excluding per-minute telephony.',
      metric: { value: '7', label: 'specialist agents' },
      image: 'projects/edith.webp',
      imageAlt: 'EDITH project preview',
      links: { demo: null, repository: null },
    },
    {
      id: 'signsense',
      name: 'SignSense',
      tagline: '3D Sign Language Detection & Learning Workstation',
      status: '2026',
      summary: 'An interactive sign language learning workstation with 3D hand guidance.',
      description: 'The React 19 frontend pairs MediaPipe tracking with a Three.js hand tutor and a camera-free simulator. The backend is being migrated from Express to FastAPI with Pydantic while preserving the REST and WebSocket API contract.',
      stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS v4', 'FastAPI', 'Uvicorn', 'Pydantic', 'Three.js', 'MediaPipe', 'Docker', 'Cloud Run'],
      impact: 'Indexed a 10,000-term ISLRTC and ASL taxonomy across six domains. Contract tests and a multi-stage Docker image support repeatable Cloud Run deployments.',
      metric: { value: '10,000', label: 'indexed terms' },
      image: 'projects/signsense.webp',
      imageAlt: 'SignSense project preview',
      links: { demo: null, repository: 'https://github.com/abhineet-26/SignSense' },
    },
    {
      id: 'hive',
      name: 'HIVE',
      tagline: 'Autonomous Swarm Digital Twin & AI Mission Control',
      status: '2026',
      summary: 'A multi-drone simulation and digital-twin visualization cockpit.',
      description: 'A C++ simulation engine connects to a React 19 and Three.js cockpit through a Crow WebSocket bridge. The interface includes procedural environments, multiple camera views, a 2D radar, and snapshot replay.',
      stack: ['C++', 'Crow', 'WebSockets', 'React 19', 'TypeScript', 'Three.js', 'Express', 'Google Gemini API'],
      impact: 'The simulation defaults to 64 drones and includes resilience testing and a mission-planning interface. Benchmark work targets scaling from 25 to 1,000 simulated drones.',
      metric: { value: '64', label: 'default simulated drones' },
      image: 'projects/hive.webp',
      imageAlt: 'HIVE project preview',
      links: { demo: null, repository: 'https://github.com/abhineet-26/Hive' },
    },
  ] satisfies Project[],
} as const

export const leadership = {
  heading: 'Leadership & Community',
  entries: [
    { role: 'Core Member', organization: 'Coding Club CGU', period: 'April 2025 – Present', location: 'Bhubaneswar, Odisha', logo: 'logos/coding-club.webp' },
    { role: 'Gemini Student Ambassador', organization: 'Google Gemini Student Ambassador Program', period: 'June 2026 – October 2026', location: 'Bhubaneswar, Odisha', logo: 'logos/google-student-ambassador.webp' },
  ] satisfies LeadershipEntry[],
} as const

export const certifications = {
  heading: 'Certifications & Recognition',
  items: [
    { title: 'PromptWars Virtual — Challenge 3 (Top 50)', issuer: 'Google for Developers · H2S', image: 'certificates/promptwars-virtual.png', verificationUrl: null },
    { title: 'CodeClash: The August Arena — Foundations Round (Rank 36)', issuer: 'Let’s Code Community · Unstop', image: 'certificates/codeclash-august-arena.png', verificationUrl: 'https://unstop.com/certificate-preview/adefd9fb-f9dc-4110-acae-3b785d4e4a1f' },
    { title: 'Young Turks 2025 — 95.47 Percentile', issuer: 'Naukri Campus', image: 'certificates/naukri-young-turks.png', verificationUrl: null },
    { title: 'Internship 7.0 (B1) — Intelligent Fleet Management and Logistics Operations Optimization Platform', issuer: 'Infosys Springboard', image: 'certificates/infosys-springboard-internship.png', verificationUrl: null },
  ] satisfies Certification[],
} as const

export const contact = {
  heading: "Let's Connect",
  body: 'Based in Bhubaneswar, Odisha, India. I’m interested in software engineering and AI projects.',
  links: [
    { label: 'Email', value: 'abhi040307@gmail.com', href: 'mailto:abhi040307@gmail.com', external: false },
    { label: 'Phone', value: '+91-9449576923', href: 'tel:+919449576923', external: false },
    { label: 'LinkedIn', value: 'linkedin.com/in/abhineet-ai-dev', href: 'https://linkedin.com/in/abhineet-ai-dev', external: true },
    { label: 'GitHub', value: 'github.com/abhineet-26', href: 'https://github.com/abhineet-26', external: true },
  ] satisfies ContactLink[],
} as const
