export const PHONE_DISPLAY = '+91 96116 13471'
export const PHONE_TEL = '+919611613471'
export const WHATSAPP_NUMBER = '919611613471'
export const EMAIL = 'ridima@symphonyconsultancy.in'
export const WEBSITE = 'https://symphonyconsultancy.in'

// Web3Forms public access key (safe to expose; it only allows sending form emails).
const WEB3FORMS_KEY = '9a5db3c7-0b3f-4fbe-b704-41dc87f4a833'

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export async function sendForm(subject: string, fields: Record<string, string>) {
  const data = new FormData()
  data.append('access_key', WEB3FORMS_KEY)
  data.append('subject', subject)
  data.append('from_name', 'Symphony Consultancy Website')
  for (const [k, v] of Object.entries(fields)) data.append(k, v)
  const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data })
  const json = await res.json().catch(() => ({}))
  if (!res.ok || !json.success) throw new Error(json.message || 'Submission failed')
}
