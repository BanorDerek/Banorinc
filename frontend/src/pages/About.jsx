import { Link } from 'react-router-dom'
import { photos, principles, stats } from '../data.js'
import { PageHead, Photo, SectionHead, RfqBand } from '../components/Blocks.jsx'

export default function About() {
  return (
    <>
      <PageHead
        crumbs={[[null, 'About']]}
        title="A procurement company that learned to build software"
        lede="Banorinc began as a supply chain company in Lagos. It is now a parent company for businesses that solve practical problems, in industry and in everyday life."
      />
      <Photo className="page-photo" src={photos.plantHandshake} alt="An engineer and a client shaking hands on a factory floor" eager position="50% 35%" />

      <section className="section">
        <div className="wrap split">
          <div>
            <h2 className="display">Where we started</h2>
          </div>
          <div>
            <p>
              Our first business, Banorinc SCS, sources and delivers equipment for Oil & Gas, Telecoms,
              Marine, Manufacturing and Banking clients. The work is unglamorous and exacting: clear
              specifications, honest prices, and orders that arrive when we said they would.
            </p>
            <p>
              The same discipline now goes into the software we build. Blue Tidy, Circle and Ulondu each
              began with a problem someone on the team had, and each is run by the people who built it.
            </p>
            <Link className="text-link" to="/businesses">See all ventures</Link>
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="wrap">
          <SectionHead title="How we work" note="The principles behind our supply chain business, and most of what we do elsewhere." />
          <ul className="grid-list">
            {principles.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <Photo src={photos.community} alt="Community members joining hands at an empowerment project" />
          <div>
            <h2 className="display">In numbers</h2>
            <div className="figures figures--2" style={{ marginTop: 24 }}>
              {stats.map(([n, l]) => <div key={l}><strong className="display">{n}</strong><span>{l}</span></div>)}
            </div>
          </div>
        </div>
      </section>

      <RfqBand title="Work with us" body="Whether you have an RFQ, a market to enter or a product to build, start with a message to our Lagos office." />
    </>
  )
}
