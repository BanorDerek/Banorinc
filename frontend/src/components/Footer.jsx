import { Link } from 'react-router-dom'
import { Brand } from './Nav.jsx'
import { contact } from '../data.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__top">
          <div>
            <Brand light />
            <p className="footer__about">
              Banorinc builds and runs businesses that solve practical problems: a supply chain company for
              Nigeria’s core industries, and software people use every day.
            </p>
          </div>
          <div>
            <h2>Ventures</h2>
            <ul>
              <li><Link to="/service/supply-chain">Banorinc SCS</Link></li>
              <li><Link to="/work#blue-tidy">BlueTidy</Link></li>
              <li><Link to="/work#circle">Circle</Link></li>
              <li><Link to="/work#ulondu">Ulondu</Link></li>
              <li><Link to="/work#elsewise">Elsewise</Link></li>
            </ul>
          </div>
          <div>
            <h2>Company</h2>
            <ul>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/service">Services</Link></li>
              <li><Link to="/service/market-development">Market development</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h2>Lagos office</h2>
            <ul>
              <li>{contact.address}</li>
              {contact.phones.map(([n, h]) => <li key={h}><a href={h}>{n}</a></li>)}
              <li><a href={contact.emailHref}>{contact.email}</a></li>
            </ul>
          </div>
        </div>
        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} Banorinc. All rights reserved.</span>
          <span>Banorinc SCS is a Banorinc company.</span>
        </div>
      </div>
    </footer>
  )
}
