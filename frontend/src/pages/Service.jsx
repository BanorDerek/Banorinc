import { Link } from 'react-router-dom'
import { photos } from '../data.js'
import { PageHead, Photo, SectionHead, RfqBand } from '../components/Blocks.jsx'
import { ServiceRows } from './SupplyChain.jsx'

export default function Service() {
  return (
    <>
      <PageHead
        crumbs={[[null, 'Services']]}
        title="Services"
        lede="What Banorinc does for clients: procurement and supply, consulting, OEM representation, consortiums and market development. For our own products, see Products."
      />
      <Photo className="page-photo" src={photos.portAerial} alt="Container port at sunset seen from above" eager />

      <section className="section">
        <div className="wrap">
          <SectionHead title="Supply chain" note="Delivered by Banorinc SCS." />
          <ServiceRows />
        </div>
      </section>

      <section className="section section--white">
        <div className="wrap split">
          <Photo src={photos.boardroom} alt="A team meeting around a boardroom table" />
          <div>
            <h2 className="display">Market development</h2>
            <p>
              We partner with manufacturers and businesses to find new markets, open them up and grow
              in them, using what we know from years of buying across these sectors.
            </p>
            <Link className="btn btn--ink" to="/service/market-development">About market development</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <h2 className="display">Software</h2>
            <p>
              We build and run our own apps: Blue Tidy, Circle and Ulondu. If you have a product you
              want built properly, we are open to the right partnership.
            </p>
            <Link className="btn btn--ink" to="/work">See our products</Link>
          </div>
          <Photo src={photos.analyticsDesk} alt="Dashboards on a monitor in an office" />
        </div>
      </section>

      <RfqBand />
    </>
  )
}
