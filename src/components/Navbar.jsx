import { NavLink, Link } from 'react-router-dom';

const NAV_ITEMS = [
  { to: '/', label: 'Accueil', end: true },
  { to: '/carte', label: 'Carte' },
  { to: '/milieux', label: 'Milieux naturels' },
  { to: '/fiches', label: 'Fiches Espèces' },
  { to: '/aller-plus-loin', label: 'Aller plus loin' },
  { to: '/quiz', label: 'Quiz' },
  { to: '/chiffres', label: 'Chiffres' },
  { to: '/participer', label: 'Participer' },
  { to: '/a-propos', label: 'À propos' },
];

export default function Navbar() {
  return (
    <nav className="site-nav">
      <div className="site-nav-in">
        <Link className="site-brand" to="/">
          <img src="assets/commune/blason_sfl.png" alt="Blason de Saint-François-Lacroix" />
          <div className="site-brand-txt">
            <div className="t1">Nature à Saint-François-Lacroix</div>
            <div className="t2">Observatoire communal de la biodiversité (57320)</div>
          </div>
        </Link>
        <div className="site-links">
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
      </div>
    </nav>
  );
}
