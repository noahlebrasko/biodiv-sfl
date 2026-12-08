import { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';

const NAV_ITEMS = [
  { to: '/', label: 'Accueil', end: true },
  { to: '/carte', label: 'Carte' },
  { to: '/milieux', label: 'Milieux' },
  { to: '/fiches', label: 'Fiches' },
  { to: '/aller-plus-loin', label: 'Techniques' },
  { to: '/quiz', label: 'Quiz' },
  { to: '/chiffres', label: 'Chiffres' },
  { to: '/participer', label: 'Participer' },
  { to: '/a-propos', label: 'À propos' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`site-nav${scrolled ? ' scrolled' : ''}`}>
      <div className="site-nav-in">
        <Link className="site-brand" to="/">
          <img src="assets/commune/blason_sfl.png" alt="Blason de Saint-François-Lacroix" />
          <span className="site-brand-name">Saint-François-Lacroix</span>
        </Link>

        <div className={`site-links${menuOpen ? ' open' : ''}`}>
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => (isActive ? 'active' : '')}
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <Link className="nav-cta-pill" to="/carte">
          Carte IGN
        </Link>

        <button
          type="button"
          className="nav-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label="Ouvrir le menu"
        >
          {menuOpen ? 'Fermer' : 'Menu'}
        </button>
      </div>
    </nav>
  );
}
