'use client'

import { useState, useRef, useEffect, useCallback } from 'react'

interface Testimonial {
  quote: string
  name: string
  role: string
  source?: string
  avatar: string
}

const face = (id: string) => `https://images.unsplash.com/${id}?w=96&h=96&fit=crop&crop=faces&auto=format&q=70`

const testimonials: Testimonial[] = [
  {
    quote:
      '“Before Digiit, I was fielding 20+ salary advance requests every month. Now it is zero. Our staff handle it themselves seamlessly, and HR can focus on actual strategic work.”',
    name: 'Mrs. Ngozi A.',
    avatar: face('photo-1573497019940-1c28c88b4f3e'),
    role: 'Head of HR',
    source: 'from Verified Partner',
  },
  {
    quote:
      '“It gives me the ability to be in charge of my finances. The constant update of what I have earned has given me the opportunity to finally gain control of my money without high-interest loan apps.”',
    name: 'Denise N.',
    avatar: face('photo-1531123897727-8f129e1688ce'),
    role: 'Digiit member',
    source: 'from Trustpilot',
  },
  {
    quote:
      '“What a fantastic invention! I can access emergency funds easily whenever urgent expenses come up before payday. Sudden expenses are no longer a drama. Transfers take a millisecond! Blooming Brilliant!”',
    name: 'Charlotte A.',
    avatar: face('photo-1611432579699-484f7990b127'),
    role: 'Digiit member',
    source: 'from Trustpilot',
  },
  {
    quote:
      '“I have been able to save, make withdrawals and borrow safely. Thank you so much for this initiative. I needed ₦300,000 for school fees and received it without delay.”',
    name: 'Emmzy K.',
    avatar: face('photo-1522529599102-193c0d76b5b6'),
    role: 'Digiit member',
    source: 'from Trustpilot',
  },
  {
    quote:
      '“It has helped me so much. I know exactly what I am entitled to and can borrow from my own earned salary rather than having to ask someone else or borrow from loan sharks.”',
    name: 'Mr. Emeka O.',
    avatar: face('photo-1531384441138-2736e62e0919'),
    role: 'Senior Project Engineer',
    source: 'from Trustpilot',
  },
  {
    quote:
      '“We rolled it out as an employee benefit and saw engagement and retention improve within the first quarter. It costs our business zero Naira, has zero balance-sheet risk, and means everything to our team.”',
    name: 'Mrs. Amaka U.',
    avatar: face('photo-1523824921871-d6f1a15151f1'),
    role: 'Retail Group CEO',
    source: 'from Verified Partner',
  },
  {
    quote:
      '“Zero IT integration required. We onboarded our entire workforce in under 48 hours. Our employees love having a dignified, private financial safety net they can trust.”',
    name: 'Mr. Babatunde J.',
    avatar: face('photo-1506277886164-e25aa3f4ef7f'),
    role: 'HR & People Lead',
    source: 'from Verified Partner',
  },
]

export default function Testimonials() {
  const trackRef = useRef<HTMLDivElement>(null)
  const [isPaused, setIsPaused] = useState(false)
  const [active, setActive] = useState(0)
  const count = testimonials.length

  // Distance between the starts of two neighbouring cards.
  const getStep = useCallback(() => {
    const cards = trackRef.current?.querySelectorAll<HTMLElement>('.stream-t-card')
    if (!cards || cards.length < 2) return 0
    return cards[1].offsetLeft - cards[0].offsetLeft
  }, [])

  // The cards are rendered twice. Once we scroll into the copy, jump back by exactly
  // one set (instantly, so it looks identical): the carousel only ever moves forward.
  const normalise = useCallback(() => {
    const el = trackRef.current
    const step = getStep()
    if (!el || !step) return
    const setWidth = step * count
    if (el.scrollLeft >= setWidth - 2) {
      el.style.scrollBehavior = 'auto'
      el.scrollLeft -= setWidth
      el.style.scrollBehavior = ''
    }
  }, [count, getStep])

  const goTo = (index: number) => {
    const el = trackRef.current
    const step = getStep()
    if (!el || !step) return
    normalise()
    el.scrollTo({ left: index * step, behavior: 'smooth' })
  }

  // Auto-advance forward, paused on hover/focus and for reduced-motion users.
  useEffect(() => {
    if (isPaused) return
    // Reduced-motion users still get the auto-advance, just without the smooth glide.
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const interval = setInterval(() => {
      const el = trackRef.current
      const step = getStep()
      if (!el || !step) return
      normalise()
      el.scrollBy({ left: step, behavior: reduce ? 'auto' : 'smooth' })
    }, 4500)
    return () => clearInterval(interval)
  }, [isPaused, getStep, normalise])

  // Track which card is in front (for the dots), and tidy up after manual swipes.
  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    let settle: ReturnType<typeof setTimeout>
    const onScroll = () => {
      const step = getStep()
      if (step) setActive(((Math.round(el.scrollLeft / step) % count) + count) % count)
      clearTimeout(settle)
      settle = setTimeout(normalise, 160)
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      el.removeEventListener('scroll', onScroll)
      clearTimeout(settle)
    }
  }, [count, getStep, normalise])

  return (
    <section
      className="testimonials stream-t-section"
      style={{ background: '#ffffff', backgroundColor: '#ffffff' }}
      aria-label="Customer Testimonials"
      onPointerEnter={(e) => { if (e.pointerType === 'mouse') setIsPaused(true) }}
      onPointerLeave={(e) => { if (e.pointerType === 'mouse') setIsPaused(false) }}
      onFocus={(e) => { if (e.target.matches(':focus-visible')) setIsPaused(true) }}
      onBlur={() => setIsPaused(false)}
    >
      <div className="wrap">
        <div className="stream-t-header-wrap">
          <div className="stream-t-header">
            <h2>Trusted by Nigerian businesses</h2>
            <p className="sub">Real stories from companies and employees already on Digiit.</p>
          </div>
        </div>
      </div>

      {/* Full-width horizontal carousel: the set is rendered twice for a seamless forward loop */}
      <div className="stream-t-carousel-wrap">
        <div className="stream-t-track" ref={trackRef}>
          {[...testimonials, ...testimonials].map((t, idx) => {
            const isClone = idx >= count
            return (
              <article
                key={idx}
                className="stream-t-card"
                aria-hidden={isClone || undefined}
                {...(isClone ? { inert: true } : {})}
              >
                <blockquote className="stream-t-quote">{t.quote}</blockquote>
                <div className="stream-t-footer">
                  <img className="stream-t-avatar" src={t.avatar} alt="" width={44} height={44} loading="lazy" />
                  <span className="stream-t-author">
                    <strong>{t.name}</strong> – {t.role}
                  </span>
                </div>
              </article>
            )
          })}
        </div>
      </div>

      <div className="stream-t-dots" role="group" aria-label="Choose a testimonial">
        {testimonials.map((t, i) => (
          <button
            key={t.name}
            type="button"
            className={`stream-t-dot${i === active ? ' is-active' : ''}`}
            aria-label={`Show testimonial ${i + 1} of ${count}: ${t.name}`}
            aria-current={i === active ? 'true' : undefined}
            onClick={() => goTo(i)}
          />
        ))}
      </div>
    </section>
  )
}
