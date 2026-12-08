import { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import fichesData from '../data/fiches.json';
import './FichesPage.css';

export default function FicheDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const index = fichesData.findIndex((f) => f.slug === slug);
  const fiche = index >= 0 ? fichesData[index] : null;
  const total = fichesData.length;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!fiche) {
    return (
      <div className="fiches-page">
        <div className="fiche-wrap" style={{ textAlign: 'center', padding: '60px 20px' }}>
          <h1 style={{ color: '#14532d' }}>Fiche introuvable</h1>
          <p style={{ color: '#475569' }}>
            Cette fiche espèce n&apos;existe pas ou a été renommée.
          </p>
          <Link to="/fiches" className="btn-rand-sp" style={{ textDecoration: 'none' }}>
            ← Revenir à l&apos;index des {total} fiches
          </Link>
        </div>
      </div>
    );
  }

  const prevFiche = fichesData[(index - 1 + total) % total];
  const nextFiche = fichesData[(index + 1) % total];

  const handleRandomFiche = () => {
    let pick = fiche;
    if (total > 1) {
      while (pick.slug === fiche.slug) {
        pick = fichesData[Math.floor(Math.random() * total)];
      }
    }
    navigate(`/fiches/${pick.slug}`);
  };

  const formattedPills = (fiche.pills || []).map((p, idx) => {
    if (idx === 0 && p.includes('Fiche ')) {
      return `${fiche.grp} • Fiche ${index + 1} / ${total}`;
    }
    return p;
  });

  return (
    <div className="fiches-page">
      <div className="f-top-bar">
        <div className="f-top-in">
          <Link className="btn-bk" to="/fiches">
            ← Toutes les fiches ({total})
          </Link>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            <button type="button" className="btn-rand-sp" onClick={handleRandomFiche}>
              🎲 Fiche aléatoire
            </button>
            <button type="button" className="btn-prt" onClick={() => window.print()}>
              🖨️ Imprimer / PDF
            </button>
          </div>
        </div>
      </div>

      <main className="fiche-wrap">
        <section className="hero-sp">
          <div className="pills-row">
            {formattedPills.map((pill, i) => {
              let cls = 'pill p-sfl';
              if (i === 0) cls = 'pill p-grp';
              else if (pill.includes('protégée') || pill.includes('patrimoniale') || pill.includes('Protégée')) {
                cls = 'pill p-prot';
              }
              return (
                <span key={i} className={cls}>
                  {pill}
                </span>
              );
            })}
          </div>
          <h1>{fiche.fr}</h1>
          <div className="sci-line">{fiche.sciFull || fiche.sci}</div>

          <div className="gal-grid">
            {(fiche.gallery || []).map((g, idx) => (
              <figure className="gal-fig" key={idx}>
                <img src={g.img} alt={g.alt || fiche.fr} />
                <figcaption>
                  <span className={`gal-tag${g.isPlate ? ' plate' : ''}`}>
                    {g.tag || (g.isPlate ? 'Planche naturaliste' : 'Photographie')}
                  </span>
                  <br />
                  {g.credit}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <div className="metrics-grid">
          {(fiche.metrics || []).map((m, idx) => (
            <div className="m-card" key={idx}>
              <div className="ml">{m.label}</div>
              <div className="mv">{m.value}</div>
            </div>
          ))}
        </div>

        <div className="dual-grid">
          <article className="sec-card">
            <h2>
              Comment la reconnaître sur le terrain{' '}
              <span className="lvl-tag lvl-am">Repères pour tous</span>
            </h2>
            <ul className="crit-list">
              {(fiche.amateur || []).map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
            {fiche.confusion && (
              <div className="conf-box">
                <b>⚠️ Confusions possibles :</b> {fiche.confusion}
              </div>
            )}
          </article>

          <article className="sec-card">
            <h2>
              Approche naturaliste &amp; scientifique{' '}
              <span className="lvl-tag lvl-sc">Détails scientifiques</span>
            </h2>
            {fiche.taxo && <div className="taxo-line">{fiche.taxo}</div>}
            {(fiche.sciBlocks || []).map((blk, idx) => (
              <div key={idx}>
                <div className="sub-h">{blk.title}</div>
                <p className="sub-p">{blk.text}</p>
              </div>
            ))}
          </article>
        </div>

        {fiche.care && (
          <section className="care-band">
            <h3>🌿 Comment préserver cette espèce à Saint-François-Lacroix ?</h3>
            <p>{fiche.care}</p>
          </section>
        )}

        {fiche.sources && (
          <section className="src-band">
            <b>Sources &amp; crédits scientifiques :</b> {fiche.sources}
          </section>
        )}

        <div className="pager">
          <Link className="btn-bk" to={`/fiches/${prevFiche.slug}`}>
            ← {prevFiche.fr}
          </Link>
          <Link className="btn-bk" to="/fiches">
            Revenir à l&apos;index ({total} fiches)
          </Link>
          <Link className="btn-bk" to={`/fiches/${nextFiche.slug}`}>
            {nextFiche.fr} →
          </Link>
        </div>
      </main>
    </div>
  );
}
