import { pageMeta } from '@/lib/seo'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import BlogListing from '@/components/BlogListing'

export const metadata = pageMeta({
  title: 'Blog: Workplace Financial Wellness Insights',
  description:
    'Articles and guides from Digiit on reducing staff turnover, employee financial wellness and NDPR compliance for Nigerian employers.',
  path: '/blog',
  ogTitle: 'Blog & Insights | Digiit',
  ogDescription:
    'Expert thought leadership on workplace financial wellness and corporate lending in Nigeria.',
})

export default function BlogPage() {
  return (
    <>
      <Header />
      <main id="top" className="blog-page-main">
        {/* Blog Hero Header */}
        <section className="blog-hero-section">
          <div className="wrap">
            <div className="blog-hero-content">

              <h1 className="blog-hero-title">
                Insights &amp; Guides
              </h1>

              <p className="blog-hero-lead">
                Actionable insights and guides on workplace financial health.
              </p>
            </div>
          </div>
        </section>

        {/* Blog Posts & Interactive Categories */}
        <section style={{ padding: 'clamp(2rem, 4vw, 3.5rem) 0 clamp(4rem, 6vw, 6rem)' }}>
          <div className="wrap">
            <BlogListing />
          </div>
        </section>

      </main>
      <Footer />
    </>
  )
}
