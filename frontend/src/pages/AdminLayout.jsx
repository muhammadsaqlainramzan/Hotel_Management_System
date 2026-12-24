import {
  ArrowUpRight,
  BedDouble,
  CalendarDays,
  ChartNoAxesCombined,
  ChevronDown,
  ClipboardList,
  DoorOpen,
  LayoutDashboard,
  Menu,
  Settings,
  Shield,
  Users,
  Wallet,
} from 'lucide-react'
import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { clearStaffTokens, getCurrentStaffMember } from '../services/auth.js'
import './admin.css'

const mainNavigation = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
]

const upcomingNavigation = [
  { label: 'Reservations', icon: CalendarDays, phase: 'Phase 6' },
  { label: 'Rooms & floors', icon: BedDouble, phase: 'Phase 5' },
  { label: 'Guests', icon: Users, phase: 'Phase 6' },
  { label: 'Housekeeping', icon: ClipboardList, phase: 'Phase 9' },
  { label: 'Payments', icon: Wallet, phase: 'Phase 7' },
  { label: 'Reports', icon: ChartNoAxesCombined, phase: 'Phase 10' },
  { label: 'Settings', icon: Settings, phase: 'Phase 10' },
]

function AdminLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [profile, setProfile] = useState(null)
  const [profileError, setProfileError] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    let active = true
    getCurrentStaffMember()
      .then((user) => {
        if (active) setProfile(user)
      })
      .catch(() => {
        if (active) setProfileError('Staff profile could not be loaded.')
      })
    return () => {
      active = false
    }
  }, [])

  function signOut() {
    clearStaffTokens()
    navigate('/admin/login', { replace: true })
  }

  return (
    <div className="admin-shell">
      <button
        aria-label={mobileMenuOpen ? 'Close dashboard navigation' : 'Open dashboard navigation'}
        aria-expanded={mobileMenuOpen}
        className="admin-mobile-toggle"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        type="button"
      >
        <Menu aria-hidden="true" size={19} />
      </button>
      {mobileMenuOpen && (
        <button
          aria-label="Close dashboard navigation"
          className="admin-sidebar-scrim"
          onClick={() => setMobileMenuOpen(false)}
          type="button"
        />
      )}
      <aside className={`admin-sidebar${mobileMenuOpen ? ' admin-sidebar--open' : ''}`}>
        <NavLink aria-label="Dashboard overview" className="admin-brand" onClick={() => setMobileMenuOpen(false)} to="/admin">
          <img alt="" src="/images/velvet-stone-logo.png" />
          <span>VELVET <i>&amp;</i> STONE<small>STAFF WORKSPACE</small></span>
        </NavLink>
        <div className="sidebar-hotel-chip">
          <span className="sidebar-hotel-dot" />
          <span>Hotel operations</span>
          <ChevronDown aria-hidden="true" size={14} />
        </div>
        <span className="sidebar-section-label">WORKSPACE</span>
        <nav aria-label="Staff workspace navigation" className="admin-navigation">
          {mainNavigation.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              className={({ isActive }) => `admin-nav-item${isActive ? ' admin-nav-item--active' : ''}`}
              end={end}
              key={to}
              onClick={() => setMobileMenuOpen(false)}
              to={to}
            >
              <Icon aria-hidden="true" size={17} strokeWidth={1.7} />{label}
            </NavLink>
          ))}
          <span className="sidebar-section-label sidebar-section-label--spaced">HOTEL OPERATIONS</span>
          {upcomingNavigation.map(({ label, icon: Icon, phase }) => (
            <div aria-disabled="true" className="admin-nav-item admin-nav-item--upcoming" key={label} title={`Available in ${phase}`}>
              <Icon aria-hidden="true" size={17} strokeWidth={1.7} />
              <span>{label}</span>
              <span className="nav-phase">{phase.replace('Phase ', 'P')}</span>
            </div>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="sidebar-secure-note"><Shield aria-hidden="true" size={15} /><span>Role-protected workspace</span></div>
          <NavLink className="sidebar-public-link" to="/"><DoorOpen aria-hidden="true" size={16} /> Guest website <ArrowUpRight aria-hidden="true" size={13} /></NavLink>
        </div>
      </aside>

      <section className="admin-main">
        <header className="admin-topbar">
          <div className="admin-breadcrumb"><span>Staff workspace</span><span>/</span><strong>Overview</strong></div>
          <div className="admin-topbar-actions">
            <span className="admin-live-status"><i /> Secure staff session</span>
            <button
              aria-expanded={profileOpen}
              aria-label="Open account menu"
              className="admin-profile-button"
              onClick={() => setProfileOpen(!profileOpen)}
              type="button"
            >
              <span className="admin-avatar">{profile?.first_name?.[0] || profile?.username?.[0] || 'S'}</span>
              <span className="admin-profile-copy"><strong>{profile?.full_name || profile?.username || 'Staff member'}</strong><small>{profile?.roles?.[0]?.replaceAll('_', ' ') || 'Hotel staff'}</small></span>
              <ChevronDown aria-hidden="true" size={14} />
            </button>
            {profileOpen && (
              <div className="admin-profile-menu">
                {profileError && <span role="alert">{profileError}</span>}
                <span>{profile?.email || 'Staff account'}</span>
                <button onClick={signOut} type="button">Sign out</button>
              </div>
            )}
          </div>
        </header>
        <main className="admin-content"><Outlet /></main>
      </section>
    </div>
  )
}

export default AdminLayout
