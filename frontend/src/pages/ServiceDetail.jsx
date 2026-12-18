import { Link, useParams, Navigate } from 'react-router-dom'
import { scsServices } from '../data.js'
import { PageHead, Photo, RfqBand } from '../components/Blocks.jsx'

export default function ServiceDetail() {
  const { slug } = useParams()
  const i = scsServices.findIndex((s) => s.slug === slug)
  if (i < 0) return <Navigate to="/service/supply-chain" replace />
  const s = scsServices[i]
  const prev = scsServices[(i - 1 + scsServices.length) % scsServices.length]
  const next = scsServices[(i + 1) % scsServices.length]

  return (
    <>
      <PageHead crumbs={[['/service', 'Services'], ['/service/supply-chain', 'Supply chain'], [null, s.title]]} title={s.title} />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap detail">
          <div>
            <p className="detail__intro">{s.intro}</p>
            <h2>{s.sectionTitle}</h2>
            <p>{s.sectionBody}</p>
            <h2>{s.benefitsTitle}</h2>
            <ul className="ticks" style={{ marginBottom: 32 }}>
              {s.benefits.map((b) => <li key={b}>{b}</li>)}
            </ul>
            <Link to={`/contact?subject=${encodeURIComponent(s.title)}`} className="btn btn--solid">Discuss your requirement</Link>
          </div>
          <Photo src={s.image} alt="" eager />
        </div>
        <div className="wrap" style={{ marginTop: 'clamp(56px, 8vw, 96px)' }}>
          <nav className="pager" aria-label="Other services">
            <Link to={`/service/${prev.slug}`}><small>Previous service</small><strong>{prev.title}</strong></Link>
            <Link to={`/service/${next.slug}`}><small>Next service</small><strong>{next.title}</strong></Link>
          </nav>
        </div>
      </section>
      <RfqBand />
    </>
  )
}
