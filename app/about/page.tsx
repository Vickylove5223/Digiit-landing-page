import { withBase } from '@/lib/paths'
import { pageMeta } from '@/lib/seo'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import LeadersGrid from '@/components/LeadersGrid'
import AboutCollage from '@/components/AboutCollage'
import CoreValues from '@/components/CoreValues'

export const metadata = pageMeta({
  title: 'About Us: Reimagining Employee Financial Dignity',
  description:
    'We are a digital-led finance company, changing the way people and businesses access credit. Powered by Digiit.',
  path: '/about',
  ogTitle: 'About Us | Digiit',
  ogDescription:
    'We are a digital-led finance company, changing the way people and businesses access credit across Nigeria.',
})

export default function AboutPage() {
  return (
    <>
      <Header />
      <main id="top" className="fdt-about-page">
        {/* ================================================================
            SECTION 1: HERO
            ================================================================ */}
        <section className="fdt-section fdt-hero-section">
          <div className="fdt-container">
            <header className="fdt-hero-header">
              <div className="fdt-hero-title-col">
                <h1 className="fdt-hero-h1">
                  Working together for better financial futures
                </h1>
                <p className="fdt-hero-sub">
                  We are a digital-led finance company, changing the way people and businesses access credit.
                </p>
              </div>
            </header>

            <AboutCollage />
          </div>
        </section>

        {/* ================================================================
            SECTION 2: PURPOSE (MISSION & VISION)
            ================================================================ */}
        <section className="fdt-section ab-purpose" aria-labelledby="ab-purpose-title">
          <div className="fdt-container">
            <header className="ab-head">
              <h2 id="ab-purpose-title">What drives everything we do</h2>
              <p>Our mission and vision guide how we serve every employee and every company we partner with.</p>
            </header>

            <div className="ab-panel">
            <div className="ab-mv">
              <article className="ab-mv-card ab-mv-card--mission">
                <div className="ab-mv-index">
                  <span className="ab-mv-num">01</span>
                  <h3>Our mission</h3>
                </div>
                <div className="ab-mv-body">
                  <p className="ab-mv-statement">To provide innovative and customer-focused financial solutions, leveraging technology and exceptional service delivery.</p>
                  <ul className="ab-mv-pillars">
                    <li><span className="ab-mv-pill-ico"><img src={withBase('/images/values/disruption.svg')} alt="" width={26} height={26} loading="lazy" /></span>Innovative solutions</li>
                    <li><span className="ab-mv-pill-ico"><img src={withBase('/images/values/professional-success.svg')} alt="" width={26} height={26} loading="lazy" /></span>Technology-led</li>
                    <li><span className="ab-mv-pill-ico"><img src={withBase('/images/values/reputation.svg')} alt="" width={26} height={26} loading="lazy" /></span>Exceptional service</li>
                  </ul>
                </div>
              </article>

              <article className="ab-mv-card ab-mv-card--vision">
                <div className="ab-mv-index">
                  <span className="ab-mv-num">02</span>
                  <h3>Our vision</h3>
                </div>
                <div className="ab-mv-body">
                  <p className="ab-mv-statement">To be the non-bank lending provider of choice for every Nigerian.</p>
                  <ul className="ab-mv-pillars">
                    <li><span className="ab-mv-pill-ico"><img src={withBase('/images/values/trust.svg')} alt="" width={26} height={26} loading="lazy" /></span>Non-bank lending</li>
                    <li><span className="ab-mv-pill-ico"><img src={withBase('/images/values/target.svg')} alt="" width={26} height={26} loading="lazy" /></span>Provider of choice</li>
                    <li><span className="ab-mv-pill-ico"><img src={withBase('/images/values/peopleFirst.svg')} alt="" width={26} height={26} loading="lazy" /></span>Every Nigerian</li>
                  </ul>
                </div>
              </article>
            </div>

            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 4: OUR LEADERSHIP
            ================================================================ */}
        <section className="fdt-section fdt-leadership-section">
          <div className="fdt-container">
            <header className="fdt-lead-header">
              <div className="fdt-lead-title-col">
                <h2 className="fdt-lead-h2">
                  Discover great people behind Digiit
                </h2>
              </div>
              <div className="fdt-lead-desc-col">
                <p>We are proud to have a team of experienced and dedicated leaders who are committed to exceptional service</p>
              </div>
            </header>

            <LeadersGrid />
          </div>
        </section>

        {/* ================================================================
            SECTION 5: CORE VALUES
            ================================================================ */}
        <CoreValues />

      </main>
      <Footer />
    </>
  )
}
