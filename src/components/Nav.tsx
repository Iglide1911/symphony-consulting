import { useEffect, useRef, useState } from 'react'
import mark from '../assets/symphony-mark.png'
import { Link, PATHS, type Page } from '../lib/router'
import { Close, Menu } from './Icons'

const CTA_TARGET: Record<Page, string> = { home: '#partner', investors: '#thesis', founders: '#apply' }

export function Brand({ page }: { page: Page }) {
  const inner = (
    <>
      <img src={mark} alt="" />
      <b>
        Symphony<span>Consultancy</span>
      </b>
    </>
  )
  return page === 'home' ? (
    <a className="brand" href="#top" aria-label="Symphony Consultancy home">{inner}</a>
  ) : (
    <Link className="brand" to={PATHS.home} aria-label="Symphony Consultancy home">{inner}</Link>
  )
}

export default function Nav({ page }: { page: Page }) {
  const [hidden, setHidden] = useState(false)
  const [menu, setMenu] = useState(false)
  const last = useRef(0)

  // Slide away when scrolling down, come back when scrolling up.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      const d = y - last.current
      if (Math.abs(d) < 8) return
      last.current = y
      setHidden(d > 0 && y > 160)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setMenu(false), [page])

  const cta = CTA_TARGET[page]
  const close = () => setMenu(false)

  return (
    <header className={hidden && !menu ? 'nav nav-hide' : 'nav'}>
      <div className="wrap nav-in">
        <Brand page={page} />
        <nav className="links" aria-label="Primary">
          <Link className={page === 'investors' ? 'l cur' : 'l'} to={PATHS.investors} aria-current={page === 'investors' ? 'page' : undefined}>
            For Investors
          </Link>
          <Link className={page === 'founders' ? 'l cur' : 'l'} to={PATHS.founders} aria-current={page === 'founders' ? 'page' : undefined}>
            For Founders
          </Link>
          <a className="l" href="#sectors">Sectors</a>
          <a className="l" href="#leadership">Leadership</a>
          <a className="btn btn-p" href={cta} style={{ minHeight: 44, padding: '0 20px' }}>
            Partner With Us
          </a>
        </nav>
        <button className="burger" type="button" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} onClick={() => setMenu(!menu)}>
          {menu ? <Close /> : <Menu />}
        </button>
      </div>
      {menu && (
        <div className="mnav">
          {page !== 'home' && <Link to={PATHS.home}>Home</Link>}
          <Link to={PATHS.investors}>For Investors</Link>
          <Link to={PATHS.founders}>For Founders</Link>
          <a href="#sectors" onClick={close}>Sectors</a>
          <a href="#leadership" onClick={close}>Leadership</a>
          <a className="go" href={cta} onClick={close}>Partner With Us</a>
        </div>
      )}
    </header>
  )
}
