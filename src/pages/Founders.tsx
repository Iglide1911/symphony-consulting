import { useState, type FormEvent, type ReactNode } from 'react'
import { EMAIL, sendForm } from '../lib/contact'
import { Bars, Check, Gear, Megaphone } from '../components/Icons'
import { Done, Leadership, Sectors, WhatsAppLine } from '../components/Shared'

const PILLARS: { n: string; icon: ReactNode; title: string; items: string[] }[] = [
  {
    n: '01',
    icon: <Megaphone />,
    title: 'Brand & Demand Engine',
    items: [
      'Brand development, identity & market positioning',
      'Full-funnel marketing: SEO, Google Ads, Meta Ads, YouTube',
      'Growth blueprints, benchmarking & market entry',
    ],
  },
  {
    n: '02',
    icon: <Gear />,
    title: 'Operational & Tech Backbone',
    items: [
      'Supply chain management & vendor network optimization',
      'Back-office infrastructure, CRM setup & compliance',
      'Tech & fintech advisory: MVP scaling, risk modeling, integrations',
    ],
  },
  {
    n: '03',
    icon: <Bars />,
    title: 'Capital & Investor Readiness',
    items: [
      'Investor-grade financial models, unit economics & 3-year forecasts',
      'Pitch narrative & due-diligence data room',
      'VC, angel & family office introductions, CEO roundtables, deal closure',
    ],
  },
]

const ROADMAP = [
  { n: '01', when: 'Weeks 1–2', title: 'Discovery & Bottleneck Audit', text: 'Deep-dive on market fit, operational friction, unit economics and capital goals.' },
  { n: '02', when: 'Weeks 3–5', title: 'Custom Engine Deployment', text: 'Tailored rollout across brand, SEO, SCM, CRM, financial modeling and fundraising prep.' },
  { n: '03', when: 'Ongoing', title: 'Execution & Metric Tracking', text: 'Hands-on implementation with weekly KPI tracking, adjusting as traction builds.' },
  { n: '04', when: 'Through Close', title: 'Flow State & Capital Close', text: 'Growth systems in place, with curated investor introductions through term-sheet close.' },
]

const BARS = Array.from({ length: 26 }, (_, i) => ({
  height: `${30 + ((i * 37) % 70)}%`,
  animationDelay: `${(-((i * 0.17) % 1.4)).toFixed(2)}s`,
  opacity: 0.4 + (i % 5) * 0.14,
}))

function ApplicationForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    setStatus('sending')
    try {
      await sendForm(`New Founder Application from ${f.get('name')} — Symphony Consultancy`, {
        name: String(f.get('name') || ''),
        email: String(f.get('email') || ''),
        company: String(f.get('company') || ''),
        mobile: String(f.get('mobile') || ''),
        challenge: String(f.get('challenge') || ''),
      })
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return <Done title="You're in the flow." text="Your application is on its way. Expect a personal reply within 48 hours." onReset={() => setStatus('idle')} />
  }

  return (
    <form className="form" onSubmit={submit}>
      <div className="row2">
        <div className="fld"><label htmlFor="f-name">Full name</label><input id="f-name" name="name" placeholder="Your name" required /></div>
        <div className="fld"><label htmlFor="f-mail">Work email</label><input id="f-mail" type="email" name="email" placeholder="you@startup.com" required /></div>
      </div>
      <div className="row2">
        <div className="fld"><label htmlFor="f-co">Company / startup name</label><input id="f-co" name="company" placeholder="Your startup" required /></div>
        <div className="fld"><label htmlFor="f-tel">Mobile number</label><input id="f-tel" type="tel" name="mobile" placeholder="+91 98765 43210" required /></div>
      </div>
      <div className="fld">
        <label htmlFor="f-ch">Biggest challenge right now</label>
        <textarea id="f-ch" name="challenge" placeholder="Fundraising, Brand & SEO, SCM / Ops, or Market Entry?" required />
      </div>
      <p className="deckline">
        <b>Have a pitch deck or business plan?</b>Email it directly to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </p>
      {status === 'error' && <p className="form-err">Something went wrong sending your application. Please try again, or WhatsApp us directly.</p>}
      <button className="btn btn-p" type="submit" disabled={status === 'sending'} style={{ width: '100%' }}>
        {status === 'sending' ? 'Sending…' : <>Join Symphony — Submit Application <span className="arrow" aria-hidden="true">→</span></>}
      </button>
    </form>
  )
}

