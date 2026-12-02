import type { SVGProps } from 'react'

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

export function IconArrowUp(p: P) {
  return (
    <svg {...base(p)}>
      <path d="M12 19V5M6 11l6-6 6 6" />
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
        stroke="#211b15"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M16 7.4 23.2 11.5v8.2L16 23.8l-7.2-4.1v-8.2Z"
        fill="rgba(163,46,43,.14)"
        stroke="#a32e2b"
        strokeWidth="0.9"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="15.6" r="1.9" fill="#a32e2b" />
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
