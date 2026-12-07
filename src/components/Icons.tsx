import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement>

const base = { viewBox: '0 0 24 24', 'aria-hidden': true } as const
const line = { ...base, fill: 'none', stroke: 'currentColor', strokeWidth: 1.8 } as const

export const WhatsAppIcon = (p: IconProps) => (
  <svg {...base} fill="currentColor" {...p}>
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.4-.2Z" />
  </svg>
)

export const InstagramIcon = (p: IconProps) => (
  <svg {...line} {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
)

export const PhoneIcon = (p: IconProps) => (
  <svg {...line} {...p}>
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
  </svg>
)

export const SunIcon = (p: IconProps) => (
  <svg {...line} {...p}>
    <circle cx="12" cy="12" r="4.5" />
    <path d="M12 2.5v2.2M12 19.3v2.2M4.7 4.7l1.6 1.6M17.7 17.7l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.7 19.3l1.6-1.6M17.7 6.3l1.6-1.6" />
  </svg>
)

export const MoonIcon = (p: IconProps) => (
  <svg {...line} {...p}>
    <path d="M18 14.5A6.5 6.5 0 0 1 9.5 6a7.5 7.5 0 1 0 8.5 8.5Z" />
  </svg>
)

export const CheckIcon = (p: IconProps) => (
  <svg {...line} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M20 6 9 17l-5-5" />
  </svg>
)

export const ExternalIcon = (p: IconProps) => (
  <svg {...line} strokeWidth={2} {...p}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
)

export const BoxIcon = (p: IconProps) => (
  <svg {...line} strokeLinejoin="round" {...p}>
    <path d="M4 8.5 12 4l8 4.5v7L12 20l-8-4.5z" />
    <path d="M12 12 4 7.5M12 12l8-4.5M12 12v8" />
  </svg>
)

export const PinIcon = (p: IconProps) => (
  <svg {...line} {...p}>
    <path d="M6 9.5a6 6 0 0 1 12 0c0 5-6 10.5-6 10.5S6 14.5 6 9.5Z" />
    <circle cx="12" cy="9.5" r="2.3" />
  </svg>
)

export const LinkIcon = (p: IconProps) => (
  <svg {...line} strokeWidth={1.9} strokeLinecap="round" {...p}>
    <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" />
    <path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
  </svg>
)

export const TagIcon = (p: IconProps) => (
  <svg {...line} strokeWidth={1.9} strokeLinejoin="round" {...p}>
    <path d="M3 12V4h8l10 10-8 8z" />
    <circle cx="7.5" cy="8.5" r="1.4" fill="currentColor" />
  </svg>
)

export const PlaneIcon = (p: IconProps) => (
  <svg {...line} strokeWidth={1.9} strokeLinejoin="round" {...p}>
    <path d="M21 4 3 11l7 2 2 7z" />
    <path d="m10 13 4-4" />
  </svg>
)

export const HomeIcon = (p: IconProps) => (
  <svg {...line} strokeWidth={1.9} strokeLinejoin="round" {...p}>
    <path d="M4 11 12 4l8 7v9H4z" />
    <path d="M10 20v-5h4v5" />
  </svg>
)

export const InfoIcon = (p: IconProps) => (
  <svg {...line} strokeWidth={1.9} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 11v5M12 8h.01" />
  </svg>
)

export const QuoteIcon = (p: IconProps) => (
  <svg {...base} fill="currentColor" {...p}>
    <path d="M10 7H6a3 3 0 0 0-3 3v7h7v-7H6c0-1 .5-1.5 1.5-1.5H10zM21 7h-4a3 3 0 0 0-3 3v7h7v-7h-4c0-1 .5-1.5 1.5-1.5H21z" />
  </svg>
)

export const ChevronIcon = ({ flip, ...p }: IconProps & { flip?: boolean }) => (
  <svg {...line} strokeWidth={2} strokeLinecap="round" {...p}>
    <path d={flip ? 'M9 6l6 6-6 6' : 'M15 6l-6 6 6 6'} />
  </svg>
)
