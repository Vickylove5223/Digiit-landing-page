import { pageMeta } from '@/lib/seo'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
export const metadata = pageMeta({
  title: 'Complaints Policy',
  description:
    'How to make a complaint to Digiit, operated by FundiT Finance Limited, how we handle it, and how to escalate it if you are not satisfied.',
  path: '/complaints',
  ogTitle: 'Complaints Policy | Digiit by FundiT',
  ogDescription: 'How to make a complaint, how we handle it, and how to escalate it if you are not satisfied.',
})

const linkStyle = { color: 'var(--indigo)', fontWeight: 600 }

export default function ComplaintsPolicyPage() {
  return (
    <>
      <Header />
      <main id="top" className="legal-page-main">
        <section className="legal-header">
          <div className="wrap">
            <div className="legal-header-inner">
              <h1 className="legal-title">Complaints Policy</h1>
              <p className="legal-lead">
                This Policy explains how to make a complaint about Digiit, how we will handle it, and what you can do if you are
                not satisfied with our response.
              </p>
              <p className="legal-updated">Last updated: 30 November 2026</p>
            </div>
          </div>
        </section>

        <section className="legal-body">
          <div className="wrap legal-layout">
            <article className="legal-content">
              <h2>1. Our Approach</h2>
              <p>
                <strong>FundiT Finance Limited</strong> (&ldquo;FundiT&rdquo;), the operator of Digiit, aims to handle every complaint
                fairly, consistently and promptly, in line with applicable consumer protection requirements, including the
                Federal Competition and Consumer Protection Act 2018.
              </p>
              <p>
                Making a complaint will not affect how we treat you or any loan you hold with us.
              </p>

              <h2>2. What You Can Complain About</h2>
              <p>
                You may complain about any aspect of our service, including:
              </p>
              <ul>
                <li>loan amounts, charges, interest or repayment schedules;</li>
                <li>payroll deductions, including their timing or amount;</li>
                <li>delays or errors in our service, or problems using our website or app;</li>
                <li>how we have handled your personal data; and</li>
                <li>the conduct of our staff or representatives.</li>
              </ul>

              <h2>3. How to Make a Complaint</h2>
              <div className="legal-table-wrap">
                <table className="legal-table">
                  <thead>
                    <tr>
                      <th>Channel</th>
                      <th>Details</th>
                      <th>Availability</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Email</strong></td>
                      <td><a href="mailto:support@digiit.com.ng" style={linkStyle}>support@digiit.com.ng</a></td>
                      <td>Any time; handled on business days</td>
                    </tr>
                    <tr>
                      <td><strong>Telephone and WhatsApp</strong></td>
                      <td>
                        <a href="tel:+2347086429380" style={linkStyle}>0708 642 9380</a>
                        {' · '}
                        <a
                          href="https://wa.me/2347086429380?text=Hello%20Digiit%2C%20I%20would%20like%20to%20make%20a%20complaint."
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ color: '#128C7E', fontWeight: 600 }}
                        >
                          WhatsApp
                        </a>
                      </td>
                      <td>Monday to Friday, 8:00 am to 5:00 pm (WAT)</td>
                    </tr>
                    <tr>
                      <td><strong>Letter</strong></td>
                      <td>
                        Complaints Unit, FundiT Finance Limited<br />
                        6, Babatunde Jose Street, Off Ademola Adetokunbo, Victoria Island, Lagos
                      </td>
                      <td>Processed on business days</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                To help us resolve your complaint quickly, please include your full name, registered phone number, employer name,
                loan reference (if you have one), a description of the issue and any supporting documents, such as payslips or
                payment receipts.
              </p>

              <h2>4. How We Handle Complaints</h2>
              <p>
                We will acknowledge your complaint within <strong>one (1) business day</strong> and give you a reference number.
              </p>

              <h3>Stage 1: Initial review</h3>
              <p>
                A member of our customer operations team will investigate your complaint and aim to respond within{' '}
                <strong>two (2) business days</strong>.
              </p>

              <h3>Stage 2: Management review</h3>
              <p>
                If the matter is complex, or you are not satisfied with our Stage 1 response, it will be reviewed by senior
                management, who will aim to respond within <strong>five (5) business days</strong>.
              </p>

              <h3>Stage 3: Final response</h3>
              <p>
                If you remain dissatisfied, your complaint will be referred to our executive management for a final written
                response, which we aim to provide within <strong>ten (10) business days</strong> of the referral.
              </p>
              <p>
                If we need more time at any stage, we will tell you why and when you can expect a response.
              </p>

              <h2>5. Payroll Deduction Errors</h2>
              <p>
                If you believe an incorrect amount has been deducted from your salary, please contact us as soon as possible. We
                will verify the deduction with your employer&apos;s payroll team as a priority and, where an over-deduction is
                confirmed, arrange a refund to your salary account promptly and at no cost to you.
              </p>

              <h2>6. External Escalation</h2>
              <p>
                If you are not satisfied with our final response, you may refer your complaint to the relevant authority:
              </p>
              <ul>
                <li>
                  <strong>Federal Competition and Consumer Protection Commission (FCCPC)</strong><br />
                  Plot 1965, C.O. Mojekwu Street, Mabushi, Abuja<br />
                  <a href="https://fccpc.gov.ng" target="_blank" rel="noopener noreferrer" style={linkStyle}>fccpc.gov.ng</a>
                </li>
                <li>
                  <strong>Central Bank of Nigeria, Consumer Protection Department</strong> (for products provided by a CBN-licensed
                  institution)<br />
                  Central Business District, Abuja<br />
                  <a href="https://www.cbn.gov.ng" target="_blank" rel="noopener noreferrer" style={linkStyle}>cbn.gov.ng</a>
                </li>
                <li>
                  <strong>Nigeria Data Protection Commission (NDPC)</strong> (for complaints about personal data)<br />
                  <a href="https://ndpc.gov.ng" target="_blank" rel="noopener noreferrer" style={linkStyle}>ndpc.gov.ng</a>
                </li>
              </ul>

              <h2>7. Learning from Complaints</h2>
              <p>
                We record and review complaints regularly to identify their causes and improve our services.
              </p>

              <div className="legal-callout">
                <p>
                  <strong>Following up on an existing complaint?</strong><br />
                  Email <a href="mailto:support@digiit.com.ng" style={linkStyle}>support@digiit.com.ng</a> quoting your reference
                  number, or call <a href="tel:+2347086429380" style={linkStyle}>0708 642 9380</a> during business hours.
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
