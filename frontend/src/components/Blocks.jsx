import { Link } from 'react-router-dom'
import { contact, products } from '../data.js'
import circleIcon from '../assets/brand/circle-icon.webp'
import circleCard from '../assets/brand/circle-card.webp'
import ulonduMark from '../assets/brand/ulondu-mark.png'
import bluetidy from '../assets/brand/bluetidy-logo.png'
import elsewiseScene from '../assets/brand/elsewise-scene.webp'
import elsewiseAda from '../assets/brand/elsewise-ada.webp'
import elsewiseIcon from '../assets/brand/elsewise-icon.webp'

export function Photo({ src, alt, className = '', caption, eager = false, position }) {
  return (
    <figure className={`photo ${className}`} style={{ margin: 0 }}>
      <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} style={position ? { objectPosition: position } : undefined} />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}

export function PageHead({ crumbs = [], title, lede, children }) {
  return (
    <section className="page-head">
      <div className="wrap">
        <ol className="crumbs" aria-label="Breadcrumb" style={{ listStyle: 'none', padding: 0, margin: '0 0 28px' }}>
          <li><Link to="/">Home</Link></li>
          {crumbs.map(([to, label]) => (
            <li key={label}>{to ? <Link to={to}>{label}</Link> : <span aria-current="page">{label}</span>}</li>
          ))}
        </ol>
        <h1 className="display">{title}</h1>
        {lede && <p className="page-head__lede">{lede}</p>}
        {children}
      </div>
    </section>
  )
}

export function SectionHead({ title, note }) {
  return (
    <div className="head">
      <h2 className="display">{title}</h2>
      {note && <p>{note}</p>}
    </div>
  )
}

export function Status({ children }) {
  const text = String(children).toLowerCase()
  const mod = text.includes('beta') ? ' status--beta' : text.includes('development') ? ' status--dev' : ''
  return <span className={`status${mod}`}>{children}</span>
}

export function RfqBand({ title = 'Have an RFQ on your desk?', body = 'Send it over. We usually reply within one business day with a price and a lead time.' }) {
  return (
    <section className="rfq">
      <div className="wrap rfq__inner">
        <div>
          <h2 className="display">{title}</h2>
          <p>{body}</p>
        </div>
        <div>
          <dl>
            <div><dt>Email</dt><dd><a href={contact.emailHref}>{contact.email}</a></dd></div>
            <div><dt>Phone</dt><dd>{contact.phones.map(([n, h], i) => <span key={h}>{i > 0 && <br />}<a href={h}>{n}</a></span>)}</dd></div>
          </dl>
          <Link to="/contact?subject=Request%20for%20Quote" className="btn btn--light">Send an RFQ</Link>
        </div>
      </div>
    </section>
  )
}

/* ---------- Product art ---------- */

function CircleArt() {
  return (
    <div className="phone" role="img" aria-label="Circle invitation screen on an iPhone, with Going, Maybe and Can’t go buttons">
      <div className="phone__screen">
        <img src={circleCard} alt="" />
        <span className="phone__island" />
        <div className="invite">
          <small>You’re invited</small>
          <h4>Ada turns forty</h4>
          <p>Saturday 14 March, 7pm</p>
          <p>The Garden Room, Lekki</p>
          <div className="invite__rsvp"><span>Going</span><span>Maybe</span><span>Can’t go</span></div>
        </div>
        <div className="invite__from">Sent with Circle</div>
      </div>
    </div>
  )
}

