// RI — Symphony Consultancy's AI chat assistant.
// Talks to /api/chat (api/chat.ts), which calls Claude with Symphony's facts.
// Off-topic questions and every visitor's 4th question are handed to WhatsApp.

import { useEffect, useRef, useState } from 'react'
import type { Page } from '../lib/router'
import { EMAIL, WHATSAPP_NUMBER as WHATSAPP } from '../lib/contact'

type Msg = { role: 'user' | 'assistant'; text: string; links?: boolean }

const CHIPS: Record<Page, string[]> = {
  home: ['What does Symphony do?', 'Which sectors do you work in?', 'How do your fees work?', 'Who leads Symphony?'],
  investors: ['How do you vet startups?', 'What do investors receive?', 'Which sectors do you cover?', 'How are you paid?'],
  founders: ['How can you help my startup?', 'Can you help us raise funding?', 'How does your process work?', 'How do your fees work?'],
}

const HANDOFF_OFF_TOPIC =
  "That one's best answered by the team directly. Tap below and your question goes straight to them on WhatsApp, along with anything you've asked so far."
const HANDOFF_LIMIT =
  "I've covered what I can from here. For anything deeper — your specific situation, terms and next steps — the team will take it from here.\n\nI've added your questions to the WhatsApp message, so you won't have to repeat them."

