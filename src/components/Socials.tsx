import type { Dictionary } from '../i18n'
import { INSTAGRAM_URL, PHONE, whatsappUrl } from '../lib/links'
import { InstagramIcon, PhoneIcon, WhatsAppIcon } from './Icons'

export function Socials({ t, className = '' }: { t: Dictionary; className?: string }) {
  return (
    <ul className={`socials ${className}`.trim()}>
      <li>
        <a href={whatsappUrl} target="_blank" rel="noopener" aria-label="WhatsApp">
          <WhatsAppIcon />
        </a>
      </li>
      <li>
        <a href={`tel:${PHONE}`} aria-label={t.contact.call}>
          <PhoneIcon />
        </a>
      </li>
      <li>
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener" aria-label={t.instagram}>
          <InstagramIcon />
        </a>
      </li>
    </ul>
  )
}
