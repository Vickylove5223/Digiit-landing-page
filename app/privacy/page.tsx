import { pageMeta } from '@/lib/seo'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
export const metadata = pageMeta({
  title: 'Privacy Policy',
  description:
    'How FundiT Finance Limited, operator of Digiit, collects, uses, shares and protects personal data in line with the Nigeria Data Protection Act 2023.',
  path: '/privacy',
  ogTitle: 'Privacy Policy | Digiit by FundiT',
  ogDescription:
    'How we collect, use, share and protect personal data in line with the Nigeria Data Protection Act 2023.',
})

const linkStyle = { color: 'var(--indigo)', fontWeight: 600 }

export default function PrivacyPolicyPage() {
  return (
    <>
      <Header />
      <main id="top" className="legal-page-main">
        <section className="legal-header">
          <div className="wrap">
            <div className="legal-header-inner">
              <h1 className="legal-title">Privacy Policy</h1>
              <p className="legal-lead">
                This Privacy Policy explains how FundiT Finance Limited collects, uses, shares and protects personal data
                when you use Digiit, and the rights available to you under Nigerian data protection law.
              </p>
              <p className="legal-updated">Last updated: 30 November 2026</p>
            </div>
          </div>
        </section>

        <section className="legal-body">
          <div className="wrap legal-layout">
            <article className="legal-content">
              <h2>1. About Us</h2>
              <p>
                Digiit is a salary-backed lending platform operated by <strong>FundiT Finance Limited</strong> (&ldquo;FundiT&rdquo;,
                &ldquo;we&rdquo;, &ldquo;us&rdquo; or &ldquo;our&rdquo;), a company incorporated in Nigeria with its office at
                6, Babatunde Jose Street, Off Ademola Adetokunbo, Victoria Island, Lagos.
              </p>
              <p>
                FundiT works with licensed financial institutions to provide salary-backed loans to employees of partner
                organisations. For some products we act as the lender; for others we act on behalf of a lending partner.
              </p>
              <p>
                This Policy applies to employees who apply for or hold a loan through Digiit, HR and payroll administrators of
                partner organisations, and visitors to our website.
              </p>

              <div className="legal-callout">
                <div className="legal-callout-title">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  Confidentiality of your information
                </div>
                <p>
                  We collect only the information described in Section 2, and we share information about your loan only with
                  the parties listed in Section 4 and only for the purposes stated in this Policy.
                </p>
              </div>

              <h2>2. Information We Collect</h2>
              <p>
                We collect the information needed to verify identity, assess eligibility, provide and administer loans, meet our
                legal obligations and prevent fraud.
              </p>

              <h3>A. Employees and borrowers</h3>
              <ul>
                <li><strong>Identity information:</strong> full name, date of birth, a government-issued identification number (such as NIN, driver&apos;s licence or international passport) and Bank Verification Number (BVN).</li>
                <li><strong>Contact information:</strong> work and personal email addresses, mobile number and residential address.</li>
                <li><strong>Employment and payroll information:</strong> employer name, staff ID, job title, date of employment, net monthly salary and salary account details.</li>
                <li><strong>Loan information:</strong> amounts requested and approved, repayment schedule, outstanding balance and transaction history.</li>
              </ul>

              <h3>B. Partner organisations and HR administrators</h3>
              <ul>
                <li>Company registration details (such as CAC registration).</li>
                <li>Names and contact details of authorised signatories and HR or payroll contacts.</li>
                <li>Staff information needed to confirm employment status and process payroll deductions.</li>
              </ul>

              <h3>C. Website and device information</h3>
              <ul>
                <li>IP address, browser type, operating system and similar technical information, and the cookies described in our <a href="/cookies" style={linkStyle}>Cookie Policy</a>.</li>
              </ul>

              <h2>3. Lawful Bases for Processing</h2>
              <p>
                We process personal data under the <strong>Nigeria Data Protection Act 2023</strong> (NDPA) and related regulations
                on the following lawful bases:
              </p>
              <div className="legal-table-wrap">
                <table className="legal-table">
                  <thead>
                    <tr>
                      <th>Purpose</th>
                      <th>Lawful basis</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Assessing applications, providing loans and managing repayments</td>
                      <td>Performance of a contract</td>
                    </tr>
                    <tr>
                      <td>Identity verification, anti-money laundering checks and regulatory reporting</td>
                      <td>Compliance with a legal obligation</td>
                    </tr>
                    <tr>
                      <td>Arranging payroll deductions with your employer</td>
                      <td>Performance of a contract</td>
                    </tr>
                    <tr>
                      <td>Fraud prevention, information security and service improvement</td>
                      <td>Legitimate interests</td>
                    </tr>
                    <tr>
                      <td>Sending optional updates and educational content</td>
                      <td>Consent, which you may withdraw at any time</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2>4. How We Share Information</h2>
              <p>
                We do not sell personal data. We share it only where necessary, with:
              </p>
              <ol>
                <li><strong>Lending partners:</strong> licensed financial institutions that fund or provide loans, for credit assessment and disbursement.</li>
                <li><strong>Your employer:</strong> the information needed to process payroll deductions, such as the deduction amount and schedule. We do not share the purpose of your loan with your employer.</li>
                <li><strong>Credit bureaus:</strong> licensed credit bureaus, where reporting is required or permitted by law.</li>
                <li><strong>Service providers:</strong> companies that provide hosting, identity verification, payment and communication services to us, under written agreements that require them to protect the data.</li>
                <li><strong>Authorities:</strong> regulators, law enforcement agencies or courts, where we are legally required to do so.</li>
              </ol>

              <h2>5. How We Protect Information</h2>
              <p>
                We use appropriate technical and organisational measures to protect personal data against unauthorised access,
                loss or misuse. These include encryption of data in transit and at rest, access controls based on job role,
                authentication requirements for staff access, logging of access to systems, and regular review of our security
                arrangements.
              </p>

              <h2>6. How Long We Keep Information</h2>
              <p>
                We keep personal data for as long as your account or loan is active. After a loan is fully repaid or an account is
                closed, we keep the records we are required to keep by law, generally for at least five (5) years, after which they
                are deleted or anonymised.
              </p>

              <h2>7. Your Rights</h2>
              <p>
                Subject to the conditions and exceptions in the NDPA, you have the right to:
              </p>
              <ul>
                <li>access the personal data we hold about you;</li>
                <li>ask us to correct inaccurate or incomplete data;</li>
                <li>ask us to delete data we no longer need to keep;</li>
                <li>object to or ask us to restrict certain processing, including direct marketing;</li>
                <li>receive your data in a structured, commonly used format;</li>
                <li>withdraw consent where processing is based on consent; and</li>
                <li>lodge a complaint with the <strong>Nigeria Data Protection Commission</strong> (NDPC).</li>
              </ul>
              <p>
                To exercise any of these rights, contact us using the details below. We may need to verify your identity before
                responding.
              </p>

              <h2>8. Changes to this Policy</h2>
              <p>
                We may update this Policy from time to time. The current version, with its date of last update, will always be
                available on this page.
              </p>

              <h2>9. Contact Us</h2>
              <div className="legal-callout">
                <div className="legal-callout-title">Data Protection Officer, FundiT Finance Limited</div>
                <p>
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
