import { whatsappUrl } from '../lib/links'
import { WhatsAppIcon } from './Icons'

export function WhatsAppDock({ label }: { label: string }) {
  return (
    <>
      <div className="dock" id="dock">
        <a className="btn btn-wa" href={whatsappUrl} target="_blank" rel="noopener">
          <WhatsAppIcon />
          <span>{label}</span>
        </a>
      </div>
      <a className="fab" href={whatsappUrl} target="_blank" rel="noopener" aria-label="WhatsApp">
        <WhatsAppIcon />
      </a>
    </>
  )
}
