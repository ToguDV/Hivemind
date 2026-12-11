import type { SVGProps } from 'react'
import { token, withAlpha } from '../lib/tokens'

type P = SVGProps<SVGSVGElement> & { size?: number }

function base({ size = 16, ...rest }: P) {
  return {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
    ...rest,
  }
}

export function IconSearch(p: P) {
  return (
    <svg {...base(p)}>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </svg>
  )
}

export function IconClose(p: P) {
  return (
    <svg {...base(p)}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  )
}

export function IconMore(p: P) {
  return (
    <svg {...base(p)}>
      <circle cx="5" cy="12" r="1.6" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
      <circle cx="19" cy="12" r="1.6" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function IconPlus(p: P) {
  return (
    <svg {...base(p)}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  )
}

export function IconMinus(p: P) {
  return (
    <svg {...base(p)}>
      <path d="M5 12h14" />
    </svg>
  )
}

export function IconFit(p: P) {
  return (
    <svg {...base(p)}>
      <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
    </svg>
  )
}

export function IconArrowLeft(p: P) {
  return (
    <svg {...base(p)}>
      <path d="M19 12H5M11 6l-6 6 6 6" />
    </svg>
  )
}

export function IconArrowRight(p: P) {
  return (
    <svg {...base(p)}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

export function IconCheck(p: P) {
  return (
    <svg {...base(p)}>
      <path d="m4 12.5 5 5L20 6.5" />
    </svg>
  )
}

export function IconPen(p: P) {
  return (
    <svg {...base(p)}>
      <path d="M4 20h4L20 8l-4-4L4 16v4Z" />
      <path d="m14 6 4 4" />
    </svg>
  )
}

export function IconLink(p: P) {
  return (
    <svg {...base(p)}>
      <path d="M9.5 14.5 14.5 9.5" />
      <path d="M7 12 5 14a3.5 3.5 0 0 0 5 5l2-2" />
      <path d="M17 12l2-2a3.5 3.5 0 0 0-5-5l-2 2" />
    </svg>
  )
}

export function IconDownload(p: P) {
  return (
    <svg {...base(p)}>
      <path d="M12 4v11M7 10l5 5 5-5" />
      <path d="M5 20h14" />
    </svg>
  )
}

export function IconUpload(p: P) {
  return (
    <svg {...base(p)}>
      <path d="M12 20V9M7 14l5-5 5 5" />
      <path d="M5 4h14" />
    </svg>
  )
}

export function IconTrash(p: P) {
  return (
    <svg {...base(p)}>
      <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />
      <path d="M10 11v6M14 11v6" />
    </svg>
  )
}

export function IconSpark(p: P) {
  return (
    <svg {...base(p)}>
      <path d="M12 3v5M12 16v5M3 12h5M16 12h5" />
      <path d="M12 9.5 12.8 12l2.2.8-2.2.8L12 16l-.8-2.4L9 12.8l2.2-.8Z" />
    </svg>
  )
}


export function IconBook(p: P) {
  return (
    <svg {...base(p)}>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5Z" />
      <path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5" />
    </svg>
  )
}

export function IconClock(p: P) {
  return (
    <svg {...base(p)}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  )
}

export function IconMap(p: P) {
  return (
    <svg {...base(p)}>
      <path d="M12 3.2 19.6 7.5v9L12 20.8 4.4 16.5v-9Z" />
      <path d="M12 8.1 15.4 10v4L12 15.9 8.6 14v-4Z" />
    </svg>
  )
}

export function IconToday(p: P) {
  return (
    <svg {...base(p)}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7" />
    </svg>
  )
}

export function IconChart(p: P) {
  return (
    <svg {...base(p)}>
      <path d="M4 20h16" />
      <path d="M7 20v-6M12 20V6M17 20v-9" />
    </svg>
  )
}

export function IconFlame(p: P) {
  return (
    <svg {...base(p)}>
      <path d="M12 3s5 4.2 5 9a5 5 0 0 1-10 0c0-1.7.7-3.2 1.7-4.5.4 1.6 1.2 2.4 2.3 2.8C11 8.4 11.4 5.6 12 3Z" />
    </svg>
  )
}

export function IconHex({ size = 18, ...rest }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...rest}>
      <path
        d="M12 2.6 20.1 7.3v9.4L12 21.4 3.9 16.7V7.3Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function HexMark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" className="brand__mark">
      <path
        d="M16 2.4 27.5 9v14L16 29.6 4.5 23V9Z"
        fill="none"
        stroke={token('--ink')}
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M16 7.4 23.2 11.5v8.2L16 23.8l-7.2-4.1v-8.2Z"
        fill={withAlpha('--accent-rgb', 0.14)}
        stroke={token('--accent')}
        strokeWidth="0.9"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="15.6" r="1.9" fill={token('--accent')} />
    </svg>
  )
}

export function Honey({
  level,
  max = 5,
  size = 'sm',
}: {
  level: number
  max?: number
  size?: 'sm' | 'lg'
}) {
  return (
    <span className={`honey${size === 'lg' ? ' honey--lg' : ''}`} aria-label={`Profundidad ${level} de ${max}`}>
      {Array.from({ length: max }, (_, i) => (
        <svg key={i} className="honey__cell" viewBox="0 0 12 14" data-on={i < level}>
          <path d="M6 1 11 3.85v6.3L6 13 1 10.15v-6.3Z" />
        </svg>
      ))}
    </span>
  )
}
