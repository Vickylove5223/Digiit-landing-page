import { pageMeta } from '@/lib/seo'
import { withBase } from '@/lib/paths'
import ApplicationForm from '@/components/ApplicationForm'

export const metadata = pageMeta({
  title: 'Apply for a Salary-Backed Loan or Partner With Us',
  description:
    'Apply for a salary-backed loan or register your organization as a corporate partner with Digiit. Fast, confidential, and 100% compliant.',
  path: '/apply',
  ogTitle: 'Apply Now | Digiit',
  ogDescription:
    'Instant salary-backed credit for employees and zero-liability partnership for Nigerian employers.',
})

export default function ApplyPage() {
  return (
    <>
      <main id="top" className="apply-page-main apply-split-page">
        <div className="apply-split">
          <div className="apply-split-left">
            <a href={withBase('/')} className="apply-split-brand" aria-label="Digiit home">
              <img src={withBase('/brand/digiit-icon-colour.svg')} alt="" width={34} height={46} />
            </a>
            <h1 className="apply-split-title">Start your application.</h1>
            <p className="apply-split-sub">
              Fill in the details below and we&apos;ll get back to you within 24 hours.
            </p>
            <div className="ap-body"><ApplicationForm /></div>
          </div>
          <aside className="apply-split-right">
            <div className="apply-split-pitch">
              <h2>Financial peace of mind for your whole team.</h2>
              <p>
                Instant, private salary-backed loans that repay automatically on payday. No collateral and no
                embarrassing calls.
              </p>
            </div>
            <img
              src={withBase('/images/hero-team.webp')}
              alt=""
              width={1170}
              height={780}
              fetchPriority="high"
            />
          </aside>
        </div>
      </main>
    </>
  )
}
