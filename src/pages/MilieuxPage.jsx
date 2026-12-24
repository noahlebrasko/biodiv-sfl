import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import milieuxData from '../data/milieux.json';
import fichesData from '../data/fiches.json';
import './InnerPages.css';
import './MilieuxPage.css';

export default function MilieuxPage() {
  const { hash } = useLocation();
  const [cat, setCat] = useState('ALL');
  const [openHab, setOpenHab] = useState(null);

  const ficheBySci = useMemo(() => {
    const map = new Map();
    for (const f of fichesData) {
      if (f.sci) map.set(f.sci.toLowerCase().trim(), f.slug);
    }
    return map;
  }, []);

  const cats = useMemo(
    () => ['ALL', ...Array.from(new Set(milieuxData.map((h) => h.cat)))],
    []
  );

  const visible = useMemo(
    () => (cat === 'ALL' ? milieuxData : milieuxData.filter((h) => h.cat === cat)),
    [cat]
  );

  useEffect(() => {
    if (hash && hash.length > 1) {
      const targetId = hash.slice(1);
      const found = milieuxData.find((h) => h.id === targetId);
      if (found) setOpenHab(found);
    }
  }, [hash]);

  useEffect(() => {
    if (!openHab) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpenHab(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openHab]);

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-in">
          <span className="hero-pill">13 fiches habitats</span>
          <h1>Les milieux naturels de Saint-François-Lacroix</h1>
          <p className="lead">
            Prairies, haies, vergers, mares, ruisseaux et boisements : cliquez sur un milieu pour découvrir ses espèces et comment le préserver.
          </p>
        </div>
      </section>

      <main className="wrap">
        <div className="mil-filters">
          {cats.map((c) => (
            <button
              key={c}
              type="button"
              className={`mil-chip${cat === c ? ' active' : ''}`}
              onClick={() => setCat(c)}
            >
              {c === 'ALL' ? `Tous (${milieuxData.length})` : c}
            </button>
          ))}
        </div>

        <div className="hab-grid">
          {visible.map((h) => (
            <div
              key={h.id}
              role="button"
              tabIndex={0}
              className="hab-tile"
              onClick={() => setOpenHab(h)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setOpenHab(h);
                }
              }}
            >
              <div className="hab-mosaic">
                {h.species.slice(0, 3).map((sp) => (
                  <img key={sp.sci} src={sp.img} alt={sp.fr} loading="lazy" />
                ))}
              </div>
              <div className="hab-tile-body">
                <div>
                  <div className="hab-top-tags">
                    <span className="hab-cat-tag">{h.cat}</span>
                    <span className="hab-cnt-tag">{h.species.length} espèces clés ({h.obs_cnt} observées à SFL)</span>
                  </div>
                  <h3 style={{ marginTop: '6px' }}>{h.name}</h3>
                  <p style={{ marginTop: '4px' }}>{h.teaser}</p>
                </div>
                <span className="hab-open-link">Ouvrir la fiche du milieu &rarr;</span>
              </div>
            </div>
          ))}
        </div>
      </main>

      {openHab && (
        <div className="mil-modal-bg" onClick={() => setOpenHab(null)}>
          <div className="mil-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="mil-close"
              onClick={() => setOpenHab(null)}
              aria-label="Fermer"
            >
              &times;
            </button>
            <div className="hab-top-tags" style={{ marginBottom: '6px' }}>
              <span className="hab-cat-tag">{openHab.cat}</span>
              <span className="hab-cnt-tag">{openHab.tag}</span>
            </div>
            <h2 style={{ margin: '0 0 6px', fontSize: '24px', color: '#14532d' }}>
              {openHab.name}
            </h2>
            <p style={{ margin: '0 0 14px', fontSize: '14px', color: '#475569' }}>{openHab.teaser}</p>

            <div className="mil-sec">
              <h4>Qu&apos;est-ce que ce milieu ? (Définition &amp; caractéristiques)</h4>
              <p>{openHab.def}</p>
            </div>
            <div className="mil-sec">
              <h4>Enjeux écologiques</h4>
              <p>{openHab.enjeu}</p>
            </div>
            <div className="mil-sec">
              <h4>Rôle &amp; intérêt écologique</h4>
              <p>{openHab.role}</p>
            </div>
            <div className="mil-sec care">
              <h4>Comment préserver ce milieu à Saint-François-Lacroix ?</h4>
              <p>{openHab.care}</p>
            </div>

            <h3 style={{ margin: '18px 0 4px', fontSize: '17px', color: '#14532d' }}>
              Cortège faunistique &amp; floristique ({openHab.species.length} espèces clés)
            </h3>
            <div className="sp-mini-grid">
              {openHab.species.map((sp) => {
                const ficheSlug = ficheBySci.get((sp.sci || '').toLowerCase().trim());
                return (
                <div className="sp-mini" key={sp.sci}>
                  <div className="sp-mini-img">
                    <img src={sp.img} alt={sp.fr} loading="lazy" />
                  </div>
                  <div className="sp-mini-b">
                    <div>
                      <span
                        style={{
                          display: 'inline-block',
                          fontSize: '10px',
                          fontWeight: 700,
                          padding: '2px 7px',
                          borderRadius: '10px',
                          background: sp.obs ? '#dcfce7' : '#f1f5f9',
                          color: sp.obs ? '#166534' : '#475569',
                          marginBottom: '4px',
                        }}
                      >
                        {sp.badge}
                      </span>
                      <h5>{sp.fr}</h5>
                      <div className="sp-mini-sci">{sp.sci}</div>
                      <div className="sp-mini-role">{sp.role}</div>
                    </div>
                    <div className="sp-mini-foot" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                      <span>{sp.credit}</span>
                      {ficheSlug && (
                        <Link
                          to={`/fiches/${ficheSlug}`}
                          style={{ fontWeight: 700, color: '#15803d', textDecoration: 'none', whiteSpace: 'nowrap' }}
                        >
                          Fiche espèce →
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
