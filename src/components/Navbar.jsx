import { useEffect, useMemo, useRef, useState } from 'react';
import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom';
import siteStats from '../data/site_stats.json';

const NAV_ITEMS = [
  { to: '/', label: 'Accueil', end: true },
  { to: '/carte', label: 'Carte' },
  { to: '/milieux', label: 'Milieux naturels' },
  { to: '/fiches', label: 'Fiches Espèces' },
  { to: '/aller-plus-loin', label: 'Aller plus loin' },
  { to: '/agir', label: 'Actions jardin' },
  { to: '/quiz', label: 'Quiz' },
  { to: '/chiffres', label: 'Chiffres' },
  { to: '/participer', label: 'Participer' },
  { to: '/a-propos', label: 'À propos' },
];

function norm(str) {
  return String(str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(-1);
  const [selectedTaxon, setSelectedTaxon] = useState(null);
  const [searchIndex, setSearchIndex] = useState(null);
  const loadingIndexRef = useRef(false);
  const boxRef = useRef(null);
  const inputRef = useRef(null);

  const ensureSearchIndex = () => {
    if (searchIndex || loadingIndexRef.current) return;
    loadingIndexRef.current = true;
    Promise.all([
      import('../data/fiches.json'),
      import('../data/milieux.json'),
      import('../data/taxa_search.json'),
      import('../data/actions_biodiv.json'),
    ])
      .then(([fMod, mMod, tMod, aMod]) => {
        setSearchIndex({
          fiches: fMod.default || [],
          milieux: mMod.default || [],
          taxa: tMod.default || [],
          actions: aMod.default || [],
        });
      })
      .catch(() => {
        loadingIndexRef.current = false;
      });
  };

  const ficheBySci = useMemo(() => {
    const map = new Map();
    for (const f of searchIndex?.fiches || []) {
      map.set(norm(f.sci), f.slug);
    }
    return map;
  }, [searchIndex]);

  const results = useMemo(() => {
    const q = norm(query.trim());
    if (q.length < 2 || !searchIndex) return [];

    const out = [];
    const matchedSci = new Set();

    // 1. Fiches Espèces (up to 5)
    let ficheHits = 0;
    for (const f of searchIndex.fiches) {
      if (ficheHits >= 5) break;
      const hay = norm(`${f.fr} ${f.sci} ${f.grp}`);
      if (hay.includes(q)) {
        ficheHits++;
        matchedSci.add(norm(f.sci));
        out.push({
          key: `fiche:${f.slug}`,
          kind: 'fiche',
          badge: 'Fiche',
          label: f.fr,
          sub: `${f.sci} • ${f.grp}`,
          to: `/fiches/${f.slug}`,
        });
      }
    }

    // 2. Milieux naturels (up to 4)
    let milHits = 0;
    for (const m of searchIndex.milieux) {
      if (milHits >= 4) break;
      const hay = norm(`${m.name} ${m.cat} ${m.teaser || ''}`);
      if (hay.includes(q)) {
        milHits++;
        out.push({
          key: `mil:${m.id}`,
          kind: 'milieu',
          badge: 'Milieu',
          label: m.name,
          sub: m.cat,
          to: `/milieux#${m.id}`,
        });
      }
    }

    // 3. Actions au jardin (up to 3)
    let actHits = 0;
    for (const a of searchIndex.actions) {
      if (actHits >= 3) break;
      const hay = norm(`${a.title} ${a.cat} ${a.summary || ''}`);
      if (hay.includes(q)) {
        actHits++;
        out.push({
          key: `act:${a.id}`,
          kind: 'milieu',
          badge: 'Action',
          label: a.title,
          sub: `${a.cat} • ${a.effort}`,
          to: `/agir#${a.id}`,
        });
      }
    }

    // 4. Taxons observés SFL (up to 6)
    let taxHits = 0;
    for (const t of searchIndex.taxa) {
      if (taxHits >= 6) break;
      if (matchedSci.has(norm(t.sci))) continue;
      const hay = norm(`${t.fr || ''} ${t.sci} ${t.grp || ''}`);
      if (hay.includes(q)) {
        taxHits++;
        const linkedSlug = ficheBySci.get(norm(t.sci));
        const hasFr = t.fr && norm(t.fr) !== norm(t.sci);
        out.push({
          key: `tax:${t.sci}`,
          kind: linkedSlug ? 'fiche' : 'taxon',
          badge: linkedSlug ? 'Fiche' : 'Taxon SFL',
          label: t.fr || t.sci,
          sub: `${hasFr ? `${t.sci} • ` : ''}${t.cnt} obs.${t.prot ? ' • Protégée/Patrimoniale' : ''}`,
          to: linkedSlug ? `/fiches/${linkedSlug}` : null,
          taxon: t,
        });
      }
    }

    return out;
  }, [query, ficheBySci, searchIndex]);

  useEffect(() => {
    setMenuOpen(false);
    setOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onDocClick = (e) => {
      if (boxRef.current && !boxRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('touchstart', onDocClick, { passive: true });
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('touchstart', onDocClick);
    };
  }, []);

  useEffect(() => {
    if (!selectedTaxon) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedTaxon(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedTaxon]);

  const chooseItem = (item) => {
    setOpen(false);
    setActiveIdx(-1);
    setQuery('');
    if (item.to) {
      navigate(item.to);
    } else if (item.taxon) {
      setSelectedTaxon(item.taxon);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      setOpen(false);
      setQuery('');
      inputRef.current?.blur();
      return;
    }
    if (!results.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setOpen(true);
      setActiveIdx((prev) => (prev + 1) % results.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setOpen(true);
      setActiveIdx((prev) => (prev <= 0 ? results.length - 1 : prev - 1));
    } else if (e.key === 'Enter' && activeIdx >= 0 && results[activeIdx]) {
      e.preventDefault();
      chooseItem(results[activeIdx]);
    }
  };

  return (
    <>
      <nav className="site-nav">
        <div className="site-nav-in">
          <div className="site-nav-top">
            <Link className="site-brand" to="/">
              <img src="assets/commune/blason_sfl.png" alt="Blason de Saint-François-Lacroix" />
              <div className="site-brand-txt">
                <div className="t1">Nature à Saint-François-Lacroix</div>
                <div className="t2">Observatoire communal de la biodiversité (57320)</div>
              </div>
            </Link>

            <button
              type="button"
              className={`nav-burger${menuOpen ? ' is-open' : ''}`}
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="site-nav-links"
              aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            >
              <span className="nav-burger-bars" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
              <span className="nav-burger-lbl">{menuOpen ? 'Fermer' : 'Menu'}</span>
            </button>
          </div>

          <div className="nav-search-wrap" ref={boxRef}>
            <input
              ref={inputRef}
              type="search"
              className="nav-search-in"
              value={query}
              onFocus={() => {
                ensureSearchIndex();
                setOpen(true);
              }}
              onChange={(e) => {
                ensureSearchIndex();
                setQuery(e.target.value);
                setOpen(true);
                setActiveIdx(-1);
              }}
              onKeyDown={handleKeyDown}
              placeholder="Rechercher espèce, milieu, taxon…"
              aria-label="Recherche globale sur le site"
              aria-expanded={open && results.length > 0}
            />
            {open && query.trim().length >= 2 && (
              <div className="nav-search-drop" role="listbox">
                {results.length === 0 ? (
                  <div className="nav-search-empty">
                    Aucun résultat pour « {query.trim()} »
                  </div>
                ) : (
                  results.map((item, idx) => (
                    <button
                      key={item.key}
                      type="button"
                      role="option"
                      aria-selected={idx === activeIdx}
                      className={`nav-search-item${idx === activeIdx ? ' is-active' : ''}`}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => chooseItem(item)}
                    >
                      <span className={`ns-badge ns-${item.kind}`}>{item.badge}</span>
                      <span className="ns-txt">
                        <strong>{item.label}</strong>
                        <small>{item.sub}</small>
                      </span>
                    </button>
                  ))
                )}
              </div>
            )}
          </div>

          <div id="site-nav-links" className={`site-links${menuOpen ? ' is-open' : ''}`}>
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) => (isActive ? 'active' : '')}
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      </nav>

      {selectedTaxon && (
        <div
          className="taxon-modal-ov"
          role="dialog"
          aria-modal="true"
          aria-label={selectedTaxon.fr || selectedTaxon.sci}
          onClick={() => setSelectedTaxon(null)}
        >
          <div className="taxon-modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="taxon-modal-x"
              onClick={() => setSelectedTaxon(null)}
              aria-label="Fermer"
            >
              ×
            </button>
            <span className="taxon-modal-pill">
              Observation communale SFL • {selectedTaxon.grp || 'Biodiversité'}
            </span>
            <h2>{selectedTaxon.fr || selectedTaxon.sci}</h2>
            {selectedTaxon.fr && norm(selectedTaxon.fr) !== norm(selectedTaxon.sci) && (
              <p className="taxon-modal-sci">{selectedTaxon.sci}</p>
            )}
            <div className="taxon-modal-stats">
              <div>
                <strong>{selectedTaxon.cnt}</strong>
                <span>Observation(s) à SFL</span>
              </div>
              <div>
                <strong style={{ fontSize: '12.5px', lineHeight: 1.25 }}>
                  {(selectedTaxon.grp || 'Biodiversité').split(' (')[0]}
                </strong>
                <span>Groupe</span>
              </div>
              <div>
                <strong>{selectedTaxon.prot ? 'Oui' : 'Non'}</strong>
                <span>Protégée / Patrimoniale</span>
              </div>
            </div>
            <p className="taxon-modal-note">
              Ce taxon figure dans l&apos;inventaire communal ({Number(siteStats.total_taxa || 1084).toLocaleString('fr-FR')} taxons recensés) et peut être
              filtré directement sur la Carte Interactive ou recherché dans les Fiches Espèces.
            </p>
            <div className="taxon-modal-actions">
              <button
                type="button"
                className="taxon-btn-prim"
                onClick={() => {
                  const q = selectedTaxon.sci || selectedTaxon.fr;
                  setSelectedTaxon(null);
                  navigate(`/carte?q=${encodeURIComponent(q)}`);
                }}
              >
                Explorer sur la Carte Interactive →
              </button>
              <button
                type="button"
                className="taxon-btn-sec"
                onClick={() => {
                  const q = selectedTaxon.fr || selectedTaxon.sci;
                  setSelectedTaxon(null);
                  navigate(`/fiches?q=${encodeURIComponent(q)}`);
                }}
              >
                Chercher dans les Fiches
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
