import logo from '../assets/logo.png'
import logoWhite from '../assets/logo-white.png'

export function Logo({ href }: { href: string }) {
  return (
    <a className="logo" href={href} aria-label="Truvias">
      <img className="lb" src={logo} alt="Truvias" width={117} height={34} />
      <img className="lw" src={logoWhite} alt="" width={117} height={34} />
    </a>
  )
}