function detectRole(text: string): '' | 'investor' | 'founder' {
  const t = ' ' + text.toLowerCase() + ' '
  if (/(investor|\bvcs?\b|venture capital|family office|deal flow|fund manager|\bi invest)/.test(t)) return 'investor'
  if (/(founder|my startup|our startup|my company|my business|we are building|i'm building)/.test(t)) return 'founder'
  return ''
}

export default function RiChat({
  endpoint,
  page = 'home',
  maxQuestions = 3,
}: {
  endpoint: string
  page?: Page
  maxQuestions?: number
}) {
  const [open, setOpen] = useState(false)
  const [seen, setSeen] = useState(false)
  const [draft, setDraft] = useState('')
  const [busy, setBusy] = useState(false)
  const [questions, setQuestions] = useState<string[]>([])
  const [role, setRole] = useState<'' | 'investor' | 'founder'>('')
  const [history, setHistory] = useState<{ role: 'user' | 'assistant'; content: string }[]>([])
  const [msgs, setMsgs] = useState<Msg[]>([
    { role: 'assistant', text: "Hi, I'm RI — Symphony's assistant. Ask me anything about how we work with founders and investors. For anything specific, I'll connect you with the team." },
  ])
  const logRef = useRef<HTMLDivElement>(null)
  const timer = useRef<number | undefined>(undefined)

  const limitReached = questions.length >= maxQuestions

  useEffect(() => {
    const el = logRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [msgs, busy, open])

  useEffect(() => () => window.clearInterval(timer.current), [])

  const intro =
    role === 'investor'
      ? "I'm an investor and was chatting with RI on your website."
      : role === 'founder'
        ? "I'm a founder and was chatting with RI on your website."
        : 'I was chatting with RI on your website.'

  const waLink = (extra = '') => {
    const all = extra ? [...questions, extra] : questions
    const lines = ['Hi Team Symphony,', intro]
    if (all.length) lines.push('', 'My questions:', ...all.map((q, i) => `${i + 1}. ${q}`))
    return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lines.join('\n'))}`
  }
  const mailLink = () => {
    const lines = ['Hi Team Symphony,', '', intro]
    if (questions.length) lines.push('', 'My questions:', ...questions.map((q, i) => `${i + 1}. ${q}`))
    return `mailto:${EMAIL}?subject=${encodeURIComponent('Question from the Symphony website')}&body=${encodeURIComponent(lines.join('\n'))}`
  }

  // Types the reply out word by word so it feels like a live response.
  const typeOut = (text: string, links: boolean, done?: () => void) => {
    const parts = text.split(/(\s+)/)
    let i = 0
    setMsgs((m) => [...m, { role: 'assistant', text: '' }])
    window.clearInterval(timer.current)
    timer.current = window.setInterval(() => {
      i = Math.min(parts.length, i + 4)
      const finished = i >= parts.length
      setMsgs((m) => {
        const copy = m.slice()
        copy[copy.length - 1] = { role: 'assistant', text: parts.slice(0, i).join(''), links: finished && links }
        return copy
      })
      if (finished) {
        window.clearInterval(timer.current)
        done?.()
      }
    }, 40)
  }

  const ask = async (raw: string) => {
    const q = raw.trim()
    if (!q || busy) return
    if (limitReached) {
      window.open(waLink(q), '_blank', 'noopener')
      setMsgs((m) => [...m, { role: 'user', text: q }])
      setDraft('')
      return
    }
    const nextQuestions = [...questions, q]
    const nextHistory = [...history, { role: 'user' as const, content: q }]
    setQuestions(nextQuestions)
    setRole((r) => r || detectRole(q))
    setMsgs((m) => [...m, { role: 'user', text: q }])
    setDraft('')
    setBusy(true)

    let reply = ''
    let handoff = false
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: nextHistory, page }),
      })
      const data = await res.json()
      if (data.reply) reply = data.reply
      else handoff = true
    } catch {
      handoff = true
    }

    const isLast = nextQuestions.length >= maxQuestions
    if (handoff) {
      setHistory(nextHistory.slice(0, -1)) // keep the AI's context clean
      typeOut(isLast ? HANDOFF_LIMIT : HANDOFF_OFF_TOPIC, true, () => setBusy(false))
      return
    }
    setHistory([...nextHistory, { role: 'assistant', content: reply }])
    typeOut(reply, false, () => {
      if (!isLast) return setBusy(false)
      window.setTimeout(() => typeOut(HANDOFF_LIMIT, true, () => setBusy(false)), 900)
    })
  }

  return (
    <div className="ri-root">
      <style>{CSS}</style>
      {open && (
        <section className="ri-panel" role="dialog" aria-label="Chat with RI" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
          <header className="ri-head">
            <span className="ri-av" aria-hidden="true">RI</span>
            <span className="ri-ht">
              <b>RI</b>
              <small><i />Symphony's AI assistant</small>
            </span>
            <button className="ri-x" type="button" aria-label="Close chat" onClick={() => setOpen(false)}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
          </header>

          <div className="ri-log" ref={logRef} aria-live="polite">
            {msgs.map((m, i) => (
              <div key={i} className={m.role === 'user' ? 'ri-m ri-user' : 'ri-m ri-bot'}>
                <p>{m.text}</p>
                {m.links && (
                  <div className="ri-links">
                    <a className="ri-wa" href={waLink()} target="_blank" rel="noopener noreferrer">WhatsApp the team</a>
                    <a href={mailLink()}>Email</a>
                  </div>
                )}
              </div>
            ))}
            {busy && msgs[msgs.length - 1]?.role === 'user' && (
              <div className="ri-m ri-bot ri-typing" aria-label="RI is typing"><span /><span /><span /></div>
            )}
          </div>

          {!limitReached && (
            <div className="ri-chips" aria-label="Suggested questions">
              {CHIPS[page].map((c) => (
                <button key={c} className="ri-chip" type="button" onClick={() => ask(c)} disabled={busy}>{c}</button>
              ))}
            </div>
          )}

          <div className="ri-form">
            <label className="ri-sr" htmlFor="ri-in">Ask RI a question</label>
            <input
              id="ri-in"
              type="text"
              autoComplete="off"
              maxLength={500}
              placeholder={limitReached ? 'Type a question to send on WhatsApp…' : 'Ask about services, sectors, fees…'}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); ask(draft) } }}
            />
            <button type="button" aria-label={limitReached ? 'Send on WhatsApp' : 'Send'} onClick={() => ask(draft)} disabled={busy}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" /></svg>
            </button>
          </div>
        </section>
      )}

      <div className="ri-row">
        {!open && !seen && <span className="ri-hint">Questions? Ask RI</span>}
        <button
          className={open ? 'ri-fab on' : 'ri-fab'}
          type="button"
          aria-label={open ? 'Close chat with RI' : 'Chat with RI'}
          aria-expanded={open}
          onClick={() => { setOpen(!open); setSeen(true) }}
        >
          {open ? (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
          ) : (
            <span aria-hidden="true">RI</span>
          )}
        </button>
      </div>
    </div>
  )
}

const CSS = `
.ri-root{--ri-a:#D4F53C;position:fixed;right:20px;bottom:90px;z-index:1000;display:flex;flex-direction:column;align-items:flex-end;gap:14px;font-family:'Inter',system-ui,sans-serif;color:#F1F3F2}
.ri-row{display:flex;align-items:center;gap:12px}
.ri-hint{background:#F1F3F2;color:#07090A;font-size:13px;font-weight:600;padding:9px 14px;border-radius:999px;box-shadow:0 8px 24px rgba(0,0,0,.4);white-space:nowrap;animation:riFade .6s 2.5s both}
.ri-fab{position:relative;width:60px;height:60px;border-radius:50%;border:1px solid var(--ri-a);background:#0E1113;color:var(--ri-a);font-family:'Montserrat',sans-serif;font-weight:900;font-size:18px;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 10px 30px rgba(0,0,0,.5);transition:transform .25s,background .25s,color .25s}
.ri-fab:hover,.ri-fab.on{background:var(--ri-a);color:#07090A}
.ri-fab:hover{transform:translateY(-3px) scale(1.04)}
.ri-fab::before{content:"";position:absolute;inset:-1px;border-radius:50%;border:2px solid var(--ri-a);animation:riPulse 2.4s .8s ease-out infinite;pointer-events:none}
.ri-fab.on::before{display:none}
.ri-panel{width:min(380px,calc(100vw - 32px));height:min(560px,calc(100dvh - 200px));display:flex;flex-direction:column;background:#0E1113;border:1px solid rgba(241,243,242,.14);box-shadow:0 24px 60px rgba(0,0,0,.6);overflow:hidden;transform-origin:bottom right;animation:riIn .35s cubic-bezier(.2,.8,.2,1) both}
.ri-head{display:flex;align-items:center;gap:12px;padding:12px 12px 12px 16px;border-bottom:1px solid rgba(241,243,242,.1);background:#13181A}
.ri-av{width:38px;height:38px;flex:none;display:flex;align-items:center;justify-content:center;background:var(--ri-a);color:#07090A;font-family:'Montserrat',sans-serif;font-weight:900;font-size:14px}
.ri-ht{flex:1;min-width:0}
.ri-ht b{display:block;font-family:'Montserrat',sans-serif;font-weight:800;font-size:15px;letter-spacing:.06em}
.ri-ht small{display:flex;align-items:center;gap:6px;font-size:12px;color:#A9B1B0}
.ri-ht small i{width:7px;height:7px;border-radius:50%;background:var(--ri-a);animation:riBlink 1.8s ease-in-out infinite}
.ri-x{width:44px;height:44px;flex:none;display:flex;align-items:center;justify-content:center;background:none;border:1px solid transparent;color:#A9B1B0;cursor:pointer}
.ri-x:hover{color:#F1F3F2;border-color:rgba(241,243,242,.2)}
.ri-log{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px;overscroll-behavior:contain}
.ri-m{max-width:88%;padding:11px 14px;font-size:14px;line-height:1.55;animation:riMsg .3s ease both}
.ri-m p{margin:0;white-space:pre-line}
.ri-bot{align-self:flex-start;background:#171C1F;border:1px solid rgba(241,243,242,.08)}
.ri-user{align-self:flex-end;background:var(--ri-a);color:#07090A;font-weight:500}
.ri-links{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
.ri-links a{display:inline-flex;align-items:center;min-height:40px;padding:0 14px;font-size:13px;font-weight:600;text-decoration:none;border:1px solid var(--ri-a);color:var(--ri-a)}
.ri-links a.ri-wa{background:var(--ri-a);color:#07090A}
.ri-typing{display:flex;gap:5px;padding:15px 16px}
.ri-typing span{width:7px;height:7px;border-radius:50%;background:#A9B1B0;animation:riDot 1s ease-in-out infinite}
.ri-typing span:nth-child(2){animation-delay:.15s}.ri-typing span:nth-child(3){animation-delay:.3s}
.ri-chips{display:flex;gap:8px;overflow-x:auto;padding:10px 16px;border-top:1px solid rgba(241,243,242,.08);scrollbar-width:none}
.ri-chips::-webkit-scrollbar{display:none}
.ri-chip{flex:none;min-height:40px;padding:0 13px;border:1px solid rgba(241,243,242,.2);background:none;color:#F1F3F2;font-family:inherit;font-size:13px;cursor:pointer;white-space:nowrap}
.ri-chip:hover:not(:disabled){border-color:var(--ri-a);color:var(--ri-a)}
.ri-chip:disabled{opacity:.5;cursor:default}
.ri-form{display:flex;gap:8px;padding:12px 12px 14px;border-top:1px solid rgba(241,243,242,.08)}
.ri-form input{flex:1;min-width:0;min-height:46px;background:#07090A;border:1px solid rgba(241,243,242,.2);color:#F1F3F2;font-family:inherit;font-size:16px;padding:0 14px;outline:none;border-radius:0}
.ri-form input::placeholder{color:#7C8483}
.ri-form input:focus{border-color:var(--ri-a);box-shadow:0 0 0 3px rgba(212,245,60,.18)}
.ri-form button{width:46px;height:46px;flex:none;display:flex;align-items:center;justify-content:center;border:0;background:var(--ri-a);color:#07090A;cursor:pointer}
.ri-form button:disabled{opacity:.6;cursor:default}
.ri-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
@keyframes riIn{from{opacity:0;transform:translateY(16px) scale(.96)}to{opacity:1;transform:none}}
@keyframes riMsg{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@keyframes riDot{0%,100%{opacity:.3;transform:translateY(0)}50%{opacity:1;transform:translateY(-3px)}}
@keyframes riPulse{0%{transform:scale(1);opacity:.8}100%{transform:scale(1.25,1.6);opacity:0}}
@keyframes riBlink{0%,100%{opacity:1}50%{opacity:.35}}
@keyframes riFade{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@media (max-width:640px){.ri-root{right:16px}.ri-hint{display:none}}
@media (prefers-reduced-motion:reduce){.ri-root *,.ri-root *::before{animation:none!important;transition:none!important}}
`
