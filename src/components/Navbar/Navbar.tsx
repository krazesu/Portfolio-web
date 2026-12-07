import { useState } from 'react'
import { Link } from 'react-router-dom'
import { navItems, profile } from '../../data/portfolio'
import ThemeToggle from '../ThemeToggle/ThemeToggle'
import './Navbar.css'

export default function Navbar() {
    const [open, setOpen] = useState(false)
    const close = () => setOpen(false)

    return(
        <header className="navbar">
            <div className="container navbar__inner">
                <Link to="/" className="navbar__brand" onClick={close}>{profile.name}</Link>

                <nav className={`navbar__links ${open ? 'is-open' : ''}`} aria-label="Primary">
                <ul>
                    {navItems.map((item) => (
                    <li key={item.id}>
                        <Link to={{ pathname: '/', hash: item.id }} onClick={close}>{item.label}</Link>
                    </li>
                    ))}
                </ul>
                </nav>

                <div className="navbar__actions">
                <ThemeToggle />
                <button
                    type="button"
                    className="navbar__menu"
                    aria-label="Toggle menu"
                    aria-expanded={open}
                    onClick={() => setOpen((o) => !o)}
                >
                    <span /><span />
                </button>
                </div>
            </div>
        </header>
    )
}
