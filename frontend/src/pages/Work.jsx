import { Link } from 'react-router-dom'
import { PageHead, ProductPanel } from '../components/Blocks.jsx'

export default function Work() {
  return (
    <>
      <PageHead
        crumbs={[[null, 'Products']]}
        title="Products we’ve built"
        lede="Banorinc designs, builds and runs its own software. Each product started with a problem one of us had, and each one is still run by the team that built it."
      />
      <div className="wrap" style={{ maxWidth: 1440, paddingBottom: 'clamp(64px, 9vw, 120px)' }}>
        <ProductPanel id="circle" detailed />
        <ProductPanel id="ulondu" flip detailed />
        <ProductPanel id="bluetidy" detailed />
        <ProductPanel id="elsewise" flip detailed />
      </div>
      <section className="section section--white">
        <div className="wrap split">
          <h2 className="display" style={{ fontSize: 'var(--t-2xl)' }}>Have a product in mind?</h2>
          <div>
            <p style={{ fontSize: 'var(--t-md)', lineHeight: 1.5 }}>
              We work with founders and operators who know their problem well and want a team that will
              build it properly and stay with it after launch. Tell us what you are trying to solve.
            </p>
            <Link to="/contact?subject=New%20product" className="btn btn--ink">Start a conversation</Link>
          </div>
        </div>
      </section>
    </>
  )
}
