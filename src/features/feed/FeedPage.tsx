import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { NODE_BY_ID, getNode } from '../../content/nodes'
import { THEME_BY_ID, tint } from '../../content/taxonomy'
import { buildFeed, cardNode, masteryOf, statsOf, type FeedCard } from '../../lib/derive'
import {
  DAILY_RATION,
  addContribution,
  addSynapse,
  getState,
  rationLeft,
  registerCardView,
  useBrain,
  type State,
} from '../../lib/store'
import { countWords, formatDay } from '../../lib/format'
import { navigate } from '../../lib/router'
import { HexMark, Honey, IconArrowRight } from '../../components/Icons'
import '../../styles/feed.css'

export function FeedPage() {
  const state = useBrain()
  const [cards] = useState<FeedCard[]>(() => buildFeed(getState()))
  const scrollRef = useRef<HTMLDivElement>(null)
  const itemRefs = useRef<Array<HTMLDivElement | null>>([])
  const [active, setActive] = useState(0)
  const left = rationLeft(state)
  const stats = statsOf(state)

  useEffect(() => {
    const root = scrollRef.current
    if (!root) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
            const idx = Number((entry.target as HTMLElement).dataset.index)
            if (!Number.isNaN(idx) && idx >= 0) setActive(idx)
          }
        }
      },
      { root, threshold: [0.55] },
    )
    itemRefs.current.forEach((el) => el && observer.observe(el))
    return () => observer.disconnect()
  }, [left > 0, cards.length])

  const visible = useMemo(() => {
    if (left > 0) return cards
    return cards.slice(0, Math.max(1, active + 1))
  }, [cards, left, active])

  const activeCardId = visible[active]?.id
  useEffect(() => {
    if (activeCardId) registerCardView(activeCardId)
  }, [activeCardId])

  const next = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    el.scrollBy({ top: el.clientHeight, behavior: 'smooth' })
  }, [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      if (target && (target.tagName === 'TEXTAREA' || target.tagName === 'INPUT')) return
      if (event.key === 'ArrowDown' || event.key === 'PageDown' || event.key === ' ') {
        event.preventDefault()
        next()
      }
      if (event.key === 'ArrowUp' || event.key === 'PageUp') {
        event.preventDefault()
        itemRefs.current[Math.max(0, active - 1)]?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active, next])

  const exhausted = left <= 0 || cards.length === 0
  const showGate = exhausted || active >= cards.length - 1

  return (
    <section className="feedpage" aria-label="Ritmo">
      <div className="feedscroll" ref={scrollRef}>
        {visible.map((card, index) => (
          <FeedCardView
            key={card.id}
            card={card}
            index={index}
            active={index === active}
            rationLeft={left}
            rationUsed={state.feed.cardsSeenToday}
            rationRefills={state.feed.repuestosToday}
            onNext={next}
            registerRef={(el) => {
              itemRefs.current[index] = el
            }}
          />
        ))}

        {showGate && (
          <GateCard
            state={state}
            stats={stats}
            empty={cards.length === 0}
            used={state.feed.cardsSeenToday}
            refills={state.feed.repuestosToday}
          />
        )}
      </div>
    </section>
  )
}

