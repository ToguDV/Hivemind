import { useEffect, useState } from 'react'

export type Route =
  | { name: 'map' }
  | { name: 'feed' }
  | { name: 'you' }
  | { name: 'node'; id: string }

export function parseHash(hash: string): Route {
  const clean = hash.replace(/^#\/?/, '').replace(/\/$/, '')
  if (!clean) return { name: 'map' }
  const [head, ...rest] = clean.split('/')
  if (head === 'feed' || head === 'ritmo') return { name: 'feed' }
  if (head === 'tu' || head === 'you') return { name: 'you' }
  if ((head === 'nodo' || head === 'node') && rest.length) {
    return { name: 'node', id: decodeURIComponent(rest.join('/')) }
  }
  return { name: 'map' }
}

export function routeHref(route: Route): string {
  switch (route.name) {
    case 'feed':
      return '#/ritmo'
    case 'you':
      return '#/tu'
    case 'node':
      return `#/nodo/${encodeURIComponent(route.id)}`
    default:
      return '#/'
  }
}

export function navigate(route: Route | string) {
  const href = typeof route === 'string' ? route : routeHref(route)
  if (window.location.hash === href) return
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
