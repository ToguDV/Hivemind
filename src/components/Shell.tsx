import { useEffect, useMemo, useRef, useState } from 'react'
import { NODES, TOTAL_NODES } from '../content/nodes'
import { THEME_BY_ID } from '../content/taxonomy'
import { masteryOf } from '../lib/derive'
import { markIntroSeen, useBrain } from '../lib/store'
import { navigate, type Route } from '../lib/router'
import { HexMark, IconClose, IconSearch } from './Icons'
import { roman } from '../lib/format'

const NAV: Array<{ route: Route['name']; href: string; label: string; numeral: string }> = [
  { route: 'map', href: '#/', label: 'Atlas', numeral: 'I' },
  { route: 'feed', href: '#/ritmo', label: 'Ritmo', numeral: 'II' },
  { route: 'you', href: '#/tu', label: 'Tu cerebro', numeral: 'III' },
]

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
        <a href="#/" className="brand" aria-label="BrainHive, ir al atlas">
          <HexMark />
          <span>
            <span className="brand__name">
              Brain<em>Hive</em>
            </span>
            <span className="brand__tag">go deeper, not wider</span>
          </span>
        </a>

        <nav className="topnav" aria-label="Secciones">
          {NAV.map((item) => (
            <a
              key={item.route}
              className="topnav__item"
              href={item.href}
              aria-current={
                route.name === item.route || (item.route === 'map' && route.name === 'node') ? 'page' : undefined
              }
            >
              <i>{item.numeral}</i>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="topbar__spacer" />

        <div className="topbar__tools">
          <span className="streak" title="Días seguidos trabajando un nodo">
            Racha <b>{String(streak).padStart(2, '0')}</b>
          </span>
          <span className="streak" title="Tarjetas de ritmo disponibles hoy">
            Ritmo <b>{ration}</b>
          </span>
          <button className="iconbtn" onClick={onSearch} aria-label="Buscar un nodo">
            <IconSearch size={14} />
            <span>Buscar</span>
          </button>
        </div>
      </div>
    </header>
  )
}

export function BottomNav({ route }: { route: Route }) {
  return (
    <nav className="bottomnav" aria-label="Navegación principal">
      {NAV.map((item) => (
        <a
          key={item.route}
          href={item.href}
          className="bottomnav__item"
          aria-current={
            route.name === item.route || (item.route === 'map' && route.name === 'node') ? 'page' : undefined
          }
        >
          <span className="bottomnav__numeral">{item.numeral}</span>
          <span className="bottomnav__label">{item.label}</span>
        </a>
      ))}
    </nav>
  )
}

export function SearchModal({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const state = useBrain()

  useEffect(() => {
    inputRef.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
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
    <div className="modal" role="dialog" aria-modal="true" aria-label="Buscar en el atlas" onMouseDown={onClose}>
      <div className="modal__panel" onMouseDown={(event) => event.stopPropagation()}>
        <div className="modal__search">
          <IconSearch size={17} />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Busca un área, una idea, un tema…"
            aria-label="Buscar"
            onKeyDown={(event) => {
              if (event.key === 'Enter' && results[0]) go(results[0].id)
            }}
          />
          <button className="modal__close" onClick={onClose} aria-label="Cerrar búsqueda">
            <IconClose size={16} />
          </button>
        </div>

        <div className="modal__meta">
          <span className="eyebrow">{query ? `${results.length} ${results.length === 1 ? 'resultado' : 'resultados'}` : 'Continúa donde ibas'}</span>
          <span className="tiny">{TOTAL_NODES} nodos</span>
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
                style={{ '--theme': theme.color } as React.CSSProperties}
              >
                <span className="result__swatch" />
                <span className="result__main">
                  <span className="result__title">{node.title}</span>
                  <span className="result__meta">
                    {theme.name} · {theme.subthemes.find((s) => s.id === node.subtheme)?.name}
                  </span>
                </span>
                <span className="result__level">{level > 0 ? `${level}/5` : '—'}</span>
              </button>
            )
          })}
          {results.length === 0 && (
            <p className="modal__empty">No hay un panal con ese nombre. Prueba con «atención», «ética» o «caos».</p>
          )}
        </div>

        <div className="modal__foot">
          <span className="footnote">Enter abre el primero · Esc cierra</span>
          <span className="footnote">Sin servidor: todo en tu dispositivo</span>
        </div>
      </div>
    </div>
  )
}

export function Intro() {
  return (
    <div className="intro" role="dialog" aria-modal="true" aria-label="Bienvenida a BrainHive">
      <div className="intro__grain" />
      <div className="intro__inner">
        <div className="intro__top">
          <span className="eyebrow">Atlas del conocimiento · Vol. I</span>
          <span className="eyebrow">Est. {new Date().getFullYear()}</span>
        </div>

        <div className="intro__mark">
          <HexMark size={54} />
        </div>

        <h1 className="intro__title">
          Brain<em>Hive</em>
        </h1>
        <p className="intro__motto">Go deeper, not wider.</p>

        <p className="intro__lead">
          Un atlas de conocimiento con forma de cerebro. En lugar de un feed que nunca termina, un panal de áreas
          que se encienden a medida que las trabajas: teoría, práctica y tus propias palabras.
        </p>

        <ol className="intro__rules">
          <li>
            <span className="intro__num">I</span>
            <div>
              <b>Un nodo, no una sucesión.</b>
              <p>Eliges un área y te quedas en ella hasta que algo tuyo cambia.</p>
            </div>
          </li>
          <li>
            <span className="intro__num">II</span>
            <div>
              <b>Escribe antes de seguir.</b>
              <p>Los ejercicios no tienen opciones: tienen una hoja en blanco y un mínimo de palabras.</p>
            </div>
          </li>
          <li>
            <span className="intro__num">III</span>
            <div>
              <b>Conecta, no acumules.</b>
              <p>Una idea suelta se olvida; una idea tejida con otra se queda.</p>
            </div>
          </li>
        </ol>

        <button className="btn btn--primary intro__cta" onClick={() => markIntroSeen()}>
          Abrir el atlas
        </button>

        <p className="intro__foot">
          Todo se guarda en este dispositivo. Sin cuentas, sin servidor, sin algoritmo.
        </p>
      </div>
      <div className="intro__honey" aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => (
          <span key={i} style={{ animationDelay: `${i * 70}ms` }} />
        ))}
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