// A floor plan in Ulondu's palette: what a traced plan looks like before furnishing.
function UlonduArt() {
  const wall = { stroke: '#f4f2ee', strokeWidth: 6, fill: 'none', strokeLinecap: 'square' }
  const thin = { stroke: 'rgba(244,242,238,.55)', strokeWidth: 1.2, fill: 'none' }
  const furn = { fill: 'rgba(31,142,140,.35)', stroke: '#3fb6b2', strokeWidth: 1.5 }
  const label = { fill: 'rgba(244,242,238,.75)', fontSize: 11, fontFamily: 'Archivo, sans-serif' }
  return (
    <>
      <svg className="plan" viewBox="0 0 520 420" role="img" aria-label="Floor plan of a two-room apartment being furnished in Ulondu">
        <defs>
          <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M20 0H0V20" fill="none" stroke="rgba(244,242,238,.07)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="520" height="420" fill="url(#grid)" />
        {/* outer walls with door gap */}
        <path d="M40 40 H480 V380 H260" {...wall} />
        <path d="M200 380 H40 V40" {...wall} />
        {/* partition */}
        <path d="M300 40 V170" {...wall} />
        <path d="M300 230 V380" {...wall} />
        {/* door swings */}
        <path d="M200 380 A60 60 0 0 1 260 320" {...thin} />
        <path d="M260 380 V320" {...thin} />
        <path d="M300 170 A60 60 0 0 1 360 230" {...thin} />
        {/* windows */}
        <path d="M100 40 H220" stroke="#3fb6b2" strokeWidth="3" />
        <path d="M480 90 V200" stroke="#3fb6b2" strokeWidth="3" />
        {/* living room furniture */}
        <rect x="70" y="250" width="170" height="64" rx="6" {...furn} />
        <rect x="110" y="160" width="90" height="56" rx="4" {...furn} />
        <rect x="70" y="70" width="36" height="110" rx="4" {...furn} />
        <circle cx="250" cy="110" r="18" {...furn} />
        {/* bedroom */}
        <rect x="350" y="230" width="110" height="130" rx="4" {...furn} />
        <rect x="360" y="236" width="40" height="22" rx="3" fill="rgba(244,242,238,.25)" />
        <rect x="410" y="236" width="40" height="22" rx="3" fill="rgba(244,242,238,.25)" />
        <rect x="330" y="60" width="130" height="34" rx="3" {...furn} />
        {/* dimension line */}
        <path d="M40 405 H480 M40 398 V412 M480 398 V412" {...thin} />
        <text x="260" y="400" textAnchor="middle" {...label}>9.20 m</text>
        <text x="155" y="150" textAnchor="middle" {...label}>Living</text>
        <text x="405" y="140" textAnchor="middle" {...label}>Bedroom</text>
      </svg>
      <div className="plan-badge"><img src={ulonduMark} alt="" />Powered by Banorinc</div>
    </>
  )
}

// A moment from Owambe Season: Ada at a party, and a choice to make.
function ElsewiseArt() {
  return (
    <div className="phone" role="img" aria-label="Elsewise on an iPhone: Ada at a party, with two choices to pick from">
      <div className="phone__screen story">
        <img src={elsewiseScene} alt="" loading="lazy" />
        <span className="phone__island" />
        <img className="story__character" src={elsewiseAda} alt="" loading="lazy" />
        <div className="story__line">
          <b>Ada</b>
          <p>The bride’s mother is walking straight at me. Smile, Ada.</p>
        </div>
        <div className="story__choices">
          <span>Greet her first</span>
          <span><i>◆ 15</i> Compliment her gele</span>
        </div>
      </div>
    </div>
  )
}

const art = {
  circle: <CircleArt />,
  ulondu: <UlonduArt />,
  bluetidy: <img src={bluetidy} alt="BlueTidy whale logo" loading="lazy" />,
  elsewise: <ElsewiseArt />,
}
const icons = { circle: circleIcon, ulondu: ulonduMark, bluetidy: null, elsewise: elsewiseIcon }
const ids = { circle: 'circle', ulondu: 'ulondu', bluetidy: 'blue-tidy', elsewise: 'elsewise' }

export function ProductPanel({ id, flip = false, detailed = false }) {
  const p = products[id]
  return (
    <article id={ids[id]} className={`product product--${id}${flip ? ' product--flip' : ''}`} style={{ scrollMarginTop: 72 }}>
      <div className="product__art">{art[id]}</div>
      <div className="product__text">
        <div className="product__name">
          {icons[id] && <img src={icons[id]} alt="" style={id === 'ulondu' ? { objectFit: 'contain', background: '#fff', padding: 6 } : undefined} />}
          <h3 className="display">{p.name}</h3>
        </div>
        <p className="product__line">{p.line}</p>
        <p>{p.body}</p>
        {detailed && (
          <ul className="product__features">
            {p.features.map(([t, d]) => <li key={t}><strong>{t}</strong><span>{d}</span></li>)}
          </ul>
        )}
        <dl className="product__meta">
          <div><dt>Platform</dt><dd>{p.platform}</dd></div>
          <div><dt>Status</dt><dd>{p.status}</dd></div>
        </dl>
        <div className="btn-row">
          {p.appStore && <a className="btn btn--solid" href={p.appStore} target="_blank" rel="noopener noreferrer">Download on the App Store</a>}
          {p.shop && detailed && <Link className="btn btn--line" to={p.shop}>Buy gems</Link>}
          {p.url
            ? <a className="btn btn--line" href={p.url} target="_blank" rel="noopener noreferrer">Use it on the web</a>
            : detailed
              ? <Link className="btn btn--solid" to={`/contact?subject=${encodeURIComponent(p.name + ' early access')}`}>Ask about early access</Link>
              : <Link className="btn btn--solid" to={`/work#${ids[id]}`}>More about {p.name}</Link>}
        </div>
      </div>
    </article>
  )
}
