import type { ReactNode } from 'react'
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaRedditAlien, FaXTwitter } from 'react-icons/fa6'

type SocialLink = { name: string; href: string; icon: ReactNode }

// Symphony Consultancy's official accounts, in display order.
export const COMPANY_SOCIALS: SocialLink[] = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/symphony-consultancy/', icon: <FaLinkedinIn /> },
  { name: 'Instagram', href: 'https://www.instagram.com/symphony_consultancy/', icon: <FaInstagram /> },
  { name: 'X', href: 'https://x.com/symphony_cnslt', icon: <FaXTwitter /> },
  { name: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61596967566588', icon: <FaFacebookF /> },
  { name: 'Reddit', href: 'https://www.reddit.com/user/symphony_consultancy/', icon: <FaRedditAlien /> },
]

// Ridima Jaiswal's personal profiles.
export const RIDIMA_SOCIALS: SocialLink[] = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/ridima-creates/', icon: <FaLinkedinIn /> },
  { name: 'Instagram', href: 'https://www.instagram.com/ridima_jaiswal_03/', icon: <FaInstagram /> },
]

export function SocialIcons({ links, owner, label }: { links: SocialLink[]; owner: string; label?: string }) {
  return (
    <div className="socials">
      {label && <span className="socials-l">{label}</span>}
      <ul aria-label={`${owner} on social media`}>
        {links.map((s) => (
          <li key={s.name}>
            <a className="soc" href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${owner} on ${s.name}`} title={s.name}>
              {s.icon}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
