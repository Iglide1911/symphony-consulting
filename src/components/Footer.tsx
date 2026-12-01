import type { Page } from '../lib/router'
import { EMAIL, PHONE_DISPLAY, PHONE_TEL, WEBSITE, WHATSAPP_NUMBER } from '../lib/contact'
import { Brand } from './Nav'
import { COMPANY_SOCIALS, SocialIcons } from './Social'

export default function Footer({ page }: { page: Page }) {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-top">
          <div className="foot-brand">
            <Brand page={page} />
            <SocialIcons links={COMPANY_SOCIALS} owner="Symphony Consultancy" />
          </div>
          <nav className="foot-links" aria-label="Contact">
            <a href={WEBSITE}>www.symphonyconsultancy.in</a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>
            <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </nav>
        </div>
        <div className="huge" aria-hidden="true">Symphony Consultancy</div>
        {page === 'investors' && (
          <p className="disc">
            Symphony Consultancy is a management and business consultancy. It is not a SEBI-registered Investment Adviser, Merchant Banker or
            Alternative Investment Fund, and nothing on this website constitutes an offer or solicitation to buy or sell securities.
          </p>
        )}
        <div className="foot-bot">
          <span>© {new Date().getFullYear()} Symphony Consultancy. All rights reserved.</span>
          <span>Privacy</span>
          <span>Terms</span>
        </div>
      </div>
    </footer>
  )
}
