import { useCallback, useEffect, useState } from 'react'
import { BottomNav, Intro, SearchModal, TopBar, useSearchShortcut } from './components/Shell'
import { MapPage } from './features/map/MapPage'
import { NodePage } from './features/node/NodePage'
import { FeedPage } from './features/feed/FeedPage'
import { YouPage } from './features/you/YouPage'
import { rationLeft, useBrain } from './lib/store'
import { getNode } from './content/nodes'
import { useRoute } from './lib/router'

export default function App() {
  const route = useRoute()
  const state = useBrain()
  const [searchOpen, setSearchOpen] = useState(false)
  const openSearch = useCallback(() => setSearchOpen(true), [])
  const closeSearch = useCallback(() => setSearchOpen(false), [])
  useSearchShortcut(openSearch)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
    const title =
      route.name === 'map'
        ? 'Atlas'
        : route.name === 'today'
          ? 'Today'
          : route.name === 'progress'
            ? 'Progress'
            : route.name === 'node'
              ? (getNode(route.id)?.title ?? route.id)
              : 'BrainHive'
    document.title =
      route.name === 'map' ? 'BrainHive — Go deeper, not wider' : `${title} · BrainHive`
  }, [route])

  return (
    <div className={`app${route.name === 'today' || !state.settings.introSeen ? ' app--locked' : ''}`}>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <TopBar route={route} onSearch={openSearch} streak={state.streak.current} ration={rationLeft(state)} />
      <main className="page" id="content">
        {route.name === 'map' && <MapPage />}
        {route.name === 'today' && <FeedPage />}
        {route.name === 'progress' && <YouPage />}
        {route.name === 'node' && <NodePage id={route.id} />}
      </main>
      <BottomNav route={route} />
      {searchOpen && <SearchModal onClose={closeSearch} />}
      {!state.settings.introSeen && <Intro />}
    </div>
  )
}
