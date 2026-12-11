import { useEffect, useState } from 'react'

export type Route =
  | { name: 'map' }
  | { name: 'today' }
  | { name: 'progress' }
  /** A lesson is a path: the step travels in the URL so back, reload and
   *  sharing all land on the same place. */
  | { name: 'node'; id: string; step?: string }

export function parseHash(hash: string): Route {
  const clean = hash.replace(/^#\/?/, '').replace(/\/$/, '')
  if (!clean) return { name: 'map' }
  const [head, ...rest] = clean.split('/')
  if (head === 'today') return { name: 'today' }
  if (head === 'progress') return { name: 'progress' }
  if (head === 'node' && rest.length) {
    const [id, ...tail] = rest
    const step = tail.length ? decodeURIComponent(tail.join('/')) : undefined
    return { name: 'node', id: decodeURIComponent(id), step }
  }
  return { name: 'map' }
}

export function routeHref(route: Route): string {
  switch (route.name) {
    case 'today':
      return '#/today'
    case 'progress':
      return '#/progress'
    case 'node':
      return `#/node/${encodeURIComponent(route.id)}${route.step ? `/${encodeURIComponent(route.step)}` : ''}`
    default:
      return '#/'
  }
}

export function navigate(route: Route | string, options?: { replace?: boolean }) {
  const href = typeof route === 'string' ? route : routeHref(route)
  if (window.location.hash === href) return
  if (options?.replace) {
    // Used to normalise a stale step in the URL without adding history noise.
    window.history.replaceState(null, '', href)
    window.dispatchEvent(new HashChangeEvent('hashchange'))
    return
  }
  window.location.hash = href
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash))
  useEffect(() => {
    const onChange = () => setRoute(parseHash(window.location.hash))
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return route
}
