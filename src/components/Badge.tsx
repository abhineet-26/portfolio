const badges: Record<string, { mark: string; color: string }> = {
  Java: { mark: 'J', color: '#a34822' },
  Python: { mark: 'Py', color: '#32658a' },
  'C++': { mark: 'C++', color: '#235b91' },
  SQL: { mark: 'SQL', color: '#315d83' },
  'JavaScript (ES6+)': { mark: 'JS', color: '#705b00' },
  TypeScript: { mark: 'TS', color: '#23669c' },
  HTML5: { mark: 'H5', color: '#ad4224' },
  CSS3: { mark: 'C3', color: '#245c98' },
  C: { mark: 'C', color: '#365f91' },
  FastAPI: { mark: '⚡', color: '#08786f' },
  Flask: { mark: 'Fl', color: '#30343b' },
  'React.js': { mark: '⚛', color: '#18617a' },
  'Google Cloud Platform (GCP)': { mark: 'G', color: '#315fba' },
  Firebase: { mark: 'F', color: '#925207' },
  'Tailwind CSS': { mark: '≈', color: '#087680' },
  MySQL: { mark: 'My', color: '#285976' },
  PostgreSQL: { mark: 'Pg', color: '#345b85' },
  'Cloud Firestore': { mark: 'F', color: '#925207' },
  'Docker Compose': { mark: 'D', color: '#1767a2' },
  Nginx: { mark: 'N', color: '#167044' },
  Git: { mark: 'G', color: '#a74029' },
  GitHub: { mark: 'GH', color: '#30343b' },
  'Live demo': { mark: '▶', color: '#176b60' },
  'Verify certificate': { mark: '✓', color: '#315fba' },
  'View certificate': { mark: '▤', color: '#315fba' },
  Postman: { mark: 'P', color: '#a84420' },
  'Figma (UI/UX)': { mark: 'F', color: '#70439a' },
  Phone: { mark: '☎', color: '#176b60' },
  Email: { mark: '✉', color: '#a84335' },
  LinkedIn: { mark: 'in', color: '#176399' },
  Medium: { mark: 'M', color: '#30343b' },
}

const icons: Record<string, string> = {
  'Live demo': 'M2 3h20v15H2z M8 21h8 M10 8l5 3-5 3z',
  Email: 'M2 5h20v14H2z M2 6l10 8L22 6',
  LinkedIn: 'M4 8h4v12H4z M6 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4 M11 8h4v2c1-2 3-3 5-2 2 1 2 3 2 6v6h-4v-7c0-2-3-2-3 0v7h-4z',
  GitHub: 'M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.86c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.1-1.47-1.1-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.76c0 .27.18.58.69.48A10 10 0 0 0 12 2',
  Firebase: 'M3 18L6 2l4 8 3-6 8 14-9 5z',
  'Cloud Firestore': 'M3 18L6 2l4 8 3-6 8 14-9 5z',
  Git: 'M12 1l11 11-11 11L1 12z M8 8l8 8 M12 12v5',
  'Figma (UI/UX)': 'M9 2h5a4 4 0 0 1 0 8H9a4 4 0 0 1 0-8z M9 10h5a4 4 0 0 1 0 8H9a4 4 0 0 1 0-8z M9 18a4 4 0 1 0 4 4v-4z M18 10a4 4 0 1 0 0 8 4 4 0 0 0 0-8',
  'Tailwind CSS': 'M12 5c-3 0-5 1.5-6 4.5 1.5-2 3.3-2.7 5.5-2.1 1.3.3 2.2 1.2 3.2 2.2 1.6 1.6 3.5 3.4 7.3 3.4 3 0 5-1.5 6-4.5-1.5 2-3.3 2.7-5.5 2.1-1.3-.3-2.2-1.2-3.2-2.2C17.7 6.8 15.8 5 12 5z M0 14c-3 0-5 1.5-6 4.5 1.5-2 3.3-2.7 5.5-2.1 1.3.3 2.2 1.2 3.2 2.2 1.6 1.6 3.5 3.4 7.3 3.4 3 0 5-1.5 6-4.5-1.5 2-3.3 2.7-5.5 2.1-1.3-.3-2.2-1.2-3.2-2.2C5.7 15.8 3.8 14 0 14z',
}

export function Badge({ label, soon = false }: { label: string; soon?: boolean }) {
  const badge = badges[label]
  const icon = icons[label]
  return (
    <span className="brand-badge" style={{ backgroundColor: badge?.color ?? '#465263' }}>
      <span className="brand-badge-mark" aria-hidden="true">
        {icon ? (
          <svg viewBox="0 0 24 24" fill={label === 'Email' || label === 'Live demo' ? 'none' : 'currentColor'} stroke={label === 'Email' || label === 'Live demo' ? 'currentColor' : 'none'} strokeWidth="2" strokeLinejoin="round">
            <path d={icon} />
          </svg>
        ) : badge?.mark ?? '⌘'}
      </span>
      <span>{label}{soon ? ' · soon' : ''}</span>
    </span>
  )
}
