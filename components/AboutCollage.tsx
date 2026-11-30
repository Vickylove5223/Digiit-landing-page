import { withBase } from '@/lib/paths'

const FUNDIT_IMG = 'https://fundit.com.ng/_next/image?url=%2Fleadership%2F'

/**
 * Photo collage under the About hero (layout modelled on cowrywise.com/about).
 * Slot order: 0 = wide centre feature, 1-2 = left stack, 3-4 = right stack, 5-6 = far-right stack.
 * To add a video, use a .mp4/.webm src: it plays muted on a loop like a photo.
 * Swap in event / office photos here as they become available.
 */
const SLOTS: { src: string; alt: string; pos?: string }[] = [
  { src: withBase('/images/about-hero.webp'), alt: 'The Digiit team together in branded T-shirts', pos: 'center 35%' },
  { src: withBase('/images/leader-chairman.webp'), alt: 'Olaleye Adebiyi, Chairman', pos: 'center 20%' },
  { src: withBase('/images/leader-umma.webp'), alt: 'Umma Yusuf Aboki, Independent Non-Executive Director', pos: 'center 20%' },
  { src: withBase('/images/leader-md.webp'), alt: 'Wole Ajomale, Managing Director', pos: 'center 20%' },
  { src: `${FUNDIT_IMG}gm-new.jpeg&w=640&q=75`, alt: 'Tayo Ogunjobi, General Manager, Operations and Risk Management', pos: 'center 20%' },
  { src: withBase('/images/leader-ed.webp'), alt: 'Bolaji Shenjobi, Executive Director', pos: 'center 20%' },
  { src: `${FUNDIT_IMG}ayodeji-new.jpeg&w=640&q=75`, alt: 'Ayodeji Adebayo, Chief Financial Officer', pos: 'center 20%' },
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
