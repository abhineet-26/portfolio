import type { ReactNode } from 'react'

/**
 * Icon set. Brand glyphs (GitHub / LinkedIn / X) use their real logos as filled
 * paths so they read clearly at small sizes. Skill icons are clean, consistent
 * line icons that turn warm on hover via `currentColor`.
 */
const PATHS: Record<string, ReactNode> = {
  // ---- Brand glyphs (filled) ----
  github: (
    <path
      fill="currentColor"
      d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.3 9.3 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.02 10.02 0 0 0 22 12.25C22 6.58 17.52 2 12 2z"
    />
  ),
  linkedin: (
    <path
      fill="currentColor"
      d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.8 0 0 .78 0 1.74v20.52C0 23.22.8 24 1.77 24h20.45c.98 0 1.78-.78 1.78-1.74V1.74C24 .78 23.2 0 22.22 0z"
    />
  ),
  x: (
    <path
      fill="currentColor"
      d="M18.9 1.5h3.3l-7.2 8.23L23.5 22.5h-6.6l-5.18-6.78-5.93 6.78H2.5l7.7-8.8L1.5 1.5h6.77l4.68 6.19L18.9 1.5zm-1.16 18.75h1.83L7.32 3.6H5.35L17.74 20.25z"
    />
  ),
  instagram: (
    <path
      fill="currentColor"
      d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16zm0 1.94c-3.14 0-3.51.01-4.75.07-1.15.05-1.77.24-2.18.4-.55.22-.94.47-1.35.88-.41.41-.66.8-.88 1.35-.16.41-.35 1.03-.4 2.18-.06 1.24-.07 1.61-.07 4.75s.01 3.51.07 4.75c.05 1.15.24 1.77.4 2.18.22.55.47.94.88 1.35.41.41.8.66 1.35.88.41.16 1.03.35 2.18.4 1.24.06 1.61.07 4.75.07s3.51-.01 4.75-.07c1.15-.05 1.77-.24 2.18-.4.55-.22.94-.47 1.35-.88.41-.41.66-.8.88-1.35.16-.41.35-1.03.4-2.18.06-1.24.07-1.61.07-4.75s-.01-3.51-.07-4.75c-.05-1.15-.24-1.77-.4-2.18a3.6 3.6 0 0 0-.88-1.35 3.6 3.6 0 0 0-1.35-.88c-.41-.16-1.03-.35-2.18-.4-1.24-.06-1.61-.07-4.75-.07zm0 3.3a4.6 4.6 0 1 1 0 9.2 4.6 4.6 0 0 1 0-9.2zm0 7.6a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm4.75-7.78a1.08 1.08 0 1 1-2.15 0 1.08 1.08 0 0 1 2.15 0z"
    />
  ),
  mail: (
    <path
      fill="currentColor"
      d="M22 4H2a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h20a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1zm-9 7.2-9-5.6V6l9 5.6L22 6v-.4l-9 5.6z"
    />
  ),
  // ---- Skill line icons ----
  code: <path d="M9 8l-4 4 4 4M15 8l4 4-4 4" />,
  database: (
    <>
      <ellipse cx="12" cy="6" rx="7" ry="3" />
      <path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6" />
      <path d="M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" />
    </>
  ),
  brain: (
    <>
      <path d="M12 5a3 3 0 0 0-3 3 3 3 0 0 0-1 5 3 3 0 0 0 4 3 3 3 0 0 0 4-3 3 3 0 0 0-1-5 3 3 0 0 0-3-3z" />
      <path d="M12 5v14" />
    </>
  ),
  bolt: <path d="M13 3L5 13h6l-1 8 8-10h-6z" />,
  cloud: <path d="M7 18a4 4 0 0 1 0-8 5 5 0 0 1 9.6-1.5A3.5 3.5 0 0 1 17 18z" />,
  server: (
    <>
      <rect x="4" y="4" width="16" height="7" rx="1.5" />
      <rect x="4" y="13" width="16" height="7" rx="1.5" />
      <path d="M8 7.5h.01M8 16.5h.01" />
    </>
  ),
  git: (
    <>
      <circle cx="6" cy="6" r="2.4" />
      <circle cx="6" cy="18" r="2.4" />
      <circle cx="18" cy="9" r="2.4" />
      <path d="M6 8.4v7.2M18 11.4c0 3-4 3-6 4.4" />
    </>
  ),
  terminal: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M7 10l3 3-3 3M13 16h4" />
    </>
  ),
  layout: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18M9 9v11" />
    </>
  ),
  brush: <path d="M4 20c0-4 2-6 5-6 2 0 3 1 3 3 0 3-3 4-3 6M12 11l7-7 2 2-7 7z" />,
  chart: <path d="M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6" />,
  cube: (
    <>
      <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" />
      <path d="M12 3v18M4 7.5l8 4.5 8-4.5" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
    </>
  ),
  box: (
    <>
      <path d="M4 7l8-4 8 4v10l-8 4-8-4z" />
      <path d="M4 7l8 4 8-4M12 11v10" />
    </>
  ),
  book: (
    <>
      <path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 0-3 3z" />
      <path d="M5 4v16" />
    </>
  ),
  camera: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <circle cx="12" cy="13" r="3.5" />
      <path d="M8 7l1.5-2h5L16 7" />
    </>
  ),
  link: (
    <path d="M9 15l6-6M10 6l1-1a4 4 0 0 1 6 6l-1 1M14 18l-1 1a4 4 0 0 1-6-6l1-1" />
  ),
  terminal2: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M7 10l3 3-3 3M13 16h4" />
    </>
  ),
}

const FALLBACK = 'code'

export function Icon({ name, className }: { name: string; className?: string }) {
  const filled = ['github', 'linkedin', 'x', 'instagram', 'mail'].includes(name)
  return (
    <svg
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke={filled ? 'none' : 'currentColor'}
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      {PATHS[name] ?? PATHS[FALLBACK]}
    </svg>
  )
}

/** Map a free-form skill string to one of the icon keys above. */
export function iconForSkill(skill: string): string {
  const s = skill.toLowerCase()
  if (/(java|python|c\+\+|javascript|typescript|html|css)/.test(s)) return 'code'
  if (/sql|mysql|postgres|firestore|database/.test(s)) return 'database'
  if (/(generative|random forest|rag|ai|ml)/.test(s)) return 'brain'
  if (/gemini/.test(s)) return 'bolt'
  if (/(gcp|cloud|firebase)/.test(s)) return 'cloud'
  if (/(fastapi|flask|nginx|server|os|operating)/.test(s)) return 'server'
  if (/(react|tailwind|front|layout)/.test(s)) return 'layout'
  if (/docker/.test(s)) return 'box'
  if (/git|github/.test(s)) return 'git'
  if (/postman|terminal|cli/.test(s)) return 'terminal'
  if (/figma|design|brush/.test(s)) return 'brush'
  if (/dsa|performance|chart|optim/.test(s)) return 'chart'
  if (/oop|object/.test(s)) return 'cube'
  if (/network/.test(s)) return 'globe'
  if (/link/.test(s)) return 'link'
  return 'code'
}

export const CONTACT_ICON: Record<string, string> = {
  Email: 'mail',
  LinkedIn: 'linkedin',
  GitHub: 'github',
  X: 'x',
  Medium: 'book',
  Instagram: 'instagram',
}
