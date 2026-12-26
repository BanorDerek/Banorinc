import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Nav from './components/Nav.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Businesses from './pages/Businesses.jsx'
import Work from './pages/Work.jsx'
import Service from './pages/Service.jsx'
import SupplyChain from './pages/SupplyChain.jsx'
import MarketDevelopment from './pages/MarketDevelopment.jsx'
import ServiceDetail from './pages/ServiceDetail.jsx'
import Contact from './pages/Contact.jsx'
import ElsewiseShop from './pages/ElsewiseShop.jsx'

// Scroll to the top on page change, or to the #section when the link has one.
function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) { el.scrollIntoView(); return }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <ScrollManager />
      <Nav />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/businesses" element={<Businesses />} />
          <Route path="/work" element={<Work />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/elsewise" element={<ElsewiseShop />} />
          <Route path="/service" element={<Service />} />
          <Route path="/service/supply-chain" element={<SupplyChain />} />
          <Route path="/service/technology-platforms" element={<Navigate to="/work" replace />} />
          <Route path="/service/market-development" element={<MarketDevelopment />} />
          <Route path="/service/:slug" element={<ServiceDetail />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
