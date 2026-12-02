'use client'
import { useEffect, useState, type ReactNode } from 'react'

// Flat, geometric illustrations in Digiit colours (layout modelled on cowrywise.com/careers).
const IND = '#27398a'
const RED = '#ef3932'
const SKY = '#7cc4f4'
const SUN = '#f5b72f'
const INK = '#12163a'

const Rays = ({ color, r1 = 62, r2 = 86, n = 16, w = 7 }: { color: string; r1?: number; r2?: number; n?: number; w?: number }) => (
  <g stroke={color} strokeWidth={w} strokeLinecap="round">
    {Array.from({ length: n }).map((_, i) => {
      const a = (i / n) * Math.PI * 2
      return <line key={i} x1={100 + Math.cos(a) * r1} y1={100 + Math.sin(a) * r1} x2={100 + Math.cos(a) * r2} y2={100 + Math.sin(a) * r2} />
    })}
  </g>
)

const ART: Record<string, ReactNode> = {
  people: (
    <svg viewBox="0 0 200 200" aria-hidden="true">
      <Rays color={SUN} />
      <circle cx="100" cy="100" r="56" fill={IND} />
      <path d="M100 132c-22-14-36-26-36-42a18 18 0 0 1 36-6 18 18 0 0 1 36 6c0 16-14 28-36 42z" fill={RED} />
    </svg>
  ),
  integrity: (
    <svg viewBox="0 0 200 200" aria-hidden="true">
      <circle cx="78" cy="104" r="50" fill={SKY} />
      <circle cx="122" cy="104" r="50" fill={IND} opacity="0.92" />
      <path d="M100 58l34 13v26c0 23-15 39-34 47-19-8-34-24-34-47V71l34-13z" fill="#fff" />
      <path d="M86 101l10 10 20-22" fill="none" stroke={RED} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  excellence: (
    <svg viewBox="0 0 200 200" aria-hidden="true">
      <path d="M78 128l-14 52 22-12 14 18 8-56z" fill={RED} />
      <path d="M122 128l14 52-22-12-14 18-8-56z" fill={IND} />
      <circle cx="100" cy="92" r="58" fill={SUN} />
      <circle cx="100" cy="92" r="44" fill="#fff" />
      <path d="M100 64l8 17 19 3-14 13 4 19-17-9-17 9 4-19-14-13 19-3z" fill={IND} />
    </svg>
  ),
  innovation: (
    <svg viewBox="0 0 200 200" aria-hidden="true">
      <Rays color={RED} r1={66} r2={88} n={12} w={7} />
      <circle cx="100" cy="88" r="46" fill={SUN} />
      <rect x="80" y="128" width="40" height="14" rx="4" fill={IND} />
      <rect x="84" y="146" width="32" height="12" rx="4" fill={IND} />
      <path d="M88 96l12-18 12 18" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  customer: (
    <svg viewBox="0 0 200 200" aria-hidden="true">
      <circle cx="96" cy="104" r="72" fill={IND} />
      <circle cx="96" cy="104" r="52" fill="#fff" />
      <circle cx="96" cy="104" r="32" fill={SKY} />
      <circle cx="96" cy="104" r="13" fill={RED} />
      <path d="M96 104l66-62" stroke={INK} strokeWidth="7" strokeLinecap="round" />
      <path d="M150 30l20 2-2 20-16-6z" fill={SUN} />
    </svg>
  ),
  professionalism: (
    <svg viewBox="0 0 200 200" aria-hidden="true">
      <circle cx="100" cy="104" r="78" fill={SUN} opacity="0.35" />
      <rect x="80" y="52" width="40" height="22" rx="8" fill="none" stroke={IND} strokeWidth="9" />
      <rect x="40" y="70" width="120" height="86" rx="14" fill={IND} />
      <rect x="40" y="98" width="120" height="12" fill={INK} opacity="0.35" />
      <rect x="88" y="94" width="24" height="22" rx="5" fill={RED} />
    </svg>
  ),
}

const VALUES = [
  { key: 'people', name: 'People First', bg: '#fde2e1', text: 'We prioritise the needs, goals and trust of our customers in every decision we make.' },
  { key: 'integrity', name: 'Integrity', bg: '#e3f1fd', text: 'We operate with honesty and transparency. No hidden fees, no false promises.' },
  { key: 'excellence', name: 'Excellence', bg: '#fff3d6', text: 'We strive to exceed expectations with world-class service and performance.' },
  { key: 'innovation', name: 'Innovation', bg: '#ece9ff', text: 'We embrace technology and fresh thinking to deliver smarter financial solutions.' },
  { key: 'customer', name: 'Customer Centric', bg: '#dcf7ea', text: 'We design every service around your needs, goals and experience.' },
  { key: 'professionalism', name: 'Professionalism', bg: '#ffe6d5', text: 'We deliver with quality, clarity and consistent standards.' },
] as const

const ROTATE_MS = 4500

export default function CoreValues() {
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(true)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setAuto(false)
  }, [])

  useEffect(() => {
    if (!auto || paused) return
    const t = setTimeout(() => setActive((a) => (a + 1) % VALUES.length), ROTATE_MS)
    return () => clearTimeout(t)
  }, [active, auto, paused])

  const v = VALUES[active]

  return (
    <section className="fdt-section cv-section" aria-labelledby="cv-title">
      <div className="fdt-container">
        <h2 id="cv-title" className="cv-title">What we stand for</h2>
        <p className="cv-sub">Our values shape how we treat every customer, partner and colleague, and how we build every product.</p>
        <div className="cv-grid" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <ul className="cv-list" role="tablist" aria-label="Our core values">
            {VALUES.map((item, i) => (
              <li key={item.key}>
                <button
                  type="button"
                  role="tab"
                  id={`cv-tab-${item.key}`}
                  aria-selected={i === active}
                  aria-controls="cv-panel"
                  className={i === active ? 'is-active' : undefined}
                  onClick={() => { setActive(i); setAuto(false) }}
                >
                  {item.name}
                  <span className="cv-dot" aria-hidden="true" />
                </button>
                {i === active && <p key={`${item.key}-inline`} className="cv-item-text">{item.text}</p>}
              </li>
            ))}
          </ul>

          <div id="cv-panel" role="tabpanel" aria-labelledby={`cv-tab-${v.key}`} className="cv-panel">
            <p key={`${v.key}-t`} className="cv-text">{v.text}</p>
            <div key={v.key} className="cv-art" style={{ background: v.bg }}>
              {ART[v.key]}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
