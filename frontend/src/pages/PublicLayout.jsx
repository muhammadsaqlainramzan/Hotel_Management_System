import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'Our story' },
  { to: '/rooms', label: 'Rooms' },
  { to: '/facilities', label: 'Experiences' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
]

function PublicLayout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <>
      <div className="announcement-bar">
        <span>Website preview</span>
        <span className="announcement-dash">—</span>
        <span>Imagery and hotel details are still being confirmed.</span>
      </div>
      <header className="site-header">
        <Link aria-label="Velvet & Stone Hotel home" className="brand-lockup" onClick={closeMenu} to="/">
          <img alt="" className="brand-logo" src="/images/velvet-stone-logo.png" />
          <span className="brand-wordmark">VELVET <i>&amp;</i> STONE</span>
          <span className="brand-caption">A BOUTIQUE HOTEL</span>
        </Link>
        <button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          type="button"
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav aria-label="Main navigation" className={`main-nav${menuOpen ? ' main-nav--open' : ''}`}>
          {links.map(({ to, label, end }) => (
            <NavLink
              className={({ isActive }) => `nav-link${isActive ? ' nav-link--active' : ''}`}
              end={end}
              key={to}
              onClick={closeMenu}
              to={to}
            >
              {label}
            </NavLink>
          ))}
          <Link className="button button--outline nav-booking" onClick={closeMenu} to="/book">
            Enquire <ArrowUpRight aria-hidden="true" size={15} />
          </Link>
        </nav>
      </header>

      <main className="site-main" key={pathname}>
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand">
            <Link aria-label="Velvet & Stone home" className="brand-lockup brand-lockup--footer" to="/">
              <img alt="" className="brand-logo" src="/images/velvet-stone-logo.png" />
              <span className="brand-wordmark">VELVET <i>&amp;</i> STONE</span>
              <span className="brand-caption">A BOUTIQUE HOTEL</span>
            </Link>
            <p>A softer place to land.<br />A more thoughtful way to stay.</p>
          </div>
          <div className="footer-column">
            <span className="footer-heading">Explore</span>
            {links.slice(1, 5).map(({ to, label }) => <Link key={to} to={to}>{label}</Link>)}
          </div>
          <div className="footer-column">
            <span className="footer-heading">The details</span>
            <span>Location details coming soon</span>
            <span>Contact information coming soon</span>
            <Link className="footer-enquire" to="/contact">Make an enquiry <ArrowUpRight size={14} /></Link>
            <Link className="footer-enquire" to="/admin/login">Staff sign in <ArrowUpRight size={14} /></Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© Velvet &amp; Stone Hotel</span>
          <span>Where elegance meets comfort.</span>
        </div>
      </footer>
    </>
  )
}

export default PublicLayout
