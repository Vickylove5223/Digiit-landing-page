import { withBase } from '@/lib/paths'

/**
 * Photo collage under the About hero (layout modelled on cowrywise.com/about).
 * Slot order: 0 = wide centre feature, 1-2 = left stack, 3-4 = right stack, 5-6 = far-right stack.
 * To add a video, use a .mp4/.webm src: it plays muted on a loop like a photo.
 * Swap in event / office photos here as they become available.
 */
const SLOTS: { src: string; alt: string; pos?: string }[] = [
  { src: withBase('/images/about-hero.webp'), alt: 'The Digiit team together in branded T-shirts', pos: 'center 35%' },
  // Cultural Friday celebration (from @funditfinancials on Instagram)
  { src: withBase('/images/about-event-01.webp'), alt: 'Colleagues laughing together at the Cultural Friday celebration', pos: 'center 30%' },
  { src: withBase('/images/about-event-02.webp'), alt: 'A team member speaking at the Cultural Friday celebration', pos: 'center 25%' },
  { src: withBase('/images/about-event-03.webp'), alt: 'An award being presented at the Cultural Friday celebration', pos: 'center 30%' },
  { src: withBase('/images/about-event-04.webp'), alt: 'Three colleagues in traditional attire at Cultural Friday', pos: 'center 25%' },
  { src: withBase('/images/about-event-05.webp'), alt: 'A group of colleagues sharing a laugh outdoors', pos: 'center 35%' },
  { src: withBase('/images/about-event-06.webp'), alt: 'Two colleagues smiling at the Cultural Friday celebration', pos: 'center 40%' },
]

function Media({ slot, className, priority }: { slot: (typeof SLOTS)[number]; className: string; priority?: boolean }) {
  const style = slot.pos ? { objectPosition: slot.pos } : undefined
  if (/\.(mp4|webm)$/i.test(slot.src)) {
    return <video className={className} src={slot.src} autoPlay muted loop playsInline aria-label={slot.alt} style={style} />
  }
  return (
    <img
      className={className}
      src={slot.src}
      alt={slot.alt}
      style={style}
      decoding="async"
      {...(priority ? { fetchPriority: 'high' as const } : { loading: 'lazy' as const })}
    />
  )
}

export default function AboutCollage() {
  const [feature, ...rest] = SLOTS
  return (
    <div className="ab-collage">
      <div className="ab-collage-col">
        <Media slot={rest[0]} className="ab-collage-item" />
        <Media slot={rest[1]} className="ab-collage-item" />
      </div>
      <div className="ab-collage-feature">
        <Media slot={feature} className="ab-collage-item" priority />
      </div>
      <div className="ab-collage-col">
        <Media slot={rest[2]} className="ab-collage-item" />
        <Media slot={rest[3]} className="ab-collage-item" />
      </div>
      <div className="ab-collage-col">
        <Media slot={rest[4]} className="ab-collage-item" />
        <Media slot={rest[5]} className="ab-collage-item" />
      </div>
    </div>
  )
}