export default function Founders() {
  return (
    <>
      <section className="hero" id="top">
        <div className="grid-bg" aria-hidden="true" />
        <div className="glow" aria-hidden="true" />
        <div className="wrap">
          <span className="eyebrow" style={{ animation: 'fade 1s both' }}>For Founders</span>
          <h1 className="disp h1">
            <span className="ln"><span>We build startups</span></span>
            <span className="ln"><span>that <span className="hl">win.</span></span></span>
          </h1>
          <div className="hero-row">
            <div>
              <p className="lead">You own the product vision. We embed as your execution partner across Brand, Growth, Supply Chain and Capital.</p>
              <div className="ctas">
                <a className="btn btn-p" href="#apply">Apply to Work With Symphony <span className="arrow" aria-hidden="true">→</span></a>
                <a className="btn btn-g" href="#pillars">How We Help</a>
              </div>
            </div>
            <div className="score" role="img" aria-label="Four notes rising through the stages Audit, Deploy, Execute and Close">
              <div className="fun-h"><span>Your Execution Score</span><span className="live">In motion</span></div>
              <svg viewBox="0 0 520 250" aria-hidden="true">
                <g className="staff">
                  {[50, 85, 120, 155, 190].map((y) => <line key={y} x1="10" y1={y} x2="510" y2={y} />)}
                </g>
                <path className="path" d="M75 190 C 120 190, 140 145, 195 145 S 270 100, 320 100 S 400 55, 445 55" />
                <g fill="currentColor" stroke="currentColor" strokeWidth="2">
                  {[[75, 190], [195, 145], [320, 100], [445, 55]].map(([x, y]) => (
                    <g className="note" key={x}><circle cx={x} cy={y} r="11" /><line x1={x + 11} y1={y} x2={x + 11} y2={y - 48} /></g>
                  ))}
                </g>
                {[['Audit', 75], ['Deploy', 195], ['Execute', 320], ['Close', 445]].map(([t, x]) => (
                  <text key={t} className="nlabel" x={x} y="232" textAnchor="middle">{t}</text>
                ))}
              </svg>
              <div className="eq" aria-hidden="true">
                {BARS.map((b, i) => <i key={i} style={b} />)}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec sec-alt" id="pillars">
        <div className="wrap">
          <div className="sec-head rv">
            <span className="eyebrow">Venture-Readiness Pillars</span>
            <h2 className="disp h2">Three pillars.<br />One <span className="hl">operating partner.</span></h2>
          </div>
          <div className="pillars">
            {PILLARS.map((p) => (
              <article className="pillar rv" key={p.n}>
                <span className="big" aria-hidden="true">{p.n}</span>
                <span className="ico">{p.icon}</span>
                <span className="k">Pillar {p.n}</span>
                <h3>{p.title}</h3>
                <ul>{p.items.map((it) => <li key={it}><Check />{it}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" id="roadmap">
        <div className="wrap">
          <div className="sec-head rv">
            <span className="eyebrow">Execution Roadmap</span>
            <h2 className="disp h2">No generic advice.<br /><span className="hl">Pure execution.</span></h2>
          </div>
          <div className="track" aria-hidden="true"><div className="track-fill" /></div>
          <div className="steps">
            {ROADMAP.map((s) => (
              <div className="step rv" key={s.n}>
                <span className="dot" aria-hidden="true" />
                <div className="sn" aria-hidden="true">{s.n}</div>
                <span className="when">{s.when}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Sectors eyebrow="Focus" moreHref="#apply" moreSub="Tell us about your sector" alt />
      <Leadership />

      <section className="sec" id="apply" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="cta-box rv">
            <div className="cta-l">
              <span className="orb" aria-hidden="true" />
              <span className="eyebrow">Apply</span>
              <h2 className="disp h2">Ready to enter<br />the <span className="hl">flow state?</span></h2>
              <p className="lead" style={{ marginTop: 20 }}>We take on a limited number of startups at a time. Tell us where you are.</p>
              <WhatsAppLine page="founders" />
            </div>
            <ApplicationForm />
          </div>
        </div>
      </section>
    </>
  )
}
