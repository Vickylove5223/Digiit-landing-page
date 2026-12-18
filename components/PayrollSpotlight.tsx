'use client'
import { withBase } from '@/lib/paths'
import { useEffect, useRef, useState } from 'react'

// Fixed design canvas, scaled to whatever width it is given.
const W = 600
const H = 640

function ScaleBox({ children }: { children: React.ReactNode }) {
  const outer = useRef<HTMLDivElement>(null)
  const [s, setS] = useState(1)
  useEffect(() => {
    const o = outer.current
    if (!o) return
    const update = () => setS(Math.min(1.3, (o.clientWidth || W) / W))
    update()
    const ro = new ResizeObserver(update)
    ro.observe(o)
    return () => ro.disconnect()
  }, [])
  return (
    <div ref={outer} className="pv-scale" style={{ height: H * s }}>
      <div style={{ width: W, height: H, transform: `scale(${s})`, transformOrigin: 'top left' }}>{children}</div>
    </div>
  )
}

const ROWS = [
  { d: '25 Nov', n: 'Adaeze Okafor', a: '₦85,000', s: 'Running Loan', k: 'ok' },
  { d: '25 Nov', n: 'Tunde Bakare', a: '₦42,500', s: 'Liquidated', k: 'liq' },
  { d: '25 Nov', n: 'Chioma Eze', a: '₦120,000', s: 'Running Loan', k: 'ok' },
  { d: '25 Nov', n: 'Ibrahim Musa', a: '₦64,300', s: 'Running Loan', k: 'ok' },
  { d: '25 Nov', n: 'Ngozi Nwosu', a: '₦38,000', s: 'Running Loan', k: 'ok' },
  { d: '25 Nov', n: 'Seun Adeyemi', a: '₦97,750', s: 'Running Loan', k: 'ok' },
]

const Icon = ({ d }: { d: string }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
)

export default function PayrollSpotlight() {
  return (
    <ScaleBox>
      <div className="pv">
        <div className="pd">
          <nav className="pd-rail" aria-hidden="true">
            <img className="pd-logo" src={withBase('/brand/digiit-icon-colour.svg')} alt="" width={26} height={26} />
            <span className="on"><Icon d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" /></span>
            <span><Icon d="M17 3l4 4-4 4M21 7H8M7 21l-4-4 4-4M3 17h13" /></span>
            <span><Icon d="M3 7h18v12H3zM3 11h18" /></span>
            <span><Icon d="M16 11a4 4 0 1 0-8 0M4 21a8 8 0 0 1 16 0" /></span>
          </nav>

          <div className="pd-main">
            <div className="pd-top">
              <h4>Staff loans</h4>
              <span className="pd-chip">November payroll</span>
            </div>

            <div className="pd-stats">
              <div className="pd-stat pd-stat--hero">
                <i className="pd-ico"><Icon d="M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></i>
                <small>Upcoming deduction</small>
                <b>₦7,234,456</b>
                <span>24 staff salaries</span>
              </div>
              <div className="pd-stat">
                <i className="pd-ico pd-ico--blue"><Icon d="M3 5h18v16H3zM3 10h18M8 3v4M16 3v4" /></i>
                <small>Repayment date</small>
                <b>Nov 25</b>
                <span>On payday</span>
              </div>
              <div className="pd-stat">
                <i className="pd-ico pd-ico--green"><Icon d="M12 3l8 3v6c0 4.5-3.2 8.2-8 9-4.8-.8-8-4.5-8-9V6zM9 12l2.2 2.2L15.5 10" /></i>
                <small>Repayment cover</small>
                <b className="pd-green">Protected</b>
                <span>Digiit carries risk</span>
              </div>
            </div>

            <div className="pd-table">
              {ROWS.map(r => (
                <div className="pd-tr" key={r.n}>
                  <span className="pd-date">{r.d}</span>
                  <span className="pd-name">{r.n}</span>
                  <span className="pd-amt">{r.a}</span>
                  <span className={`pd-pill pd-pill--${r.k}`}>{r.s}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* confirmation card */}
        <div className="pv-ok">
          <span className="pv-tick" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
          </span>
          <b>Deductions approved!</b>
          <small>Total deducted on payday</small>
          <strong>₦7,234,456.00</strong>
        </div>
      </div>
    </ScaleBox>
  )
}
