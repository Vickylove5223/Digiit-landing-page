const Tick = ({ c = '#17a34a' }: { c?: string }) => (
  <svg width="18" height="18" viewBox="0 0 22 22" fill="none" aria-hidden="true">
    <circle cx="11" cy="11" r="10" fill={c} />
    <path d="M6.5 11.3l3 3 6-6.2" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const Bar = ({ title }: { title: string }) => (
  <div className="slc-bar">
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
    <span>{title}</span>
    <i />
  </div>
)

function Phone({ children }: { children: React.ReactNode }) {
  return (
    <div className="slc-stage" aria-hidden="true">
      <div className="slc-phone">
        <span className="slc-notch" />
        <div className="slc-screen">{children}</div>
      </div>
    </div>
  )
}

const STEPS = [
  {
    n: '01',
    title: 'Choose an amount',
    text: 'Staff pick how much they need and how long to repay it. No forms, no paperwork.',
    screen: (
      <>
        <Bar title="Get a Loan" />
        <p className="slc-label">How much do you need?</p>
        <p className="slc-amount"><small>₦</small>8,150,000</p>
        <div className="slc-slider"><i /><b /></div>
        <p className="slc-label">Repay over</p>
        <div className="slc-chips"><span>3 mo</span><span className="on">6 mo</span><span>12 mo</span></div>
        <div className="slc-rows">
          <div><span>Monthly deduction</span><b>₦1,684,333</b></div>
          <div><span>Interest</span><b>3.5% / month</b></div>
        </div>
        <span className="slc-cta">Get ₦8,150,000 now</span>
      </>
    ),
  },
  {
    n: '02',
    title: 'Get approved in minutes',
    text: 'A verified salary means instant approval, with no collateral and no unnecessary documents.',
    screen: (
      <>
        <Bar title="Loan status" />
        <div className="slc-done"><Tick /></div>
        <p className="slc-done-t">Loan approved!</p>
        <p className="slc-done-s">Sent to your bank account</p>
        <p className="slc-amount slc-amount--c"><small>₦</small>8,150,000</p>
        <div className="slc-rows">
          <div><span>Interest</span><b>3.5% / month</b></div>
          <div><span>Collateral</span><b className="ok">None</b></div>
          <div><span>Status</span><b className="ok">Approved</b></div>
        </div>
      </>
    ),
  },
  {
    n: '03',
    title: 'Repay from salary',
    text: 'Digiit funds the loan, and your payroll repays it automatically on payday. Nothing to chase.',
    screen: (
      <>
        <Bar title="Running Loan" />
        <p className="slc-label">Left to pay</p>
        <p className="slc-amount"><small>₦</small>62,500</p>
        <div className="slc-progress"><i /></div>
        <p className="slc-label slc-label--sm">₦87,500 paid · 5 payments left</p>
        <p className="slc-label slc-label--act">Activity</p>
        <div className="slc-act"><span>Salary repayment<small>1 Nov 2026</small></span><b>+₦12,500</b></div>
        <div className="slc-act"><span>Salary repayment<small>1 Oct 2026</small></span><b>+₦12,500</b></div>
        <div className="slc-act"><span>Salary repayment<small>1 Sep 2026</small></span><b>+₦12,500</b></div>
      </>
    ),
  },
]

export default function StaffLoanApp() {
  return (
    <section className="staff-loan">
      <div className="wrap staff-loan-grid">
        <div className="staff-loan-text">
          <h2>With Digiit, your staff can<br />easily take a loan.</h2>
          <p className="sub">
            They repay it monthly, straight from their salary. No collateral. No unnecessary documents.
          </p>
        </div>

        <ol className="slc-grid">
          {STEPS.map(s => (
            <li className="slc-card" key={s.n}>
              <span className="slc-step">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <Phone>{s.screen}</Phone>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
