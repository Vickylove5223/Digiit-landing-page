import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { withBase } from '@/lib/paths'

// A missing page must not be indexed, and must not claim the home page as its canonical URL.
export const metadata: Metadata = {
  title: 'Page not found',
  description: 'The page you were looking for could not be found.',
  robots: { index: false, follow: true },
  alternates: { canonical: null },
}

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="top" className="nf-page">
        <div className="wrap nf-inner">
          <p className="nf-code">404</p>
          <h1>We couldn&apos;t find that page</h1>
          <p className="nf-text">
            The link may be broken or the page may have moved. Try one of these instead.
          </p>
          <div className="nf-links">
            <a href={withBase('/')} className="nf-btn nf-btn--primary">Go to home</a>
            <a href={withBase('/blog')} className="nf-btn">Read the blog</a>
            <a href={withBase('/contact')} className="nf-btn">Contact us</a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
