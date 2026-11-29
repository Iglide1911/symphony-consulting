import { Link, PATHS } from '../lib/router'
import { Filter, Rocket, Shield } from '../components/Icons'
import { Leadership, Sectors } from '../components/Shared'

const MARQUEE = ['Embedded Execution', 'Unit Economics', 'GTM Engines', 'Investor-Grade Data Rooms', 'Operational De-Risking', 'Curated Deal Flow', 'Supply Chain', 'Brand & Demand']

export default function Home() {
  return (
    <>
      <section className="hero" id="top">
        <div className="grid-bg" aria-hidden="true" />
        <div className="glow" aria-hidden="true" />
        <div className="wrap">
          <span className="eyebrow" style={{ animation: 'fade 1s both' }}>Operator-Led Venture Partner</span>
          <h1 className="disp h1">
            <span className="ln"><span>From Chaos</span></span>
            <span className="ln"><span>to <span className="hl">Momentum.</span></span></span>
          </h1>
          <p className="lead sub">
            We embed into high-potential Indian startups to fix operations, brand and unit economics — turning raw ideas into investor-ready companies.
          </p>

          <div className="doors">
            <Link className="door door-i" to={PATHS.investors}>
              <span className="ico-lg"><Shield /></span>
              <span className="lbl">For VCs &amp; Family Offices</span>
              <h2>Pre-vetted deal flow</h2>
              <p>Access operationally de-risked startups — from Fintech and Quick Commerce to D2C, Real Estate and beyond.</p>
              <span className="go">Explore Investor Deal Flow <span className="arrow" aria-hidden="true">→</span></span>
            </Link>
            <Link className="door door-f" to={PATHS.founders}>
              <span className="ico-lg"><Rocket /></span>
              <span className="lbl">For Founders</span>
              <h2>An embedded execution team</h2>
              <p>Stop fighting friction. Get one team for Brand, SEO, SCM, Ops and Fundraising so you can scale.</p>
              <span className="go">Scale Your Startup <span className="arrow" aria-hidden="true">→</span></span>
            </Link>
          </div>
        </div>
      </section>

      <div className="proof">
        <div className="pf"><b>7+</b><span>Sectors<br />Served</span></div>
        <div className="pf"><b>100%</b><span>Hands-On<br />Execution</span></div>
        <div className="pf"><span className="ico"><Filter /></span><span>Pre-Diligenced<br />Deal Flow</span></div>
      </div>

      <div className="mq" aria-hidden="true">
        <div className="mq-track">
          {[...MARQUEE, ...MARQUEE].map((m, i) => (
            <span className="mq-item" key={i}>{m}<i /></span>
          ))}
        </div>
      </div>

      <Sectors eyebrow="Focus" moreHref="#partner" moreSub="Tell us about your sector" />
      <Leadership alt />

      <section className="sec" id="partner">
        <div className="wrap">
          <div className="partner rv">
            <span className="orb" aria-hidden="true" />
            <div>
              <span className="eyebrow">Partner With Us</span>
              <h2 className="disp h2">Two doors.<br />One <span className="hl">operating partner.</span></h2>
              <p className="lead" style={{ marginTop: 20 }}>Tell us which side of the table you sit on, and we'll take it from there.</p>
            </div>
            <div className="ctas">
              <Link className="btn btn-p" to={PATHS.investors}>I'm an Investor <span className="arrow" aria-hidden="true">→</span></Link>
              <Link className="btn btn-g" to={PATHS.founders}>I'm a Founder <span className="arrow" aria-hidden="true">→</span></Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
