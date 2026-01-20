import './Navbar.css'
import { useState } from 'react'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('Home')

  const links = ['Home', 'About', 'Skills', 'Projects', 'Contact']

  return (
    <nav className="navbar">
      <div className="logo">MyPortfolio</div>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </button>

      <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
        {links.map(link => (
          <li
            key={link}
            className={active === link ? 'active' : ''}
            onClick={() => {
              setActive(link)
              setMenuOpen(false)
            }}
          >
            {link}
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Navbar