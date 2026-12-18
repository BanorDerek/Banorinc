import { Link } from 'react-router-dom'
import { photos, marketCapabilities } from '../data.js'
import { PageHead, Photo, SectionHead, RfqBand } from '../components/Blocks.jsx'

const reasons = [
  ['Industry knowledge', 'We buy across Oil & Gas, Telecoms and Manufacturing, so we know how these buyers decide.'],
  ['OEM relationships', 'Working relationships with manufacturers across several industries.'],
  ['Market intelligence', 'Data on demand and competition that shows where the openings are.'],
  ['Execution', 'We carry a plan through to orders, not just a report.'],
]

export default function MarketDevelopment() {
  return (
    <>
      <PageHead
        crumbs={[['/service', 'Services'], [null, 'Market development']]}
        title="Market development"
        lede="We help manufacturers and businesses find new markets, enter them and grow there."
      />
      <Photo className="page-photo" src={photos.boardroom} alt="A team meeting around a boardroom table" eager />

      <section className="section">
        <div className="wrap split">
          <h2 className="display">Growth that starts with buyers</h2>
          <div>
            <p>
              We partner with OEMs and businesses to identify new opportunities, develop new markets and
              drive growth across sectors.
            </p>
            <p>
              Because we buy in these markets ourselves, our advice starts from what buyers actually need
              and how they make decisions, and our plans end in orders.
            </p>
            <Link to="/contact?subject=Market%20development" className="btn btn--solid">Talk to us about a market</Link>
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="wrap">
          <SectionHead title="What we do" />
          <ul className="grid-list grid-list--4">
            {marketCapabilities.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead title="Why partner with us" />
          <ul className="grid-list grid-list--4">
            {reasons.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}
          </ul>
        </div>
      </section>

      <RfqBand title="Ready to grow in a new market?" body="Tell us what you make and where you want to sell it." />
    </>
  )
}
