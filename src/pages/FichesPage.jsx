import { useMemo, useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import fichesData from '../data/fiches.json';
import './FichesPage.css';

function normalizeText(value) {
  return String(value || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export default function FichesPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const initialGrp = searchParams.get('grp') || 'ALL';

  const [curGrp, setCurGrp] = useState(initialGrp);
  const [query, setQuery] = useState(initialQuery);

  useEffect(() => {
    const qParam = searchParams.get('q');
    const grpParam = searchParams.get('grp');
    if (qParam !== null) setQuery(qParam);
    if (grpParam) setCurGrp(grpParam);
  }, [searchParams]);

  const totalCount = fichesData.length;
  const protCount = useMemo(() => fichesData.filter((f) => f.prot).length, []);

  const groupStats = useMemo(() => {
    const counts = new Map();
    for (const f of fichesData) {
      counts.set(f.grp, (counts.get(f.grp) || 0) + 1);
    }
    return Array.from(counts.entries());
  }, []);

  const filteredFiches = useMemo(() => {
    const q = normalizeText(query.trim());
    return fichesData.filter((f) => {
      if (curGrp === 'PROT' && !f.prot) return false;
      if (curGrp !== 'ALL' && curGrp !== 'PROT' && f.grp !== curGrp) return false;
      if (!q) return true;
      const hay = normalizeText(`${f.fr} ${f.sci} ${f.grp} ${f.hab}`);
      return hay.includes(q);
    });
  }, [curGrp, query]);

  const handleRandomFiche = () => {
    const pick = fichesData[Math.floor(Math.random() * fichesData.length)];
    if (pick) navigate(`/fiches/${pick.slug}`);
  };

  return (
    <div className="fiches-page">
      <section className="fiches-hero">
        <div className="fiches-hero-in">
          <span className="fiches-hero-pill">
            {totalCount} monographies naturalistes • Repères pour tous &amp; approche scientifique
          </span>
          <h1>Fiches Espèces de Saint-François-Lacroix</h1>
          <p className="lead">
            Mammifères, oiseaux, reptiles, amphibiens, papillons, coléoptères, orthoptères, mantes,
            punaises, abeilles, araignées, myriapodes, mollusques, plantes et champignons : chaque
            fiche mêle repères simples pour tous, diagnostic scientifique rigoureux, critères de
            confusion et gestes de préservation.
          </p>
        </div>
      </section>

      <main className="fiches-wrap">
        <div className="fiches-top-tools">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
            <button type="button" className="btn-rand-sp" onClick={handleRandomFiche}>
              🎲 Lire une fiche espèce aléatoire
            </button>
            <span style={{ fontSize: '13px', color: '#475569' }}>
              <b>{filteredFiches.length}</b> fiche(s) affichée(s) sur {totalCount}
            </span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
            <input
              type="search"
              className="fiches-search-in"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher un nom (ex : Sonneur, Torcol, Saule)..."
              aria-label="Filtrer les fiches espèces"
            />
          </div>
        </div>

        <div className="fiches-filter-bar" role="group" aria-label="Filtrer par groupe taxonomique">
          <button
            type="button"
            className={`f-pill${curGrp === 'ALL' ? ' active' : ''}`}
            onClick={() => setCurGrp('ALL')}
          >
            Toutes ({totalCount})
          </button>
          <button
            type="button"
            className={`f-pill${curGrp === 'PROT' ? ' active' : ''}`}
            onClick={() => setCurGrp('PROT')}
          >
            Protégées &amp; patrimoniales ({protCount})
          </button>
          {groupStats.map(([grp, cnt]) => (
            <button
              key={grp}
              type="button"
              className={`f-pill${curGrp === grp ? ' active' : ''}`}
              onClick={() => setCurGrp(grp)}
            >
              {grp} ({cnt})
            </button>
          ))}
        </div>

        <div className="sp-grid">
          {filteredFiches.map((c) => (
            <Link key={c.slug} className="sp-card" to={`/fiches/${c.slug}`}>
              <div className="sp-card-img">
                <img src={c.img} alt={c.fr} loading="lazy" />
              </div>
              <div className="sp-card-body">
                <div className="sp-tags">
                  <span className="t-badge">{c.grp}</span>
                  {c.prot && <span className="t-badge prot">Protégée / Patrimoniale</span>}
                  {c.plate && <span className="t-badge plate">+ Planche</span>}
                </div>
                <h3>{c.fr}</h3>
                <div className="sp-sci">{c.sci}</div>
                <div className="sp-hab">{c.hab}</div>
                <div className="sp-cta">
                  {c.cnt > 0 ? `SFL : ${c.cnt} obs. • ` : ''}Lire la fiche complète →
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