function FeedCardView({
  card,
  index,
  active,
  rationLeft: left,
  rationUsed,
  rationRefills,
  onNext,
  registerRef,
}: {
  card: FeedCard
  index: number
  active: boolean
  rationLeft: number
  rationUsed: number
  rationRefills: number
  onNext: () => void
  registerRef: (el: HTMLDivElement | null) => void
}) {
  const state = useBrain()
  const node = cardNode(card)
  if (!node) return null
  const theme = THEME_BY_ID[node.theme]
  const subtheme = theme.subthemes.find((s) => s.id === node.subtheme)
  const level = masteryOf(state, node)

  const kindLabel =
    card.kind === 'claim' ? 'Afirmación' : card.kind === 'question' ? 'Pregunta' : card.kind === 'drill' ? 'Práctica' : 'Conexión'

  return (
    <article
      className={`feedcard${active ? ' is-active' : ''}`}
      data-index={index}
      style={
        {
          '--theme': theme.color,
          '--theme-soft': tint(theme.color, 0.07),
        } as React.CSSProperties
      }
      ref={registerRef}
      aria-label={`${kindLabel}: ${node.title}`}
    >
      <div className="feedcard__honey" aria-hidden="true" />

      <header className="feedcard__top">
        <div className="feedcard__topl">
          <span className="themebar">
            <span className="themebar__dot" />
            <span className="themebar__name">{theme.name}</span>
          </span>
          <span className="feedcard__sep">/</span>
          <span className="feedcard__sub">{subtheme?.name}</span>
        </div>
        <div className="feedcard__ratio">
          <div>
            <span className="tiny">
              {formatDay(new Date().toISOString())} · tarjeta {index + 1}
            </span>
            <div className="feedcard__rationnote">Deslizar gasta · profundizar repone</div>
          </div>
          <Ration left={left} used={rationUsed} refills={rationRefills} />
        </div>
      </header>

      <div className="feedcard__body">
        <span className="feedcard__kind">{kindLabel} · {String(index + 1).padStart(2, '0')}</span>

        {card.kind === 'claim' && (
          <>
            <h2 className="feedcard__claim">{node.claim}</h2>
            <p className="feedcard__support">{node.thesis}</p>
            <p className="feedcard__context">
              {node.units[0]?.paragraphs[0]?.slice(0, 220)}
              {(node.units[0]?.paragraphs[0]?.length ?? 0) > 220 ? '…' : ''}
            </p>
            <div className="feedcard__note">
              <span className="eyebrow">Para pensarlo</span>
              <p>{node.question}</p>
            </div>
          </>
        )}

        {card.kind === 'question' && (
          <>
            <h2 className="feedcard__claim feedcard__claim--question">{node.question}</h2>
            <p className="feedcard__support">
              No hay opciones. Una o dos frases propias valen más que diez titulares. Lo que escribas queda en el
              nodo «{node.title}».
            </p>
            <CardComposer card={card} nodeId={node.id} minWords={12} cta="Guardar en el nodo" />
          </>
        )}

        {card.kind === 'drill' && (
          <>
            <h2 className="feedcard__claim feedcard__claim--drill">{card.exercise.prompt}</h2>
            <p className="feedcard__support">
              Práctica «{card.exercise.title}». Escribe la primera línea aquí y hazla completa dentro del nodo.
            </p>
            <CardComposer card={card} nodeId={node.id} minWords={12} cta="Guardar primera línea" />
            <button
              className="feedcard__openin"
              onClick={() => navigate({ name: 'node', id: node.id })}
            >
              Hacer la práctica completa <IconArrowRight size={13} />
            </button>
          </>
        )}

        {card.kind === 'link' && (
          <>
            <div className="feedcard__linktitles">
              <span>{node.title}</span>
              <span className="feedcard__linkx">↔</span>
              <span>{NODE_BY_ID.get(card.otherId)?.title}</span>
            </div>
            <p className="feedcard__linkwhy">{card.why}</p>
            <CardComposer
              card={card}
              nodeId={node.id}
              minWords={12}
              cta="Tejer esta sinapsis"
              prompt="¿Qué mecanismo, ejemplo o tensión los une para ti?"
              sync
              otherId={card.otherId}
            />
          </>
        )}
      </div>

      <footer className="feedcard__foot">
        <div className="feedcard__nodeinfo">
          <Honey level={level} />
          <button className="feedcard__nodetitle" onClick={() => navigate({ name: 'node', id: node.id })}>
            {node.title} <span>· {node.minutes}′</span>
          </button>
        </div>
        <div className="feedcard__actions">
          <button className="btn btn--ghost btn--sm" onClick={() => navigate({ name: 'node', id: node.id })}>
            Abrir nodo
          </button>
          <button className="btn btn--primary btn--sm" onClick={onNext}>
            Siguiente <IconArrowRight size={12} />
          </button>
        </div>
      </footer>

    </article>
  )
}

function Ration({ left, used, refills }: { left: number; used: number; refills: number }) {
  const filled = Math.max(0, Math.min(12, left))
  return (
    <div className="ration" title={`${left} tarjetas disponibles · ${used} vistas hoy · ${refills} repuestas`}>
      <span className="ration__cells">
        {Array.from({ length: 12 }, (_, i) => (
          <svg key={i} viewBox="0 0 10 12" data-on={i < filled}>
            <path d="M5 .8 9.4 3.4v5.2L5 11.2.6 8.6V3.4Z" />
          </svg>
        ))}
      </span>
      <span className="ration__num">{left}</span>
    </div>
  )
}

