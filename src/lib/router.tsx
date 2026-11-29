import { useEffect, useState, type AnchorHTMLAttributes, type MouseEvent } from 'react'

export type Page = 'home' | 'investors' | 'founders'

export const PATHS: Record<Page, string> = { home: '/', investors: '/investors', founders: '/founders' }

export function pageFromPath(path: string): Page {
  const p = path.replace(/\/+$/, '') || '/'
  if (p === '/investors') return 'investors'
  if (p === '/founders') return 'founders'
  return 'home'
}

export function usePage(): Page {
  const [path, setPath] = useState(() => window.location.pathname)
  useEffect(() => {
    const onPop = () => setPath(window.location.pathname)
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])
  return pageFromPath(path)
}

export function navigate(to: string) {
  if (to === window.location.pathname) {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }
  window.history.pushState({}, '', to)
  window.dispatchEvent(new PopStateEvent('popstate'))
  window.scrollTo({ top: 0 })
}

/** Client-side link between pages (no full page reload). */
export function Link({ to, onClick, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { to: string }) {
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e)
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    navigate(to)
  }
  return <a {...rest} href={to} onClick={handle} />
}
