import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  FiActivity,
  FiArrowRight,
  FiArrowUpRight,
  FiCheck,
  FiClock,
  FiFacebook,
  FiInstagram,
  FiMapPin,
  FiMenu,
  FiTarget,
  FiUsers,
  FiX,
} from 'react-icons/fi'
import './App.css'

const sports = [
  { name: 'Football', icon: '⚽', tone: 'mint' },
  { name: 'Tennis', icon: '🎾', tone: 'lime' },
  { name: 'Basketball', icon: '🏀', tone: 'peach' },
  { name: 'Badminton', icon: '🏸', tone: 'lavender' },
  { name: 'Swimming', icon: '🏊', tone: 'blue' },
  { name: 'Fitness', icon: '🏋️', tone: 'sand' },
]

const benefits = [
  {
    icon: FiMapPin,
    title: 'Find your kind of court',
    description:
      'Explore spaces for the sports you love and find a place that fits your plans.',
  },
  {
    icon: FiClock,
    title: 'Make time for play',
    description:
      'See the details you need up front and spend less time figuring out where to go.',
  },
  {
    icon: FiUsers,
    title: 'Bring everyone together',
    description:
      'From a quick practice to a full team session, make your next game happen.',
  },
]

function Brand({ light = false }) {
  return (
    <a className={`brand${light ? ' brand-light' : ''}`} href="#home" aria-label="SportNest home">
      <span className="brand-mark" aria-hidden="true">
        <FiActivity />
      </span>
      <span>
        Sport<span>Nest</span>
      </span>
    </a>
  )
}

function Header() {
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
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
        <nav className={`main-nav${menuOpen ? ' nav-open' : ''}`} aria-label="Main navigation">
          <a href="#sports" onClick={closeMenu}>Explore sports</a>
          <a href="#how-it-works" onClick={closeMenu}>How it works</a>
          <a href="#about" onClick={closeMenu}>Our approach</a>
          <a className="nav-cta" href="#sports" onClick={closeMenu}>
            Find a facility <FiArrowUpRight aria-hidden="true" />
          </a>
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

function HomePage() {
  return (
    <>
      <Header />
      <main id="home">
        <section className="hero-section page-width">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="eyebrow"><span className="eyebrow-dot" /> YOUR GAME, YOUR PLACE</span>
            <h1>Good days<br />start with <em>play.</em></h1>
            <p className="hero-description">
              Find a court, gather your people, and get out there. Your next favorite place to play
              is closer than you think.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#sports">
                Explore sports <FiArrowRight aria-hidden="true" />
              </a>
              <a className="text-link" href="#how-it-works">
                See how it works <span aria-hidden="true">↓</span>
              </a>
            </div>
            <div className="hero-note">
              <span className="note-icon"><FiCheck aria-hidden="true" /></span>
              <span>Less planning. More playing.</span>
            </div>
          </motion.div>
          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.12 }}
          >
            <img
              className="hero-image"
              src="https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=1400&q=85"
              alt="Football players sharing the game on a green pitch"
              fetchPriority="high"
            />
            <div className="image-shade" />
            <div className="image-caption">
              <span className="caption-kicker">MAKE IT A GAME DAY</span>
              <span>Good things happen<br />when we play together.</span>
            </div>
            <div className="floating-card">
              <span className="floating-icon"><FiTarget aria-hidden="true" /></span>
              <span><strong>Your next game</strong><small>starts right here</small></span>
              <FiArrowUpRight className="floating-arrow" aria-hidden="true" />
            </div>
            <span className="hero-orbit orbit-one" />
            <span className="hero-orbit orbit-two" />
          </motion.div>
        </section>

        <section className="sports-section section-pad" id="sports">
          <div className="page-width">
            <div className="section-heading">
              <div>
                <span className="eyebrow">FIND YOUR PLAY</span>
                <h2>What gets you <em>moving?</em></h2>
              </div>
              <p>From friendly rallies to full-court action, there’s a place for every kind of game.</p>
            </div>
            <div className="sports-grid">
              {sports.map((sport, index) => (
                <motion.a
                  className={`sport-card sport-${sport.tone}`}
                  href="#how-it-works"
                  key={sport.name}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: index * 0.06 }}
                >
                  <span className="sport-emoji" aria-hidden="true">{sport.icon}</span>
                  <span className="sport-name">{sport.name}</span>
                  <FiArrowUpRight className="sport-arrow" aria-hidden="true" />
                </motion.a>
              ))}
            </div>
          </div>
        </section>

        <section className="how-section section-pad" id="how-it-works">
          <div className="how-inner page-width">
            <div className="how-intro">
              <span className="eyebrow eyebrow-light">A BETTER WAY TO GET OUT THERE</span>
              <h2>Good games<br />don’t just <em>happen.</em></h2>
              <p>Finding the right place should be the easy part. SportNest brings the search closer to the fun.</p>
              <a className="button button-light" href="#about">
                Why SportNest <FiArrowRight aria-hidden="true" />
              </a>
              <div className="how-decoration" aria-hidden="true">PLAY</div>
            </div>
            <div className="benefit-list">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon
                return (
                  <motion.article
                    className="benefit-item"
                    key={benefit.title}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <span className="benefit-icon"><Icon aria-hidden="true" /></span>
                    <div>
                      <span className="benefit-number">0{index + 1}</span>
                      <h3>{benefit.title}</h3>
                      <p>{benefit.description}</p>
                    </div>
                    <FiArrowUpRight className="benefit-arrow" aria-hidden="true" />
                  </motion.article>
                )
              })}
            </div>
          </div>
        </section>

        <section className="closing-section section-pad" id="about">
          <div className="closing-card page-width">
            <div className="closing-copy">
              <span className="eyebrow">THE WORLD IS YOUR PLAYGROUND</span>
              <h2>Make space for<br />a little <em>competition.</em></h2>
              <p>New skills, old friends, and the kind of energy you can only get from playing. It all starts with showing up.</p>
              <a className="button button-primary" href="#sports">
                Find your sport <FiArrowRight aria-hidden="true" />
              </a>
            </div>
            <div className="closing-photo">
              <img
                src="https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&w=1000&q=85"
                alt="Basketball resting on an outdoor court"
                loading="lazy"
              />
              <span className="photo-stamp"><FiActivity aria-hidden="true" /><span>PLAY<br />MORE</span></span>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

function App() {
  return <HomePage />
}

export default App
