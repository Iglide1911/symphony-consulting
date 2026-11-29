# Symphony Consultancy — website

Operator-led venture partner site: home, `/investors` and `/founders`, plus **RI**, the AI chat assistant.

Built with Vite + React. Deployed on Vercel.

## Run locally
```bash
npm install
npm run dev
```

## Going live on Vercel
1. Import this repo in Vercel (Framework preset: **Vite**). Every push to `main` deploys automatically.
2. **Settings → Environment Variables**: add `ANTHROPIC_API_KEY` with your key from console.anthropic.com, then redeploy.
3. In the Anthropic Console, set a **monthly spend limit** under Billing.
4. **Settings → Domains**: add `symphonyconsultancy.in` and follow Vercel's DNS instructions.

Without the API key the site still works; RI simply sends every question to WhatsApp.

## Where things live
| What | File |
|---|---|
| Page content | `src/pages/Home.tsx`, `Investors.tsx`, `Founders.tsx` |
| Sectors, leadership, WhatsApp | `src/components/Shared.tsx` |
| Phone, email, WhatsApp number, form key | `src/lib/contact.ts` |
| Styles and animations | `src/index.css` |
| RI chat window | `src/components/RiChat.tsx` |
| **What RI knows** ("Facts about Symphony") | `api/chat.ts` |

RI answers up to 3 questions per visitor, then hands off to WhatsApp with their questions pre-filled.
Off-topic questions go to WhatsApp straight away. Forms are sent with Web3Forms.
