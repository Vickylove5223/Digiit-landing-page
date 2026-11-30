import { pageMeta } from '@/lib/seo'
import { withBase } from '@/lib/paths'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata = pageMeta({
  title: 'Brand Kit',
  description: 'Download official Digiit logos and icons, and see our brand colours.',
  path: '/brand',
  ogTitle: 'Brand Kit | Digiit by FundiT',
  ogDescription: 'Official Digiit logos, icons and brand colours.',
})

const ASSETS = [
  { name: 'Logo, colour', file: 'digiit-logo-colour', dark: false },
  { name: 'Logo, white', file: 'digiit-logo-white', dark: true },
  { name: 'Icon, colour', file: 'digiit-icon-colour', dark: false },
  { name: 'Icon, white', file: 'digiit-icon-white', dark: true },
]

const COLOURS = [
  { name: 'Digiit Indigo', hex: '#27398A' },
  { name: 'Digiit Red', hex: '#EF3932' },
  { name: 'Ink', hex: '#12163A' },
  { name: 'Sky', hex: '#BEE9FE' },
]

export default function BrandPage() {
  return (
    <>
      <Header />
      <main id="top" className="contact-harmony-page">
        <section className="contact-harmony-hero">
          <div className="wrap">
            <h1 className="contact-harmony-title">Brand kit</h1>
            <p className="contact-harmony-sub">Official Digiit logos, icons and colours. Please don&rsquo;t alter or recolour the marks.</p>
          </div>
        </section>
        <section className="bk-body">
          <div className="wrap">
            <h2 className="bk-h2">Logos and icons</h2>
            <div className="bk-grid">
              {ASSETS.map(a => (
                <article key={a.file} className="bk-card">
                  <div className={`bk-preview${a.dark ? ' is-dark' : ''}`}>
                    <img src={withBase(`/brand/${a.file}.svg`)} alt={`Digiit ${a.name.toLowerCase()}`} loading="lazy" />
                  </div>
                  <div className="bk-meta">
                    <strong>{a.name}</strong>
                    <span>
                      <a href={withBase(`/brand/${a.file}.svg`)} download>SVG</a>
                      <a href={withBase(`/brand/${a.file}.png`)} download>PNG</a>
                    </span>
                  </div>
                </article>
              ))}
            </div>
            <h2 className="bk-h2">Colours</h2>
            <div className="bk-colours">
              {COLOURS.map(c => (
                <div key={c.hex} className="bk-colour">
                  <span style={{ background: c.hex }} />
                  <strong>{c.name}</strong>
                  <small>{c.hex}</small>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
