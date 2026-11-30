'use client'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

/**
 * Calm, finance-appropriate motion:
 * - section headings and copy fade up as they scroll into view
 * - groups of cards reveal one after another (stagger)
 * - large visuals rise in with a slight scale
 * - money and percentage figures count up once
 * - the "How it works" timeline draws itself left to right
 *
 * Everything is skipped for visitors who prefer reduced motion, and content that is
 * already on screen when the page loads is never hidden.
 */

// Single elements that fade up.
const HEADINGS = 'h2, h2 + p, h2 + .sub, .sub, .promo-text, .promo-ctas'

// Containers whose children reveal one after another.
const GROUPS = [
  '.cmp',
  '.bx-list',
  '.how-cols',
  '.faq-list',
  '.ab-values-grid',
  '.fdt-leaders-grid',
  '.blog-grid',
  '.contact-harmony-info-col',
  '.foot-grid',
]

// Larger visuals that rise in with a slight scale.
const VISUALS = [
  '.staff-loan-visual',
  '.bx-stage',
  '.faq-image-card',
  '.stream-t-carousel-wrap',
  '.fdt-hero-img-box',
  '.blog-featured-card',
  '.contact-form',
  '.apply-form-card',
]

// Figures that count up: the first number in the element's first text.
const COUNTERS = '.pv-due b, .pv-ok b, .cmp-stat'

// Never animate inside decorative mock-ups or the hero.
const SKIP = '[aria-hidden="true"], .hp-phone, .hero, .hero-crowd'

const STAGGER_MS = 90
const MAX_STAGGER = 6

function onScreenNow(el: Element) {
  const r = el.getBoundingClientRect()
  return r.top < window.innerHeight * 0.92 && r.bottom > 0
}

function eligible(el: Element) {
  if (el.closest(SKIP)) return false
  if (el.closest('[data-reveal]') || el.querySelector('[data-reveal]')) return false
  // Leave elements that already run their own CSS animation alone.
  if (getComputedStyle(el).animationName !== 'none') return false
  return true
}

function countUp(el: HTMLElement) {
  const node = [...el.childNodes].find(n => n.nodeType === Node.TEXT_NODE && /\d/.test(n.textContent || ''))
  if (!node || !node.textContent) return
  const original = node.textContent
  const match = original.match(/\d[\d,]*(\.\d+)?/)
  if (!match) return
  const target = parseFloat(match[0].replace(/,/g, ''))
  const decimals = match[1] ? match[1].length - 1 : 0
  const useCommas = match[0].includes(',')
  const [before, after] = [original.slice(0, match.index), original.slice((match.index || 0) + match[0].length)]
  const format = (v: number) => {
    const fixed = v.toFixed(decimals)
    return useCommas ? Number(fixed).toLocaleString('en-NG', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) : fixed
  }
  const duration = 1400
  const start = performance.now()
  const tick = (now: number) => {
    const t = Math.min(1, (now - start) / duration)
    const eased = 1 - Math.pow(1 - t, 3)
    node.textContent = before + format(target * eased) + after
    if (t < 1) requestAnimationFrame(tick)
    else node.textContent = original
  }
  node.textContent = before + format(0) + after
  requestAnimationFrame(tick)
}

export default function Motion() {
  const pathname = usePathname()

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!('IntersectionObserver' in window)) return
    document.documentElement.dataset.motion = 'on'

    const scope = document.querySelectorAll('main section, footer .promo-banner, footer .foot-grid')
    const marked: HTMLElement[] = []
    const mark = (el: Element, kind: 'up' | 'rise', delay = 0) => {
      if (!(el instanceof HTMLElement) || !eligible(el) || onScreenNow(el)) return
      el.dataset.reveal = kind
      el.style.setProperty('--reveal-delay', `${delay}ms`)
      marked.push(el)
    }

    scope.forEach(section => {
      section.querySelectorAll(HEADINGS).forEach(el => mark(el, 'up'))
      section.querySelectorAll(GROUPS.join(',')).forEach(group => {
        ;[...group.children].forEach((child, i) => mark(child, 'up', Math.min(i, MAX_STAGGER) * STAGGER_MS))
      })
      section.querySelectorAll(VISUALS.join(',')).forEach(el => mark(el, 'rise', 120))
    })
    // groups that are themselves the scope root (footer grid)
    document.querySelectorAll('footer .foot-grid').forEach(group =>
      [...group.children].forEach((child, i) => mark(child, 'up', Math.min(i, MAX_STAGGER) * STAGGER_MS)),
    )

    // Timeline line draws in. A line clipped to zero width never counts as "visible",
    // so we watch its container and start the line from there.
    const drawHosts = new Map<Element, HTMLElement>()
    document.querySelectorAll<HTMLElement>('.how-timeline-wrap > svg').forEach(svg => {
      const host = svg.parentElement
      if (!host || onScreenNow(host)) return
      svg.dataset.draw = ''
      drawHosts.set(host, svg)
    })

    // Figures count up the first time they are seen.
    const counters = [...document.querySelectorAll<HTMLElement>(COUNTERS)].filter(el => !el.closest('.hero'))

    const io = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          // Reveal anything the visitor has already scrolled past (e.g. after jumping to a link).
          const passed = !entry.isIntersecting && entry.boundingClientRect.bottom < 0
          if (!entry.isIntersecting && !passed) return
          const el = entry.target as HTMLElement
          if (counters.includes(el)) countUp(el)
          else if (drawHosts.has(el)) drawHosts.get(el)!.classList.add('is-in')
          else el.classList.add('is-in')
          io.unobserve(el)
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    )
    marked.forEach(el => io.observe(el))
    counters.forEach(el => io.observe(el))
    drawHosts.forEach((_, host) => io.observe(host))

    return () => {
      io.disconnect()
      drawHosts.forEach(svg => {
        delete svg.dataset.draw
        svg.classList.remove('is-in')
      })
      marked.forEach(el => {
        delete el.dataset.reveal
        delete el.dataset.draw
        el.classList.remove('is-in')
        el.style.removeProperty('--reveal-delay')
      })
    }
  }, [pathname])

  return null
}
