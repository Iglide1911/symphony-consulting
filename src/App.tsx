import { useEffect } from 'react'
import { usePage, type Page } from './lib/router'
import Nav from './components/Nav'
import Footer from './components/Footer'
import RiChat from './components/RiChat'
import { WhatsAppButton } from './components/Shared'
import Home from './pages/Home'
import Investors from './pages/Investors'
import Founders from './pages/Founders'

const TITLES: Record<Page, string> = {
  home: 'Symphony Consultancy — Operator-Led Venture Partner',
  investors: 'For VCs & Family Offices — Symphony Consultancy',
  founders: 'For Founders — Symphony Consultancy',
}

const DESCRIPTIONS: Record<Page, string> = {
  home: 'Symphony Consultancy embeds into high-potential Indian startups to fix operations, brand and unit economics — turning raw ideas into investor-ready companies.',
  investors: 'Pre-vetted, operationally de-risked early-stage deal flow for VCs and Family Offices in India.',
  founders: 'One embedded execution team for brand, growth, supply chain, operations and fundraising.',
}

export default function App() {
  const page = usePage()

  useEffect(() => {
    document.title = TITLES[page]
    document.querySelector('meta[name="description"]')?.setAttribute('content', DESCRIPTIONS[page])
  }, [page])

  return (
    <div className="sx">
      <Nav page={page} />
      <main>
        {page === 'home' && <Home />}
        {page === 'investors' && <Investors />}
        {page === 'founders' && <Founders />}
      </main>
      <Footer page={page} />
      <WhatsAppButton page={page} />
      <RiChat endpoint="/api/chat" page={page} />
    </div>
  )
}
