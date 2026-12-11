import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { NODE_BY_ID, getNode } from '../../content/nodes'
import { THEME_BY_ID } from '../../content/taxonomy'
import { buildFeed, cardNode, masteryOf, statsOf, type FeedCard } from '../../lib/derive'
import {
  addContribution,
  addSynapse,
  getState,
  rationLeft,
  registerCardView,
  useBrain,
  type State,
} from '../../lib/store'
import { countWords } from '../../lib/format'
import { navigate } from '../../lib/router'
import { practiceStepId } from '../../lib/path'
import { inkVar } from '../../lib/inks'
import { Honey, IconArrowRight, IconCheck } from '../../components/Icons'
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
    <section className="feedpage" aria-label="Today">
      <div className="feedscroll" ref={scrollRef}>
        {visible.map((card, index) => (
          <FeedCardView
            key={card.id}
            card={card}
            index={index}
            active={index === active}
            onNext={next}
            registerRef={(el) => {
              itemRefs.current[index] = el
            }}
          />
        ))}

        {showGate && (
          <GateCard state={state} stats={stats} empty={cards.length === 0} used={state.feed.cardsSeenToday} />
        )}
      </div>
    </section>
  )
}

function FeedCardView({
  card,
  index,
  active,
  onNext,
  registerRef,
}: {
  card: FeedCard
  index: number
  active: boolean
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
    card.kind === 'claim' ? 'Claim' : card.kind === 'question' ? 'Question' : card.kind === 'drill' ? 'Practice' : 'Connection'

  return (
    <article
      className={`feedcard${active ? ' is-active' : ''}`}
      data-index={index}
      style={{ '--theme': inkVar(theme.id) } as React.CSSProperties}
      ref={registerRef}
      aria-label={`${kindLabel}: ${node.title}`}
    >
      <header className="feedcard__top">
        <div className="feedcard__topl">
          <span className="themebar">
            <span className="themebar__dot" />
            <span className="themebar__name">{theme.name}</span>
          </span>
          <span className="feedcard__sep">·</span>
          <span className="feedcard__sub">{subtheme?.name}</span>
        </div>
        <span className="feedcard__kind">{kindLabel}</span>
      </header>

      <div className="feedcard__body">
        {card.kind === 'claim' && (
          <>
            <h2 className="feedcard__claim">{node.claim}</h2>
            <p className="feedcard__support">{node.thesis}</p>
            <p className="feedcard__context">
              {node.units[0]?.paragraphs[0]?.slice(0, 220)}
              {(node.units[0]?.paragraphs[0]?.length ?? 0) > 220 ? '…' : ''}
            </p>
            <div className="feedcard__note">
              <p>{node.question}</p>
            </div>
          </>
        )}

        {card.kind === 'question' && (
          <>
            <h2 className="feedcard__claim">{node.question}</h2>
            <CardComposer card={card} nodeId={node.id} minWords={12} cta="Save to the node" />
          </>
        )}

        {card.kind === 'drill' && (
          <>
            <h2 className="feedcard__claim">{card.exercise.prompt}</h2>
            <p className="feedcard__support">{card.exercise.title}</p>
            <CardComposer card={card} nodeId={node.id} minWords={12} cta="Save a first line" />
            <button
              className="feedcard__openin"
              onClick={() =>
                navigate({
                  name: 'node',
                  id: node.id,
                  step: practiceStepId(card.exercise.id),
                })
              }
            >
              Do the full practice <IconArrowRight size={15} />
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
              cta="Weave this connection"
              prompt="What mechanism, example or tension joins them?"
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
            {node.title}
            <span> · {node.minutes}′</span>
          </button>
        </div>
        <div className="feedcard__actions">
          <button className="btn btn--primary btn--sm" onClick={onNext}>
            Next <IconArrowRight size={15} />
          </button>
        </div>
      </footer>
    </article>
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
        <span className="cardcomposer__saved">
          <IconCheck size={16} /> {sync ? 'Connection woven' : 'Saved'} · {saved.text.split(/\s+/).length} words
        </span>
        <p>{saved.text}</p>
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
        placeholder={sync ? 'The mechanism that joins them, in your words…' : 'One or two sentences of your own…'}
        aria-label="Your answer"
      />
      <div className="cardcomposer__foot">
        <span className={`wordcount${ready ? ' is-ready' : ''}`} aria-live="polite">
          {words} / {minWords}
        </span>
        <button
          className="btn btn--primary btn--sm"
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
}: {
  state: State
  stats: ReturnType<typeof statsOf>
  empty: boolean
  used: number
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
      <div className="feedcard__body gate">
        <h2 className="gate__title">{empty ? 'No cards left.' : 'Today’s ration is complete.'}</h2>
        <p className="gate__lead">Going deeper into a node refills cards: read, write, connect.</p>

        <div className="gate__stats">
          <div>
            <b>{used}</b>
            <span>{used === 1 ? 'card today' : 'cards today'}</span>
          </div>
          <div>
            <b>{stats.words}</b>
            <span>{stats.words === 1 ? 'word of yours' : 'words of yours'}</span>
          </div>
          <div>
            <b>{stats.synapses}</b>
            <span>{stats.synapses === 1 ? 'connection' : 'connections'}</span>
          </div>
        </div>

        {suggestions.length > 0 && (
          <div className="gate__suggest">
            <div className="gate__suggestlist">
              {suggestions.map((node) => (
                <button
                  key={node.id}
                  className="gate__suggestitem"
                  style={{ '--theme': inkVar(node.theme) } as React.CSSProperties}
                  onClick={() => navigate({ name: 'node', id: node.id })}
                >
                  <span className="themebar__name">{THEME_BY_ID[node.theme].name}</span>
                  <b>{node.title}</b>
                  <Honey level={masteryOf(state, node)} />
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="gate__actions">
          <button className="btn btn--primary" onClick={() => navigate({ name: 'map' })}>
            Go to the atlas
          </button>
          <button className="btn btn--ghost" onClick={() => navigate({ name: 'progress' })}>
            View progress
          </button>
        </div>
      </div>
    </article>
  )
}
