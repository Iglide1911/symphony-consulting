import { useState, type FormEvent } from 'react'
import { sendForm } from '../lib/contact'
import { Bars, Check, Folder, Lock, People, Scale, Search } from '../components/Icons'
import { Done, Leadership, Sectors, WhatsAppLine } from '../components/Shared'

const STEPS = [
  { n: '01', when: 'Filter', title: 'Deep Screening', text: 'Filtering early-stage founders on market depth, execution grit and core unit economics.' },
  { n: '02', when: 'Diagnose', title: 'Operational Audit', text: 'Identifying structural leaks across supply chain, CRM, compliance and customer acquisition.' },
  { n: '03', when: '4–8 Weeks', title: 'Hands-On De-Risking', text: 'Embedding to rebuild financial models, GTM engines and back-office infrastructure.' },
  { n: '04', when: 'Match', title: 'Curated Allocation', text: 'Matching thesis-aligned, diligence-ready startups directly with our VC and Family Office partners.' },
]

const DESK = [
  { icon: <Bars />, title: 'Investor-grade model', text: '3-year forecasts and clean unit economics.' },
  { icon: <Search />, title: 'Operational audit', text: 'Supply chain, CRM, compliance and acquisition — reviewed by operators.' },
  { icon: <Folder />, title: 'Diligence-ready data room', text: 'Organized and complete, ready for your analysts.' },
  { icon: <People />, title: 'Founder context', text: 'Our first-hand view from weeks inside the business.' },
]

const SECTOR_CHIPS = ['Fintech', 'Q-Commerce', 'D2C', 'Fashion', 'B2B Tech', 'Real Estate', 'Consumer', 'Other']

function ThesisForm() {
  const [picked, setPicked] = useState<string[]>([])
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    setStatus('sending')
    try {
      await sendForm(`New Investor Thesis from ${f.get('name')} — Symphony Consultancy`, {
        name: String(f.get('name') || ''),
        organization: String(f.get('organization') || ''),
        email: String(f.get('email') || ''),
        target_sectors: picked.join(', ') || 'Not specified',
        check_size: String(f.get('check_size') || ''),
        stage: String(f.get('stage') || ''),
      })
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return <Done title="Thesis received." text="We'll reach out when a diligence-ready deal matches your criteria." onReset={() => { setPicked([]); setStatus('idle') }} />
  }

  return (
    <form className="form" onSubmit={submit}>
      <div className="row2">
        <div className="fld"><label htmlFor="i-name">Full name</label><input id="i-name" name="name" placeholder="Your name" required /></div>
        <div className="fld"><label htmlFor="i-org">Fund / Family Office</label><input id="i-org" name="organization" placeholder="Organization name" required /></div>
      </div>
      <div className="fld"><label htmlFor="i-mail">Work email</label><input id="i-mail" type="email" name="email" placeholder="name@fund.com" required /></div>
      <div className="fld" role="group" aria-labelledby="i-sec">
        <span className="lab" id="i-sec">Target sectors</span>
        <div className="chips">
          {SECTOR_CHIPS.map((c) => {
            const on = picked.includes(c)
            return (
              <button key={c} className={on ? 'chipb on' : 'chipb'} type="button" aria-pressed={on}
                onClick={() => setPicked(on ? picked.filter((x) => x !== c) : [...picked, c])}>
                <span className="cb" aria-hidden="true">{on && <Check size={10} />}</span>
                {c}
              </button>
            )
          })}
        </div>
      </div>
      <div className="row2">
        <div className="fld">
          <label htmlFor="i-check">Typical check size</label>
          <div className="sel">
            <select id="i-check" name="check_size">
              <option>Under $250K</option><option>$250K–$1M</option><option>$1M–$3M</option><option>$3M+</option>
            </select>
          </div>
        </div>
        <div className="fld">
          <label htmlFor="i-stage">Preferred stage</label>
          <div className="sel">
            <select id="i-stage" name="stage">
              <option>Pre-Seed</option><option>Seed</option><option>Pre-Series A</option><option>Series A+</option>
            </select>
          </div>
        </div>
      </div>
      {status === 'error' && <p className="form-err">Something went wrong sending your details. Please try again, or WhatsApp us directly.</p>}
      <button className="btn btn-p" type="submit" disabled={status === 'sending'} style={{ width: '100%', marginTop: 4 }}>
        {status === 'sending' ? 'Sending…' : <>Request Curated Deal Flow <span className="arrow" aria-hidden="true">→</span></>}
      </button>
    </form>
  )
}

