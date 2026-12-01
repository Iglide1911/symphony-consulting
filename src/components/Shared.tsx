import type { ReactNode } from 'react'
import ridima from '../assets/ridima-jaiswal.jpg'
import { whatsappLink } from '../lib/contact'
import { RIDIMA_SOCIALS, SocialIcons } from './Social'
import type { Page } from '../lib/router'
import { Bag, Bolt, Building, Card, Chat, ChatPlain, Hanger, Info, Monitor, Plus, Store } from './Icons'

/* ---------- Sectors ---------- */

const SECTORS: { n: string; icon: ReactNode; name: string; sub: string; core: boolean }[] = [
  { n: '01', icon: <Card />, name: 'Fintech', sub: 'Payments & Lending', core: true },
  { n: '02', icon: <Bag />, name: 'E-Commerce', sub: 'D2C & Marketplaces', core: true },
  { n: '03', icon: <Bolt />, name: 'Quick Commerce', sub: 'Rapid Delivery & Dark Stores', core: true },
  { n: '04', icon: <Hanger />, name: 'Fashion Brand', sub: 'Apparel & Lifestyle', core: true },
  { n: '05', icon: <Monitor />, name: 'Tech', sub: 'B2B & Enterprise', core: true },
  { n: '06', icon: <Building />, name: 'Real Estate', sub: 'Property & PropTech', core: false },
  { n: '07', icon: <Store />, name: 'Consumer Businesses', sub: 'Customer-facing brands & services', core: false },
]

export function Sectors({ eyebrow, moreHref, moreSub, alt }: { eyebrow: string; moreHref: string; moreSub: string; alt?: boolean }) {
  return (
    <section className={alt ? 'sec sec-alt' : 'sec'} id="sectors">
      <div className="wrap">
        <div className="sx-grid">
          <div className="sx-intro rv">
            <span className="eyebrow">{eyebrow}</span>
            <h2 className="disp h2">
              Sectors we
              <br />
              back &amp; build.
            </h2>
            <p className="lead">Sector-agnostic by design — strongest where we've built before.</p>
            <p className="scope">
              <Info />
              <span>We work with startups in every sector except medical and legal.</span>
            </p>
          </div>
          <div className="srows">
            {SECTORS.map((s) => (
              <div className="srow rv" key={s.n}>
                <span className="n">{s.n}</span>
                <span className="ico">{s.icon}</span>
                <span>
                  <b>{s.name}</b>
                  <small>{s.sub}</small>
                </span>
                <span className={s.core ? 'badge' : 'badge also'}>{s.core ? 'Core' : 'Also'}</span>
              </div>
            ))}
            <a className="srow more rv" href={moreHref}>
              <span className="n">+</span>
              <span className="ico"><Plus /></span>
              <span>
                <b>And more</b>
                <small>{moreSub}</small>
              </span>
              <span className="badge also">Ask us</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- Founder spotlight ---------- */

export function Leadership({ alt }: { alt?: boolean }) {
  return (
    <section className={alt ? 'sec sec-alt' : 'sec'} id="leadership">
      <div className="wrap">
        <div className="sec-head rv">
          <span className="eyebrow">Leadership</span>
          <h2 className="disp h2">
            The vision
            <br />
            behind <span className="hl">Symphony.</span>
          </h2>
        </div>
        <article className="spot rv">
          <div className="photo">
            <img src={ridima} alt="Ridima Jaiswal, Founder and CEO of Symphony Consultancy" loading="lazy" />
          </div>
          <div className="spot-b">
            <span className="role">Founder &amp; CEO</span>
            <h3>Ridima Jaiswal</h3>
            <p>
              Ridima Jaiswal is the driving force behind Symphony Consultancy — a strategist, operator, and entrepreneur who built the firm on a
              single conviction: startups deserve more than advice. They deserve a partner who executes.
            </p>
            <p>
              With deep expertise spanning business development, fundraising, and digital growth, Ridima has guided founders across fintech,
              e-commerce, quick commerce, and fashion — transforming early-stage chaos into scalable, investor-ready momentum.
            </p>
            <div className="tags">
              {['BD Strategy', 'Fundraising', 'Growth', 'Founder Coaching'].map((t) => (
                <span className="tag" key={t}>{t}</span>
              ))}
            </div>
            <blockquote className="spot-q">
              “I started Symphony because I'd seen too many great founders fail not from lack of ideas — but lack of execution partners. We exist
              to close that gap.”
              <cite>— Ridima Jaiswal</cite>
            </blockquote>
            <SocialIcons links={RIDIMA_SOCIALS} owner="Ridima Jaiswal" label="Connect with Ridima" />
          </div>
        </article>
      </div>
    </section>
  )
}

/* ---------- WhatsApp ---------- */

const WA_MESSAGE: Record<Page, string> = {
  home: "Hi Team Symphony, I'd like to connect.",
  investors: "Hi Team Symphony, I'm an investor and would like to discuss deal flow.",
  founders: "Hi Team Symphony, I'm a founder and would like to apply.",
}

export function waFor(page: Page) {
  return whatsappLink(WA_MESSAGE[page])
}

export function WhatsAppButton({ page }: { page: Page }) {
  return (
    <div className="wa-dock">
      <a className="wa" href={waFor(page)} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp us">
        <Chat size={22} />
        <span className="wa-t">WhatsApp us</span>
      </a>
    </div>
  )
}

export function WhatsAppLine({ page }: { page: Page }) {
  return (
    <ul className="contact-list">
      <li>
        <a href={waFor(page)} target="_blank" rel="noopener noreferrer">
          <span className="ico"><ChatPlain /></span>
          Prefer to talk? WhatsApp us
        </a>
      </li>
    </ul>
  )
}

/* ---------- Form success ---------- */

export function Done({ title, text, onReset }: { title: string; text: string; onReset: () => void }) {
  return (
    <div className="done">
      <div className="tick">
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
      </div>
      <h3 className="disp" style={{ fontSize: 30 }}>{title}</h3>
      <p className="lead">{text}</p>
      <button className="btn btn-g" type="button" onClick={onReset}>Send another</button>
    </div>
  )
}
