import { pageMeta } from '@/lib/seo'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
export const metadata = pageMeta({
  title: 'Cookie Policy',
  description:
    'How Digiit, operated by FundiT Finance Limited, uses cookies and similar technologies, and how you can manage them.',
  path: '/cookies',
  ogTitle: 'Cookie Policy | Digiit by FundiT',
  ogDescription: 'How we use cookies and similar technologies, and how you can manage them.',
})

const linkStyle = { color: 'var(--indigo)', fontWeight: 600 }

export default function CookiePolicyPage() {
  return (
    <>
      <Header />
      <main id="top" className="legal-page-main">
        <section className="legal-header">
          <div className="wrap">
            <div className="legal-header-inner">
              <h1 className="legal-title">Cookie Policy</h1>
              <p className="legal-lead">
                This Cookie Policy explains how FundiT Finance Limited uses cookies and similar technologies on the Digiit
                website and services, and how you can manage them.
              </p>
              <p className="legal-updated">Last updated: 30 November 2026</p>
            </div>
          </div>
        </section>

        <section className="legal-body">
          <div className="wrap legal-layout">
            <article className="legal-content">
              <h2>1. What Cookies Are</h2>
              <p>
                Cookies are small text files stored on your device when you visit a website. They allow the website to work
                properly, keep it secure and remember certain settings. Similar technologies, such as local storage, work in a
                comparable way. In this Policy we refer to all of them as &ldquo;cookies&rdquo;.
              </p>

              <h2>2. How We Use Cookies</h2>
              <p>
                We use cookies to operate our services securely and to understand how they perform. We do not use cookies for
                third-party advertising.
              </p>
              <div className="legal-table-wrap">
                <table className="legal-table">
                  <thead>
                    <tr>
                      <th>Category</th>
                      <th>Purpose</th>
                      <th>Typical duration</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Strictly necessary</strong></td>
                      <td>Enable core functions such as signing in, keeping sessions secure and protecting forms against misuse. These cannot be switched off without affecting the service.</td>
                      <td>Session, or up to 30 days</td>
                    </tr>
                    <tr>
                      <td><strong>Security</strong></td>
                      <td>Help detect and prevent fraudulent activity and unauthorised access to accounts.</td>
                      <td>Session, or up to 90 days</td>
                    </tr>
                    <tr>
                      <td><strong>Functional</strong></td>
                      <td>Remember choices you make, such as dismissed notices or display preferences.</td>
                      <td>Up to 12 months</td>
                    </tr>
                    <tr>
                      <td><strong>Performance</strong></td>
                      <td>Collect aggregated information about how the website is used and how it performs, so we can improve it.</td>
                      <td>Up to 6 months</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2>3. First-Party and Third-Party Cookies</h2>
              <ul>
                <li><strong>First-party cookies</strong> are set by Digiit.</li>
                <li><strong>Third-party cookies</strong> may be set by service providers that support our services, such as hosting, security and payment providers. These providers are bound by agreements that restrict how they may use information.</li>
              </ul>

              <h2>4. Managing Cookies</h2>
              <p>
                You can accept, block or delete cookies through your browser settings:
              </p>
              <ul>
                <li><strong>Google Chrome:</strong> Settings &gt; Privacy and security &gt; Third-party cookies</li>
                <li><strong>Apple Safari:</strong> Settings &gt; Privacy &gt; Manage Website Data</li>
                <li><strong>Mozilla Firefox:</strong> Settings &gt; Privacy &amp; Security &gt; Cookies and Site Data</li>
                <li><strong>Microsoft Edge:</strong> Settings &gt; Cookies and site permissions</li>
              </ul>
              <p>
                If you block strictly necessary cookies, some parts of our services, such as signing in or submitting an
                application, may not work.
              </p>

              <h2>5. Changes to this Policy</h2>
              <p>
                We may update this Policy from time to time. The current version, with its date of last update, will always be
                available on this page.
              </p>

              <h2>6. Contact Us</h2>
              <p>
                For questions about this Policy or our use of cookies, please contact us. For more information on how we handle
                personal data, see our <a href="/privacy" style={linkStyle}>Privacy Policy</a>.
              </p>
              <div className="legal-callout">
                <p>
                  <strong>FundiT Finance Limited</strong><br />
                  6, Babatunde Jose Street, Off Ademola Adetokunbo, Victoria Island, Lagos, Nigeria<br />
                  <strong>Email:</strong> <a href="mailto:support@digiit.com.ng" style={linkStyle}>support@digiit.com.ng</a><br />
                  <strong>Telephone:</strong> <a href="tel:+2347086429380" style={linkStyle}>0708 642 9380</a>
                </p>
              </div>
            </article>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
