import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import {
  FiActivity,
  FiArrowUpRight,
  FiFacebook,
  FiInstagram,
  FiMenu,
  FiX,
} from 'react-icons/fi'

function Brand({ light = false }) {
  return (
    <Link
      className={`brand${light ? ' brand-light' : ''}`}
      to="/"
      aria-label="SportNest home"
    >
      <span className="brand-mark" aria-hidden="true">
        <FiActivity />
      </span>
      <span>
        Sport<span>Nest</span>
      </span>
    </Link>
  )
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <div className="header-inner page-width">
        <Brand />
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-controls="primary-navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
        </button>
        <nav
          className={`main-nav${menuOpen ? ' nav-open' : ''}`}
          id="primary-navigation"
          aria-label="Main navigation"
        >
          <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
          <NavLink to="/facilities" onClick={closeMenu}>All Facilities</NavLink>
          <NavLink to="/login" onClick={closeMenu}>Login</NavLink>
          <NavLink className="nav-cta" to="/register" onClick={closeMenu}>
            Register <FiArrowUpRight aria-hidden="true" />
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main page-width">
        <div className="footer-brand">
          <Brand light />
          <p>Make room for the game you love.</p>
        </div>
        <div className="footer-links">
          <span className="footer-label">Explore</span>
          <Link to="/">Home</Link>
          <Link to="/facilities">All Facilities</Link>
        </div>
        <div className="footer-links">
          <span className="footer-label">Get in touch</span>
          <a href="mailto:hello@sportnest.example">hello@sportnest.example</a>
        </div>
        <div className="footer-links">
          <span className="footer-label">Follow along</span>
          <div className="social-links">
            <a href="https://www.instagram.com/" aria-label="Instagram">
              <FiInstagram />
            </a>
            <a href="https://www.facebook.com/" aria-label="Facebook">
              <FiFacebook />
            </a>
            <a href="https://x.com/" aria-label="X">
              <span className="x-mark" aria-hidden="true">𝕏</span>
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom page-width">
        <span>© {new Date().getFullYear()} SportNest</span>
        <span>Made for the love of the game.</span>
      </div>
    </footer>
  )
}

export default function SharedLayout() {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  )
}
