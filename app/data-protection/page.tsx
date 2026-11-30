import { pageMeta } from '@/lib/seo'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
export const metadata = pageMeta({
  title: 'Data Protection Policy',
  description:
    'How FundiT Finance Limited protects personal data processed through Digiit, in line with the Nigeria Data Protection Act 2023.',
  path: '/data-protection',
  ogTitle: 'Data Protection Policy | Digiit by FundiT',
  ogDescription:
    'The principles, safeguards and procedures we apply to personal data processed through Digiit.',
})

const linkStyle = { color: 'var(--indigo)', fontWeight: 600 }

export default function DataProtectionPage() {
  return (
    <>
      <Header />
      <main id="top" className="legal-page-main">
        <section className="legal-header">
          <div className="wrap">
            <div className="legal-header-inner">
              <h1 className="legal-title">Data Protection Policy</h1>
              <p className="legal-lead">
                This Policy sets out the principles, safeguards and procedures FundiT Finance Limited applies to personal data
                processed through Digiit.
              </p>
              <p className="legal-updated">Last updated: 30 November 2026</p>
            </div>
          </div>
        </section>

        <section className="legal-body">
          <div className="wrap legal-layout">
            <article className="legal-content">
              <h2>1. Scope and Legal Framework</h2>
              <p>
                <strong>FundiT Finance Limited</strong> (&ldquo;FundiT&rdquo;), the operator of Digiit, processes personal data in
                accordance with the <strong>Nigeria Data Protection Act 2023</strong> (NDPA) and regulations and guidance issued by
                the Nigeria Data Protection Commission (NDPC).
              </p>
              <p>
                This Policy applies to all personal data processed in connection with Digiit, including data relating to
                employees, partner organisations and website visitors. It should be read together with our{' '}
                <a href="/privacy" style={linkStyle}>Privacy Policy</a>.
              </p>

              <h2>2. Data Protection Principles</h2>
              <p>
                We apply the following principles to all processing of personal data:
              </p>
              <ul>
                <li><strong>Lawfulness, fairness and transparency:</strong> data is processed on a lawful basis and in a way that is clear to the people it relates to.</li>
                <li><strong>Purpose limitation:</strong> data is collected for specified purposes and not used in ways that are incompatible with them.</li>
                <li><strong>Data minimisation:</strong> we collect only the data that is adequate and necessary for those purposes.</li>
                <li><strong>Accuracy:</strong> we take reasonable steps to keep data accurate and up to date.</li>
                <li><strong>Storage limitation:</strong> data is kept only as long as necessary, including to meet legal record-keeping obligations.</li>
                <li><strong>Integrity and confidentiality:</strong> data is protected by appropriate security measures.</li>
                <li><strong>Accountability:</strong> we maintain records and controls that demonstrate compliance.</li>
              </ul>

              <h2>3. Information Shared with Employers</h2>
              <p>
                Partner organisations receive the information needed to administer payroll deductions, such as the deduction amount
                and repayment schedule for each participating employee. We do not share the purpose of an employee&apos;s loan with
                their employer.
              </p>

              <h2>4. Security Measures</h2>
              <p>
                We maintain technical and organisational measures appropriate to the sensitivity of the data we process, including:
              </p>
              <ul>
                <li>encryption of data in transit and at rest;</li>
                <li>role-based access controls, so staff can access only the data they need for their work;</li>
                <li>strong authentication for access to internal systems;</li>
                <li>logging and monitoring of access to systems holding personal data;</li>
                <li>protection of sensitive identifiers such as BVN; and</li>
                <li>periodic review and testing of our security arrangements.</li>
              </ul>

              <h2>5. Partner Organisations</h2>
              <p>
                Before onboarding a partner organisation, we put in place a written agreement that sets out each party&apos;s
                responsibilities for personal data, including:
              </p>
              <ol>
                <li>the roles of FundiT and the partner organisation under the NDPA;</li>
                <li>the employee information the partner organisation provides to confirm employment and process deductions;</li>
                <li>the purposes for which that information may be used; and</li>
                <li>confidentiality and security obligations for both parties.</li>
              </ol>

              <h2>6. Service Providers</h2>
              <p>
                Where we use third parties to process personal data on our behalf (for example, hosting or identity verification
                providers), we engage them under written agreements that require them to process the data only on our instructions
                and to protect it appropriately.
              </p>

              <h2>7. Personal Data Breaches</h2>
              <p>
                We maintain a procedure for identifying, containing and investigating personal data breaches. Where a breach is
                likely to result in a risk to the rights and freedoms of individuals, we will notify the NDPC within{' '}
                <strong>72 hours</strong> of becoming aware of it, as required by the NDPA, and inform affected individuals without
                undue delay where required.
              </p>

              <h2>8. Data Subject Requests</h2>
              <p>
                Individuals may request access to, correction of or deletion of their personal data, and may exercise the other
                rights described in our <a href="/privacy" style={linkStyle}>Privacy Policy</a>.
              </p>
              <div className="legal-callout">
                <p>
                  <strong>How to make a request:</strong> email <a href="mailto:support@digiit.com.ng" style={linkStyle}>support@digiit.com.ng</a>{' '}
                  with your full name, employer name, contact details and the nature of your request.<br />
                  <strong>Response time:</strong> we respond within the period required by law. Requests are free of charge, except
                  where the law permits a fee for requests that are manifestly unfounded or excessive.
                </p>
              </div>

              <h2>9. Review of this Policy</h2>
              <p>
                We review this Policy periodically and update it to reflect changes in law or in how we process personal data.
              </p>

              <h2>10. Contact</h2>
              <p>
                <strong>Data Protection Officer</strong><br />
                FundiT Finance Limited<br />
                6, Babatunde Jose Street, Off Ademola Adetokunbo, Victoria Island, Lagos, Nigeria<br />
                <strong>Email:</strong> <a href="mailto:support@digiit.com.ng" style={linkStyle}>support@digiit.com.ng</a><br />
                <strong>Telephone:</strong> <a href="tel:+2347086429380" style={linkStyle}>0708 642 9380</a>
              </p>
            </article>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
