import VisitCounter from './VisitCounter'
import { navigateTo } from '../utils/router'

function NavButton({ label, onClick, active = false }) {
  return (
    <button type="button" className={active ? 'nav-link active' : 'nav-link'} onClick={onClick}>
      {label}
    </button>
  )
}

function Navbar({ route, user, onLogout }) {
  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'MacBook Learn', path: '/learn/macbook' },
    { label: 'Smartphone Learn', path: '/learn/smartphone' },
    { label: 'Printers Learn', path: '/learn/printers' },
    { label: 'MacBook Quiz', path: '/quiz/macbook' },
    { label: 'Smartphone Quiz', path: '/quiz/smartphone' },
    { label: 'Printers Quiz', path: '/quiz/printers' },
    { label: 'Feedback', path: '/feedback' },
  ]

  return (
    <header className="topbar">
      <div className="brand-block">
        <button type="button" className="brand-link" onClick={() => navigateTo('/')}>
          Tech Product Hub
        </button>
        <VisitCounter />
      </div>

      <nav className="main-nav">
        {navItems.map((item) => (
          <NavButton
            key={item.path}
            label={item.label}
            active={route === item.path}
            onClick={() => navigateTo(item.path)}
          />
        ))}
      </nav>

      <div className="user-panel">
        <span className="user-chip">{user ? `Hello, ${user}` : 'Guest Mode'}</span>
        {user ? (
          <button type="button" className="ghost-btn" onClick={onLogout}>
            Logout
          </button>
        ) : (
          <button type="button" className="ghost-btn" onClick={() => navigateTo('/login')}>
            Login
          </button>
        )}
      </div>
    </header>
  )
}

export default Navbar