export default function Investors() {
  return (
    <>
      <section className="hero" id="top">
        <div className="grid-bg" aria-hidden="true" />
        <div className="glow" aria-hidden="true" />
        <div className="wrap">
          <span className="eyebrow" style={{ animation: 'fade 1s both' }}>For VCs &amp; Family Offices</span>
          <h1 className="disp h1-m">
            <span className="ln"><span>We de-risk the startup</span></span>
            <span className="ln"><span>before you <span className="hl">write the check.</span></span></span>
          </h1>
          <div className="hero-row">
            <div>
              <p className="lead">Built for Venture Capital funds and Family Offices seeking high-signal, operationally sound early-stage deals in India.</p>
              <div className="ctas">
                <a className="btn btn-p" href="#thesis">Share Your Investment Thesis <span className="arrow" aria-hidden="true">→</span></a>
                <a className="btn btn-g" href="#desk">What You Receive</a>
              </div>
            </div>
            <div className="fun" role="img" aria-label="A funnel narrowing through four stages: Screen, Audit, De-risk and Allocate, ending in a curated deal">
              <div className="fun-h"><span>The Symphony Filter</span><span className="live">Active</span></div>
              {['Screen', 'Audit', 'De-risk', 'Allocate'].map((s) => (
                <div className="fun-r" key={s}><span>{s}</span><div className="fun-bar"><i /></div></div>
              ))}
              <div className="fun-out"><span>Diligence-ready, thesis-matched</span><b>To your desk</b></div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec sec-alt" id="difference">
        <div className="wrap">
          <div className="sec-head rv">
            <span className="eyebrow">The Symphony Difference</span>
            <h2 className="disp h2">Not an incubator.<br />Not a broker.</h2>
          </div>
          <div className="cmp">
            <div className="cmp-c rv">
              <span className="k">Incubators &amp; Accelerators</span>
              <h3>Cohorts &amp; Demo Days</h3>
              <p>Standardized 3-month cohorts, pitch workshops and crowded Demo Days.</p>
              <span className="x">Teaches founders to pitch</span>
            </div>
            <div className="cmp-c rv">
              <span className="k">Brokers &amp; Investment Bankers</span>
              <h3>Decks &amp; Fees</h3>
              <p>Polished pitch decks, cold investor blasts and cash finder's fees out of raised capital.</p>
              <span className="x">Sells the round</span>
            </div>
            <div className="cmp-c cmp-us rv">
              <span className="k">Symphony Consultancy</span>
              <h3>Embedded Operators</h3>
              <p>We fix unit economics, SCM, GTM and investor-grade data rooms — before the introduction.</p>
              <span className="x"><Check />Fixes the business</span>
            </div>
          </div>
        </div>
      </section>

      <section className="sec" id="vetting">
        <div className="wrap">
          <div className="sec-head rv">
            <span className="eyebrow">Vetting Funnel</span>
            <h2 className="disp h2">How we pick &amp; prepare<br />the <span className="hl">right horse.</span></h2>
          </div>
          <div className="track" aria-hidden="true"><div className="track-fill" /></div>
          <div className="steps">
            {STEPS.map((s) => (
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

      <section className="sec sec-alt" id="desk">
        <div className="wrap">
          <div className="sec-head rv">
            <span className="eyebrow">Deal Quality</span>
            <h2 className="disp h2">What lands<br />on your <span className="hl">desk.</span></h2>
            <p className="lead">Every startup we introduce has been through our operators first.</p>
          </div>
          <div className="desk rv">
            {DESK.map((d) => (
              <div className="dk" key={d.title}><span className="ico">{d.icon}</span><h3>{d.title}</h3><p>{d.text}</p></div>
            ))}
          </div>
          <p className="caption rv"><Lock />Full investor data rooms available upon thesis alignment.</p>
        </div>
      </section>

      <section className="sec" id="incentives" style={{ paddingBottom: 0 }}>
        <div className="wrap">
          <div className="align rv">
            <span className="ico" style={{ width: 56, height: 56 }}><Scale /></span>
            <div>
              <h3>Skin in the game</h3>
              <p>
                Symphony takes an equity stake in the startups we work with, so we only win when they grow. Any transaction advisory fees are agreed
                with the startup upfront and fully disclosed during diligence.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Sectors eyebrow="Sector Thesis" moreHref="#thesis" moreSub="Tell us your sector focus" />
      <Leadership alt />

      <section className="sec" id="thesis">
        <div className="wrap">
          <div className="cta-box rv">
            <div className="cta-l">
              <span className="orb" aria-hidden="true" />
              <span className="eyebrow">Investor Intake</span>
              <h2 className="disp h2">Share your<br /><span className="hl">thesis.</span></h2>
              <p className="lead" style={{ marginTop: 20 }}>Tell us your stage, check size and sectors. We'll only bring you deals that fit.</p>
              <WhatsAppLine page="investors" />
            </div>
            <ThesisForm />
          </div>
        </div>
      </section>
    </>
  )
}
