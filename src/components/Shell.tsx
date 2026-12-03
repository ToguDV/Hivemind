import { useEffect, useMemo, useRef, useState } from 'react'
import { NODES } from '../content/nodes'
import { THEME_BY_ID } from '../content/taxonomy'
import { masteryOf } from '../lib/derive'
import { markIntroSeen, useBrain } from '../lib/store'
import { navigate, type Route } from '../lib/router'
import {
  HexMark,
  Honey,
  IconChart,
  IconClose,
  IconFlame,
  IconHex,
  IconMap,
  IconSearch,
  IconToday,
} from './Icons'
import { inkVar } from '../lib/inks'

const NAV: Array<{ route: Route['name']; href: string; label: string }> = [
  { route: 'map', href: '#/', label: 'Atlas' },
  { route: 'today', href: '#/today', label: 'Today' },
  { route: 'progress', href: '#/progress', label: 'Progress' },
]

const NAV_ICON = {
  map: IconMap,
  today: IconToday,
  progress: IconChart,
}

export function TopBar({
  route,
  onSearch,
  streak,
  ration,
}: {
  route: Route
  onSearch: () => void
  streak: number
  ration: number
}) {
  return (
    <header className="topbar">
      <div className="topbar__inner">
        <a href="#/" className="brand" aria-label="BrainHive, go to the atlas">
          <HexMark />
          <span className="brand__name">BrainHive</span>
        </a>

        <nav className="topnav" aria-label="Sections">
          {NAV.map((item) => (
            <a
              key={item.route}
              className="topnav__item"
              href={item.href}
              aria-current={
                route.name === item.route || (item.route === 'map' && route.name === 'node') ? 'page' : undefined
              }
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="topbar__spacer" />

        <div className="topbar__tools">
          {streak > 0 && (
            <span
              className="streak streak--streak"
              title="Days worked in a row"
              aria-label={`Streak: ${streak} ${streak === 1 ? 'day' : 'days'}`}
            >
              <IconFlame size={17} />
              <b>{streak}</b>
              <span className="streak__label">streak</span>
            </span>
          )}
          <span
            className="streak"
            title="Cards available today"
            aria-label={`Cards available today: ${ration}`}
          >
            <IconHex size={17} />
            <b>{ration}</b>
            <span className="streak__label">cards</span>
          </span>
          <button className="iconbtn" onClick={onSearch} aria-label="Search the atlas" title="Search ( / )">
            <IconSearch size={18} />
          </button>
        </div>
      </div>
    </header>
  )
}

export function BottomNav({ route }: { route: Route }) {
  return (
    <nav className="bottomnav" aria-label="Main navigation">
      {NAV.map((item) => {
        const Icon = NAV_ICON[item.route as keyof typeof NAV_ICON]
        return (
          <a
            key={item.route}
            href={item.href}
            className="bottomnav__item"
            aria-current={
              route.name === item.route || (item.route === 'map' && route.name === 'node') ? 'page' : undefined
            }
          >
            <Icon size={21} />
            <span className="bottomnav__label">{item.label}</span>
          </a>
        )
      })}
    </nav>
  )
}

export function SearchModal({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const restoreRef = useRef<HTMLElement | null>(null)
  const state = useBrain()

  useEffect(() => {
    restoreRef.current = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    inputRef.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key !== 'Tab' || !panelRef.current) return
      const focusable = [...panelRef.current.querySelectorAll<HTMLElement>('button, input, a[href], select, textarea')]
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
      restoreRef.current?.focus()
    }
  }, [onClose])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) {
      return [...NODES]
        .sort((a, b) => masteryOf(state, b) - masteryOf(state, a))
        .slice(0, 8)
    }
    return NODES.filter((node) => {
      const theme = THEME_BY_ID[node.theme]
      const haystack = [
        node.title,
        node.thesis,
        node.claim,
        theme.name,
        theme.subthemes.find((s) => s.id === node.subtheme)?.name ?? '',
      ]
        .join(' ')
        .toLowerCase()
      return q.split(/\s+/).every((part) => haystack.includes(part))
    }).slice(0, 12)
  }, [query, state])

  const go = (id: string) => {
    onClose()
    navigate({ name: 'node', id })
  }

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label="Search the atlas" onMouseDown={onClose}>
      <div className="modal__panel" onMouseDown={(event) => event.stopPropagation()}>
        <div className="modal__search">
          <IconSearch size={18} />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search"
            aria-label="Search"
            onKeyDown={(event) => {
              if (event.key === 'Enter' && results[0]) go(results[0].id)
            }}
          />
          <button className="modal__close" onClick={onClose} aria-label="Close search">
            <IconClose size={17} />
          </button>
        </div>

        <div className="modal__meta">
          <span className="meta">
            {query ? `${results.length} ${results.length === 1 ? 'result' : 'results'}` : 'Nodes'}
          </span>
        </div>

        <div className="modal__results">
          {results.map((node) => {
            const theme = THEME_BY_ID[node.theme]
            const level = masteryOf(state, node)
            return (
              <button
                key={node.id}
                className="result"
                onClick={() => go(node.id)}
                style={{ '--theme': inkVar(theme.id) } as React.CSSProperties}
              >
                <span className="result__swatch" />
                <span className="result__main">
                  <span className="result__title">{node.title}</span>
                  <span className="result__meta">
                    {theme.name} · {theme.subthemes.find((s) => s.id === node.subtheme)?.name}
                  </span>
                </span>
                <span className="result__level">
                  <Honey level={level} />
                </span>
              </button>
            )
          })}
          {results.length === 0 && <p className="modal__empty">No results</p>}
        </div>
      </div>
    </div>
  )
}

export function Intro() {
  return (
    <div className="intro" role="dialog" aria-modal="true" aria-label="Welcome to BrainHive">
      <svg className="intro__hex" viewBox="0 0 100 100" aria-hidden="true">
        <polygon points="50,3 93,27.5 93,72.5 50,97 7,72.5 7,27.5" fill="none" stroke="currentColor" strokeWidth="0.35" />
      </svg>
      <div className="intro__inner">
        <div className="intro__brand">
          <HexMark size={28} />
          <span>BrainHive</span>
        </div>
        <h1 className="intro__title">An atlas you work on.</h1>
        <p className="intro__lead">
          Theory, practice and connections. Every area deepens by writing, not by accumulating.
        </p>
        <button className="btn btn--primary intro__cta" onClick={() => markIntroSeen()}>
          Open the atlas
        </button>
        <p className="intro__foot">Saved on this device.</p>
      </div>
    </div>
  )
}

export function useSearchShortcut(open: () => void) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      const typing =
        target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)
      if (event.key === '/' && !typing) {
        event.preventDefault()
        open()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])
}
