import { NavLink, Link, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import mark from '../assets/brand/mark-blue.png'

const links = [
  ['/businesses', 'Ventures'],
  ['/work', 'Products'],
  ['/service/supply-chain', 'Supply chain'],
  ['/about', 'About'],
  ['/contact', 'Contact'],
]

export function Brand({ light = false }) {
  return (
    <Link to="/" className="brand" aria-label="Banorinc home">
      <img src={mark} alt="" width="30" height="34" style={light ? { filter: 'brightness(0) invert(1)' } : undefined} />
      <span>Banorinc</span>
    </Link>
  )
}

export default function Nav() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ''; document.removeEventListener('keydown', onKey) }
  }, [open])

  const items = links.map(([to, label]) => (
    <NavLink key={to} to={to} className={({ isActive }) => (isActive ? 'active' : undefined)}>{label}</NavLink>
  ))

  return (
    <header className="nav">
      <div className="wrap nav__inner">
        <Brand />
        <nav className="nav__links" aria-label="Main">
          {items}
          <Link to="/contact?subject=Request%20for%20Quote" className="btn btn--solid">Request a quote</Link>
        </nav>
        <button className="nav__toggle" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen((o) => !o)}>
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
      <nav id="mobile-nav" className={`nav__sheet ${open ? 'is-open' : ''}`} aria-label="Main">
        {items}
        <Link to="/contact?subject=Request%20for%20Quote" className="btn btn--solid">Request a quote</Link>
      </nav>
    </header>
  )
}
