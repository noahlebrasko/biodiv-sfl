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
          <span className="hero-pill">12 gestes concrets • Recommandations LPO, SFEPM &amp; OFB</span>
          <h1>Actions en faveur de la biodiversité au jardin</h1>
          <p className="lead">
            Chaque jardin, verger ou talus de Saint-François-Lacroix peut devenir un véritable relais de
            vie sauvage. Découvrez 12 aménagements accessibles expliqués pas à pas : comment ils
            fonctionnent, quelles espèces ils attirent et les erreurs à éviter.
          </p>
        </div>
      </section>

      <main className="agir-wrap">
        <div className="agir-intro-band">
          <b>Pourquoi ça fonctionne ?</b> Pour s&apos;installer durablement, oiseaux, hérissons,
          pollinisateurs ou amphibiens ont besoin de trois piliers sur un même secteur : le{' '}
          <b>gîte</b> (abris, cavités, bois mort, murets), le <b>couvert</b> (eau, fleurs locales,
          insectes proies) et la <b>continuité</b> (haies, herbes hautes pour se déplacer sans être
          piégé). Même un petit aménagement fait la différence !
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
                <img src={a.img} alt={a.title} loading="lazy" />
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
              <img src={openAction.img} alt={openAction.title} />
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
                <h4>🔬 Comment ça marche ? (Rôle écologique)</h4>
                <p>{openAction.howItWorks}</p>
              </div>

              <div className="agir-blk">
                <h4>🛠️ Comment mettre en place cette action ?</h4>
                <ul>
                  {(openAction.steps || []).map((st, idx) => (
                    <li key={idx}>{st}</li>
                  ))}
                </ul>
              </div>

              {openAction.pitfalls && (
                <div className="agir-blk warn">
                  <h4>⚠️ Les erreurs à éviter</h4>
                  <p>{openAction.pitfalls}</p>
                </div>
              )}

              <div className="agir-blk">
                <h4>🦉 Espèces accueillies à Saint-François-Lacroix</h4>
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
