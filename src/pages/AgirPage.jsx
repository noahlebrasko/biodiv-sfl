import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import actionsData from '../data/actions_biodiv.json';
import './InnerPages.css';
import './AgirPage.css';

export default function AgirPage() {
  const { hash } = useLocation();
  const [cat, setCat] = useState('ALL');
  const [openAction, setOpenAction] = useState(null);

  const cats = useMemo(
    () => ['ALL', ...Array.from(new Set(actionsData.map((a) => a.cat)))],
    []
  );

  const visible = useMemo(
    () => (cat === 'ALL' ? actionsData : actionsData.filter((a) => a.cat === cat)),
    [cat]
  );

  useEffect(() => {
    if (hash && hash.length > 1) {
      const targetId = hash.slice(1);
      const found = actionsData.find((a) => a.id === targetId);
      if (found) setOpenAction(found);
    }
  }, [hash]);

  useEffect(() => {
    if (!openAction) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpenAction(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openAction]);

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-in">
          <span className="hero-pill">12 fiches pratiques</span>
          <h1>Aménagements en faveur de la biodiversité au jardin</h1>
          <p className="lead">
            Douze actions concrètes pour diversifier les abris et ressources alimentaires pour la faune sauvage autour du village.
          </p>
        </div>
      </section>

      <main className="agir-wrap">
        <div className="agir-intro-band">
          <b>Trois leviers complémentaires :</b> le <b>gîte</b> (abris, bois mort, murets), les <b>ressources</b> (eau, flore locale) et la <b>continuité écologique</b> (haies, herbes hautes). Sélectionnez une fiche pour accéder au guide détaillé.
        </div>

        <div className="agir-filters" role="group" aria-label="Filtrer les actions">
          {cats.map((c) => (
            <button
              key={c}
              type="button"
              className={`agir-chip${cat === c ? ' active' : ''}`}
              onClick={() => setCat(c)}
            >
              {c === 'ALL' ? `Toutes les actions (${actionsData.length})` : c}
            </button>
          ))}
        </div>

        <div className="agir-grid">
          {visible.map((a) => (
            <article
              key={a.id}
              className="agir-card"
              role="button"
              tabIndex={0}
              onClick={() => setOpenAction(a)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setOpenAction(a);
                }
              }}
            >
              <div className="agir-photo">
                <img
                  src={a.img}
                  alt={a.title}
                  className={a.id === 'mangeoire-abreuvoir-eau' ? 'is-contain' : ''}
                  loading="lazy"
                />
                <span className="agir-num">Action {a.num}</span>
                {a.credit && <span className="agir-cred">{a.credit}</span>}
              </div>
              <div className="agir-body">
                <div className="agir-meta-row">
                  <span className="agir-tag">{a.cat}</span>
                  <span className="agir-tag season">{a.season}</span>
                  <span className="agir-tag effort">{a.effort}</span>
                </div>
                <h3>{a.title}</h3>
                <p className="agir-summary">{a.summary}</p>
                <div className="agir-sp-pills">
                  {(a.species || []).slice(0, 4).map((sp) => (
                    <span className="agir-sp-pill" key={sp.name}>
                      {sp.name}
                    </span>
                  ))}
                </div>
                <span className="agir-cta">Lire le guide complet &amp; fonctionnement &rarr;</span>
              </div>
            </article>
          ))}
        </div>
      </main>

      {openAction && (
        <div
          className="agir-modal-bg"
          role="dialog"
          aria-modal="true"
          aria-label={openAction.title}
          onClick={() => setOpenAction(null)}
        >
          <div className="agir-modal" onClick={(e) => e.stopPropagation()}>
            <div className="agir-modal-hero">
              <img
                src={openAction.img}
                alt={openAction.title}
                className={openAction.id === 'mangeoire-abreuvoir-eau' ? 'is-contain' : ''}
              />
              {openAction.credit && <span className="agir-cred">{openAction.credit}</span>}
              <button
                type="button"
                className="agir-modal-close"
                onClick={() => setOpenAction(null)}
                aria-label="Fermer"
              >
                &times;
              </button>
            </div>

            <div className="agir-modal-content">
              <div className="agir-meta-row">
                <span className="agir-tag">Action {openAction.num}</span>
                <span className="agir-tag">{openAction.cat}</span>
                <span className="agir-tag season">{openAction.season}</span>
                <span className="agir-tag effort">{openAction.effort}</span>
              </div>
              <h2>{openAction.title}</h2>
              <p style={{ margin: '0 0 10px', fontSize: '14.5px', color: '#475569' }}>
                {openAction.summary}
              </p>

              <div className="agir-blk eco">
                <h4>Intérêt écologique</h4>
                <p>{openAction.howItWorks}</p>
              </div>

              <div className="agir-blk">
                <h4>Mise en place pratique</h4>
                <ul>
                  {(openAction.steps || []).map((st, idx) => (
                    <li key={idx}>{st}</li>
                  ))}
                </ul>
              </div>

              {openAction.pitfalls && (
                <div className="agir-blk warn">
                  <h4>Points de vigilance</h4>
                  <p>{openAction.pitfalls}</p>
                </div>
              )}

              <div className="agir-blk">
                <h4>Espèces favorisées à Saint-François-Lacroix</h4>
                <div className="agir-links-row">
                  {(openAction.species || []).map((sp) =>
                    sp.slug ? (
                      <Link
                        key={sp.name}
                        className="agir-fiche-link"
                        to={`/fiches/${sp.slug}`}
                        onClick={() => setOpenAction(null)}
                      >
                        {sp.name} &rarr;
                      </Link>
                    ) : (
                      <span className="agir-sp-pill" key={sp.name}>
                        {sp.name}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
