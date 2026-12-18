import { Link } from 'react-router-dom'
import { ventures, photos } from '../data.js'
import { PageHead, Photo, Status, RfqBand } from '../components/Blocks.jsx'

export default function Businesses() {
  return (
    <>
      <PageHead
        crumbs={[[null, 'Ventures']]}
        title="Ventures"
        lede="Banorinc is a parent company. Each venture solves one problem, has its own customers and is run as its own operation."
      />
      <Photo className="page-photo" src={photos.depot} alt="Delivery trucks at a depot beside a telecoms mast at dusk" eager />
      <section className="section">
        <div className="wrap">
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
          <p style={{ marginTop: 40, color: 'var(--steel)' }}>
            Want to partner on a venture, or bring us an idea? <Link className="text-link" to="/contact?subject=Partnership">Get in touch</Link>.
          </p>
        </div>
      </section>
      <RfqBand />
    </>
  )
}