function CardComposer({
  card,
  nodeId,
  minWords,
  cta,
  prompt,
  sync,
  otherId,
}: {
  card: FeedCard
  nodeId: string
  minWords: number
  cta: string
  prompt?: string
  sync?: boolean
  otherId?: string
}) {
  const state = useBrain()
  const saved = state.contributions.find((c) => c.cardId === card.id)
  const [text, setText] = useState('')
  const words = countWords(text)
  const ready = words >= minWords

  if (saved) {
    return (
      <div className="cardcomposer cardcomposer--saved">
        <span className="eyebrow">
          {sync ? 'Sinapsis tejida' : 'Guardado en el nodo'} · {saved.text.split(/\s+/).length} palabras
        </span>
        <p>{saved.text}</p>
        <span className="tiny">Puedes seguir dentro del nodo cuando quieras.</span>
      </div>
    )
  }

  return (
    <div className="cardcomposer">
      {prompt && <span className="cardcomposer__prompt">{prompt}</span>}
      <textarea
        value={text}
        onChange={(event) => setText(event.target.value)}
        rows={3}
        placeholder={sync ? 'El mecanismo que los une, en tus palabras…' : 'Escribe una o dos frases propias…'}
        aria-label="Tu respuesta"
      />
      <div className="cardcomposer__foot">
        <span className={`wordcount${ready ? ' is-ready' : ''}`}>
          {words} / {minWords}
        </span>
        <button
          className="btn btn--carmine btn--sm"
          disabled={!ready}
          onClick={() => {
            addContribution(nodeId, text, 'card', card.id)
            if (sync && otherId) addSynapse(nodeId, otherId, text)
          }}
        >
          {cta}
        </button>
      </div>
    </div>
  )
}

function GateCard({
  state,
  stats,
  empty,
  used,
  refills,
}: {
  state: State
  stats: ReturnType<typeof statsOf>
  empty: boolean
  used: number
  refills: number
}) {
  const suggestions = useMemo(() => {
    const started = Object.entries(state.nodes)
      .filter(([, p]) => p.openedAt)
      .map(([id]) => id)
    const pool = started.length ? started : state.constellation
    return pool
      .map((id) => getNode(id))
      .filter((n): n is NonNullable<typeof n> => Boolean(n))
      .slice(0, 3)
  }, [state.nodes, state.constellation])

  return (
    <article className="feedcard feedcard--gate" data-index={-1}>
      <header className="feedcard__top">
        <span className="eyebrow">Cierre de jornada</span>
        <span className="tiny">Sin algoritmo · sin fondo infinito</span>
      </header>

      <div className="feedcard__body gate">
        <div className="gate__mark">
          <HexMark size={46} />
        </div>
        <h2 className="gate__title">
          {empty ? 'No hay tarjetas para esta selección.' : 'La ración se acabó. El atlas no.'}
        </h2>
        <p className="gate__lead">
          {empty
            ? 'Tu constelación o el filtro de temas no tienen tarjetas disponibles. Prueba a abrir el atlas completo o a añadir nodos.'
            : 'El ritmo se cierra por hoy para que el conocimiento no se vuelva ruido. Profundizar dentro de un nodo es lo que repone tarjetas: leer, escribir, conectar.'}
        </p>

        <div className="gate__stats">
          <div>
            <b>{used}</b>
            <span>{used === 1 ? 'tarjeta hoy' : 'tarjetas hoy'}</span>
          </div>
          <div>
            <b>{refills}</b>
            <span>{refills === 1 ? 'repuesta por profundidad' : 'repuestas por profundidad'}</span>
          </div>
          <div>
            <b>{stats.words}</b>
            <span>{stats.words === 1 ? 'palabra tuya' : 'palabras tuyas'}</span>
          </div>
        </div>

        {suggestions.length > 0 && (
          <div className="gate__suggest">
            <span className="eyebrow">Sigue dentro de un nodo</span>
            <div className="gate__suggestlist">
              {suggestions.map((node) => (
                <button
                  key={node.id}
                  className="gate__suggestitem"
                  style={{ '--theme': THEME_BY_ID[node.theme].color } as React.CSSProperties}
                  onClick={() => navigate({ name: 'node', id: node.id })}
                >
                  <span className="tiny">{THEME_BY_ID[node.theme].name}</span>
                  <b>{node.title}</b>
                  <span className="gate__suggestmeta">
                    <Honey level={masteryOf(state, node)} />
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="gate__actions">
          <button className="btn btn--primary" onClick={() => navigate({ name: 'map' })}>
            Volver al atlas
          </button>
          <button className="btn btn--ghost" onClick={() => navigate({ name: 'you' })}>
            Ver tu cerebro
          </button>
        </div>

        <p className="gate__foot">
          Mañana vuelve la ración de {DAILY_RATION} tarjetas. La escritura de hoy no se va a ninguna parte: queda
          en tu cerebro local.
        </p>
      </div>
    </article>
  )
}
