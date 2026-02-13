import { useState } from 'react'
import { NavLink } from 'react-router-dom'

export default function Nav({ routes }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleToggle = () => setMenuOpen((prev) => !prev)

  const handleLinkClick = () => setMenuOpen(false)

  return (
    <nav className="jnt-nav" role="navigation">
      <NavLink to="/" className="jnt-nav__brand">
        Job Notification Tracker
      </NavLink>

      <ul
        className={`jnt-nav__links ${menuOpen ? 'jnt-nav__links--open' : ''}`}
        role="menubar"
      >
        {routes.map(({ path, name }) => (
          <li key={path} role="none">
            <NavLink
              to={path}
              className={({ isActive }) =>
                `jnt-nav__link ${isActive ? 'jnt-nav__link--active' : ''}`
              }
              onClick={handleLinkClick}
              role="menuitem"
            >
              {name}
            </NavLink>
          </li>
        ))}
      </ul>

      <button
        type="button"
        className="jnt-nav__toggle"
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
        onClick={handleToggle}
      >
        <span />
      </button>
    </nav>
  )
}
