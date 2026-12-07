import { useEffect, useRef, useState } from 'react'
import type { Dictionary } from '../i18n'
import { CheckIcon, BoxIcon, HomeIcon, LinkIcon, PlaneIcon, TagIcon } from './Icons'

const NODE_ICONS = [LinkIcon, TagIcon, PlaneIcon, HomeIcon]
const STEP_MS = 1900

export function OrderJourney({ t }: { t: Dictionary['hero'] }) {
  const [tick, setTick] = useState(0)
  const cardRef = useRef<HTMLDivElement>(null)
  const step = Math.min(tick, 3)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      // No loop: show the finished journey.
      const raf = requestAnimationFrame(() => setTick(3))
      return () => cancelAnimationFrame(raf)
    }
    const id = setInterval(() => setTick((k) => (k + 1) % 5), STEP_MS)
    return () => clearInterval(id)
  }, [])

  // Desktop pointer tilt.
  useEffect(() => {
    const card = cardRef.current
    const stage = card?.parentElement
    if (!card || !stage) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const move = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width - 0.5
      const y = (e.clientY - r.top) / r.height - 0.5
      card.style.transform = `rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`
    }
    const leave = () => {
      card.style.transform = ''
    }
    stage.addEventListener('pointermove', move)
    stage.addEventListener('pointerleave', leave)
    return () => {
      stage.removeEventListener('pointermove', move)
      stage.removeEventListener('pointerleave', leave)
    }
  }, [])

  return (
    <div className="stage fade" style={{ '--d': '.35s' } as React.CSSProperties}>
      <div className="card" ref={cardRef}>
        <div className="c-top">
          <span>{t.status}</span>
          <b>
            <i className="dot" />
            {t.active}
          </b>
        </div>
        <div className="c-head">
          <small>{t.cardSmall}</small>
          <strong>{t.cardTitle}</strong>
        </div>
        <div className={step === 0 ? 'track reset' : 'track'} style={{ '--p': `${(step / 3) * 100}%` } as React.CSSProperties}>
          <div className="rail">
            <i />
            <span className="parcel">
              <BoxIcon />
            </span>
          </div>
          <div className="nodes">
            {t.nodes.map((label, i) => {
              const Icon = NODE_ICONS[i]
              return (
                <div key={label} className={i === step ? 'node on' : i < step ? 'node done' : 'node'}>
                  <i>
                    <Icon />
                  </i>
                  <span>{label}</span>
                </div>
              )
            })}
          </div>
        </div>
        <div className="status" aria-live="polite">
          <span className="sicon">
            <CheckIcon />
          </span>
          <p key={step} className="swap">
            {t.steps[step]}
          </p>
        </div>
        <div className="mets">
          {t.metrics.map(([label, value]) => (
            <div className="met" key={label}>
              <span>{label}</span>
              <b>{value}</b>
            </div>
          ))}
        </div>
        <div className="float-tag">
          <CheckIcon style={{ width: 18, height: 18, color: 'var(--green)' }} />
          <span>
            {t.tag} <b>{t.tagValue}</b>
          </span>
        </div>
      </div>
    </div>
  )
}
