import { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { FiMenu, FiX } from 'react-icons/fi'

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/dashboard', label: 'Dashboard' },
  { path: '/detection', label: 'Detection' },
  { path: '/analytics', label: 'Analytics' },
  { path: '/about', label: 'About' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  return (
    <nav style={styles.nav}>
      <div style={styles.inner}>
        {/* Logo */}
        <NavLink to="/" style={styles.logo}>
          <span style={styles.logoIcon}>◈</span>
          <span style={styles.logoText}>SENTINEL<span style={styles.logoAccent}>NUSA</span></span>
        </NavLink>

        {/* Desktop links */}
        <div style={styles.links}>
          {navLinks.map(({ path, label }) => (
            <NavLink
              key={path}
              to={path}
              style={({ isActive }) => ({
                ...styles.link,
                color: isActive ? 'var(--accent-primary)' : 'var(--text-secondary)',
                borderBottom: isActive ? '2px solid var(--accent-primary)' : '2px solid transparent',
              })}
            >
              {label}
            </NavLink>
          ))}
        </div>

        {/* Status indicator */}
        <div style={styles.status}>
          <span style={styles.statusDot}></span>
          <span style={styles.statusText}>LIVE</span>
        </div>

        {/* Mobile toggle */}
        <button style={styles.toggle} onClick={() => setOpen(!open)}>
          {open ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={styles.mobileMenu}>
          {navLinks.map(({ path, label }) => (
            <NavLink
              key={path}
              to={path}
              style={({ isActive }) => ({
                ...styles.mobileLink,
                color: isActive ? 'var(--accent-primary)' : 'var(--text-secondary)',
              })}
              onClick={() => setOpen(false)}
            >
              {label}
            </NavLink>
          ))}
        </div>
      )}
    </nav>
  )
}

const styles = {
  nav: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    background: 'rgba(1, 13, 26, 0.92)',
    backdropFilter: 'blur(12px)',
    borderBottom: '1px solid var(--border)',
  },
  inner: {
    maxWidth: 1280,
    margin: '0 auto',
    padding: '0 24px',
    height: 64,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    textDecoration: 'none',
  },
  logoIcon: {
    fontSize: 22,
    color: 'var(--accent-primary)',
    filter: 'drop-shadow(0 0 8px var(--accent-primary))',
  },
  logoText: {
    fontFamily: 'var(--font-display)',
    fontSize: 16,
    fontWeight: 700,
    color: 'var(--text-primary)',
    letterSpacing: 2,
  },
  logoAccent: {
    color: 'var(--accent-primary)',
  },
  links: {
    display: 'flex',
    alignItems: 'center',
    gap: 4,
  },
  link: {
    fontFamily: 'var(--font-ui)',
    fontWeight: 600,
    fontSize: 13,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    padding: '6px 16px',
    textDecoration: 'none',
    transition: 'all 0.2s',
  },
  status: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    padding: '4px 12px',
    border: '1px solid rgba(0, 255, 136, 0.3)',
    borderRadius: 20,
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: '50%',
    background: 'var(--accent-success)',
    boxShadow: '0 0 8px var(--accent-success)',
    animation: 'pulse 2s infinite',
  },
  statusText: {
    fontFamily: 'var(--font-mono)',
    fontSize: 11,
    color: 'var(--accent-success)',
    letterSpacing: 2,
  },
  toggle: {
    display: 'none',
    background: 'none',
    border: 'none',
    color: 'var(--text-primary)',
    padding: 4,
  },
  mobileMenu: {
    display: 'flex',
    flexDirection: 'column',
    padding: '12px 24px',
    borderTop: '1px solid var(--border)',
    background: 'var(--bg-secondary)',
  },
  mobileLink: {
    padding: '12px 0',
    fontFamily: 'var(--font-ui)',
    fontWeight: 600,
    fontSize: 15,
    letterSpacing: 1,
    textDecoration: 'none',
    borderBottom: '1px solid var(--border)',
  },
}