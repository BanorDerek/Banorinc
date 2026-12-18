import { Link } from 'react-router-dom'
import { photos, scsServices, processSteps, sectors, principles } from '../data.js'
import { PageHead, Photo, SectionHead, RfqBand } from '../components/Blocks.jsx'

export function ServiceRows() {
  return (
    <ul className="service-rows">
      {scsServices.map((s) => (
        <li key={s.slug}>
          <Link to={`/service/${s.slug}`}>
            <Photo src={s.image} alt="" />
            <div>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
            <span className="more">Read more</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

export default function SupplyChain() {
  return (
    <>
      <PageHead
        crumbs={[['/service', 'Services'], [null, 'Supply chain']]}
        title="Banorinc SCS"
        lede="Supply chain solutions for Nigeria’s core industries. We connect Oil & Gas, Telecoms, Marine, Manufacturing and Banking clients with the right products, partners and prices, on time and in full."
      >
        <div className="btn-row" style={{ marginTop: 32 }}>
          <Link to="/contact?subject=Request%20for%20Quote" className="btn btn--solid">Send an RFQ</Link>
        </div>
      </PageHead>
      <Photo className="page-photo" src={photos.pipelines} alt="Pipelines running toward an offshore rig at sunset" eager />

      <section className="section">
        <div className="wrap split">
          <h2 className="display">Sourcing is where the value is.</h2>
          <div>
            <p>
              Our team is made up of experienced supply chain professionals. Our strength is sourcing widely
              and negotiating hard, so our clients get the best value for the money they spend.
            </p>
            <p>
              Our expertise covers several sectors, which lets us answer RFQs quickly. We do more than
              purchase to pay: every order comes with the added services that make it easier to receive,
              install and run what you bought.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="wrap">
          <SectionHead title="How an order moves" note="From the RFQ landing in our inbox to the goods arriving at your site." />
          <ol className="steps">
            {processSteps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead title="Services" note="Four ways we work with clients and manufacturers." />
          <ServiceRows />
        </div>
      </section>

      <section className="section section--ink">
        <div className="wrap">
          <SectionHead title="Sectors we supply" note="What we source most often, by industry." />
          <ul className="grid-list">
            {sectors.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <Photo src={photos.factoryLine} alt="Robotic welding line in a vehicle factory" />
          <div>
            <h2 className="display">What drives SCS</h2>
            <ul className="ticks" style={{ marginTop: 24 }}>
              {principles.map(([t, d]) => <li key={t}><strong>{t}.</strong> {d}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <RfqBand />
    </>
  )
}
