import { withBase } from '@/lib/paths'
export default function Team() {
  return (
    <section className="team" id="team">
      <div className="wrap">
        <span className="label">Team</span>
        <h2>The people behind Digiit.</h2>
        <div className="team-grid">
          <div className="person">
            <div className="av">WA</div>
            <div>
              <h3>Wole Ajomale</h3>
              <span>Managing Director</span>
            </div>
          </div>
          <div className="support">
            <h3>A dedicated team for every partner company</h3>
            <p>
              From your 48-hour onboarding to everyday questions from HR and staff, a dedicated Digiit contact is with you at every step. We handle risk, administration, capital and compliance, so you don&apos;t have to.
            </p>
            <a className="btn btn-primary" href={withBase('/contact#message')}>Talk to our team</a>
          </div>
        </div>
      </div>
    </section>
  )
}
