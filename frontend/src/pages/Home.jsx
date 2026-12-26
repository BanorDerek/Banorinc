import { Link } from 'react-router-dom'
import { ventures, photos, processSteps, stats, clients } from '../data.js'
import { Photo, SectionHead, Status, RfqBand, ProductPanel } from '../components/Blocks.jsx'

export default function Home() {
  return (
    <>
      {/* Hero: the offshore photograph, the headline, and the group as a manifest */}
      <section className="hero">
        <div className="hero__photo">
          <img src={photos.offshore} alt="Offshore production platform lit up at dusk" fetchpriority="high" />
        </div>
        <div className="wrap hero__inner">
          <div>
            <h1 className="display">We supply industry and build software.</h1>
            <p className="hero__lede">
              Banorinc is a Lagos company with two kinds of work. We source and deliver equipment for
              Nigeria’s oil, gas, marine and telecoms operators, and we build apps that people use every day.
            </p>
            <div className="btn-row">
              <Link to="/contact?subject=Request%20for%20Quote" className="btn btn--light">Send an RFQ</Link>
              <Link to="/work" className="btn btn--line-light">See our products</Link>
            </div>
          </div>
          <aside className="ledger-card" aria-labelledby="ledger-title">
            <h2 id="ledger-title">The Banorinc group</h2>
            <ul>
              {ventures.map((v) => (
                <li key={v.name}>
                  <Link to={v.to}>
                    <strong>{v.name}</strong>
                    <span>{v.kind}</span>
                    <em><Status>{v.status}</Status></em>
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* Statement */}
      <section className="section">
        <div className="wrap statement">
          <div className="statement__label">Who we are</div>
          <div className="statement__body">
            <p>
              We started in procurement, buying the parts that keep rigs, vessels and networks running.
              The habits from that work now shape the software we build.
            </p>
            <p>
              Supply chain work teaches you to respect lead times, to measure what you promise and to
              finish the order. Today Banorinc runs Banorinc SCS for industrial clients, and builds
              products of its own: BlueTidy for property hosts, Circle for private groups, and Ulondu
              for interior designers.
            </p>
            <Link to="/about" className="text-link">More about Banorinc</Link>
          </div>
        </div>
      </section>

      {/* Ventures as a manifest */}
      <section className="section section--white">
        <div className="wrap">
          <SectionHead title="Ventures" note="Four businesses under one roof, each run as its own operation." />
          <div className="manifest">
            <div className="manifest__head" aria-hidden="true">
              <span>Name</span><span>Type</span><span>What it does</span><span>Status</span>
            </div>
            {ventures.map((v) => (
              <Link key={v.name} to={v.to} className="manifest__row">
                <h3>{v.name}</h3>
                <span className="kind">{v.kind}</span>
                <p>{v.summary}</p>
                <Status>{v.status}</Status>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Supply chain */}
      <section className="section--ink">
        <div className="scs">
          <Photo className="scs__photo" src={photos.portDusk} alt="Container ship berthed under gantry cranes at dusk" />
          <div className="scs__text">
            <h2 className="display">Banorinc SCS</h2>
            <p>
              Procurement for Oil & Gas, Telecoms, Marine, Manufacturing and Banking. We find the right
              product and the right partner at the right price, and deliver it on time and in full.
            </p>
            <ol className="route">
              {processSteps.map(([t, d]) => (
                <li key={t}><strong>{t}</strong><span>{d.split('.')[0]}.</span></li>
              ))}
            </ol>
            <div className="btn-row">
              <Link to="/service/supply-chain" className="btn btn--light">Our supply chain work</Link>
              <Link to="/service" className="btn btn--line-light">All services</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="section">
        <div className="wrap">
          <SectionHead
            title="Products we’ve built"
            note="Software designed, built and run by Banorinc, from first sketch to the people using it."
          />
        </div>
        <div className="wrap" style={{ maxWidth: 1440 }}>
          <ProductPanel id="circle" />
          <ProductPanel id="ulondu" flip />
          <ProductPanel id="bluetidy" />
          <ProductPanel id="elsewise" flip />
        </div>
      </section>

      {/* Figures and clients */}
      <section className="section section--white">
        <div className="wrap">
          <div className="figures" style={{ marginBottom: 'clamp(64px, 9vw, 120px)' }}>
            {stats.map(([n, l]) => <div key={l}><strong className="display">{n}</strong><span>{l}</span></div>)}
          </div>
          <SectionHead title="Clients and partners" note="Companies we have sourced for, built with and delivered to." />
          <ul className="clients">
            {clients.map((c) => <li key={c.name}><img src={c.logo} alt={c.name} loading="lazy" /></li>)}
          </ul>
        </div>
      </section>

      <RfqBand />
    </>
  )
}
