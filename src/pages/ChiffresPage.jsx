import { useEffect, useMemo, useState } from 'react';
import dashData from '../data/dashboard_data.json';
import './ChiffresPage.css';

const MONTHS_SHORT = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'];

function norm(s) {
  return String(s || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function formatDateFr(iso) {
  if (!iso) return '—';
  try {
    return new Date(iso).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
  } catch {
    return iso;
  }
}

function buildAccumPlot(pts) {
  if (!pts || pts.length === 0) {
    return { W: 760, H: 240, padL: 48, padR: 18, padT: 18, padB: 34, maxObs: 1, maxTax: 1, mapped: [], path: '', area: '' };
  }
  const W = 760;
  const H = 240;
  const padL = 48;
  const padR = 18;
  const padT = 18;
  const padB = 34;
  const maxObs = Math.max(...pts.map((p) => p.obs), 1);
  const maxTax = Math.max(...pts.map((p) => p.taxa), 1);

  const mapped = pts.map((p) => ({
    ...p,
    x: padL + (p.obs / maxObs) * (W - padL - padR),
    y: padT + (1 - p.taxa / maxTax) * (H - padT - padB),
  }));
  const path = mapped
    .map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(' ');
  const last = mapped[mapped.length - 1];
  const first = mapped[0];
  const baseY = H - padB;
  const area = `${path} L${last.x.toFixed(1)},${baseY} L${first.x.toFixed(1)},${baseY} Z`;

  return { W, H, padL, padR, padT, padB, maxObs, maxTax, mapped, path, area };
}

const ACCUM_PLOT = buildAccumPlot(dashData.accum || []);

export default function ChiffresPage() {
  const [liveData, setLiveData] = useState(null);
  const [hourMode, setHourMode] = useState('total'); // 'total' | 'lep'
  const [monthYear, setMonthYear] = useState('ALL');
  const [sortKey, setSortKey] = useState('obs');
  const [sortDir, setSortDir] = useState('desc');

  const [nidSearch, setNidSearch] = useState('');
  const [nidGroup, setNidGroup] = useState('ALL');
  const [nidPage, setNidPage] = useState(0);

  useEffect(() => {
    let active = true;
    fetch('data/inaturalist_live.json')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (active && d) setLiveData(d);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const m = dashData.metrics;
  const accumPlot = ACCUM_PLOT;

  const hoursArr = hourMode === 'lep' ? dashData.hours_lep : dashData.hours_total;
  const maxHour = Math.max(...hoursArr, 1);

  const monthsArr = useMemo(() => {
    if (monthYear === 'ALL') return dashData.months_total;
    return dashData.months_yr[monthYear] || dashData.months_total;
  }, [monthYear]);
  const maxMonth = Math.max(...monthsArr, 1);

  const microZonesEntries = useMemo(() => {
    return Object.entries(dashData.micro_zones || {}).sort((a, b) => b[1].obs - a[1].obs);
  }, []);
  const maxMicroObs = Math.max(...microZonesEntries.map(([, v]) => v.obs), 1);
  const maxGuildObs = Math.max(...(dashData.guilds || []).map((g) => g.obs), 1);

  const heatmapMax = useMemo(() => {
    let mx = 1;
    for (const arr of Object.values(dashData.heatmap || {})) {
      for (const v of arr) {
        if (v > mx) mx = v;
      }
    }
    return mx;
  }, []);

  const sortedGroups = useMemo(() => {
    const copy = [...(dashData.groups || [])];
    copy.sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      if (typeof av === 'string') {
        return sortDir === 'asc' ? av.localeCompare(bv, 'fr') : bv.localeCompare(av, 'fr');
      }
      return sortDir === 'asc' ? av - bv : bv - av;
    });
    return copy;
  }, [sortKey, sortDir]);

  const toggleSort = (key) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir(key === 'g' ? 'asc' : 'desc');
    }
  };

  const nidGroups = useMemo(() => {
    const s = new Set((dashData.needs_id || []).map((x) => x.g).filter(Boolean));
    return [...s].sort((a, b) => a.localeCompare(b, 'fr'));
  }, []);

  const filteredNid = useMemo(() => {
    const q = norm(nidSearch.trim());
    return (dashData.needs_id || []).filter((item) => {
      if (nidGroup !== 'ALL' && item.g !== nidGroup) return false;
      if (!q) return true;
      return norm(`${item.fr || ''} ${item.s || ''} ${item.g || ''}`).includes(q);
    });
  }, [nidSearch, nidGroup]);

  const pageSize = 24;
  const maxPage = Math.max(0, Math.ceil(filteredNid.length / pageSize) - 1);
  const safePage = Math.min(nidPage, maxPage);
  const visibleNid = filteredNid.slice(safePage * pageSize, (safePage + 1) * pageSize);

  return (
    <div>
      <section className="ch-hero">
        <div className="ch-hero-in">
          <span className="ch-pill">
            Tableau de bord communal • Données &amp; synchro iNaturalist
          </span>
          <h1>Chiffres clés &amp; saisons</h1>
          <p>
            Évolution de l&apos;inventaire de Saint-François-Lacroix : rythme des découvertes, saisons et grands groupes.
          </p>
        </div>
      </section>

      <main className="ch-wrap">
        <div className="ch-kpi-grid">
          <div className="ch-kpi is-live">
            <div className="ch-kpi-v">
              {liveData ? liveData.total_observations.toLocaleString('fr-FR') : m.total_obs}
            </div>
            <div className="ch-kpi-l">Observations iNaturalist (Live)</div>
            <div className="ch-kpi-s">
              {liveData
                ? `Mis à jour le ${formatDateFr(liveData.updated_at)}`
                : 'Base consolidée communale'}
            </div>
          </div>

          <div className="ch-kpi is-live">
            <div className="ch-kpi-v">
              {liveData ? liveData.research_grade_observations.toLocaleString('fr-FR') : m.rg_obs}
            </div>
            <div className="ch-kpi-l">Validées « Qualité recherche »</div>
            <div className="ch-kpi-s">
              {liveData
                ? `${liveData.total_species} espèces confirmées en direct`
                : `${m.species_level} espèces consolidées`}
            </div>
          </div>

          <div className="ch-kpi">
            <div className="ch-kpi-v">{m.total_taxa.toLocaleString('fr-FR')}</div>
            <div className="ch-kpi-l">Taxons dans l&apos;Atlas complet</div>
            <div className="ch-kpi-s">dont {m.species_level} identifiés à l&apos;espèce</div>
          </div>

          <div className="ch-kpi">
            <div className="ch-kpi-v">{m.cov_pct}%</div>
            <div className="ch-kpi-l">Couverture estimée (Chao1)</div>
            <div className="ch-kpi-s">
              Richesse théorique ≈ {Math.round(m.chao1).toLocaleString('fr-FR')} taxons
            </div>
          </div>

          <div className="ch-kpi">
            <div className="ch-kpi-v">{m.shannon}</div>
            <div className="ch-kpi-l">Indice de Shannon (H&apos;)</div>
            <div className="ch-kpi-s">Équitabilité de Piélou : {m.pielou}</div>
          </div>

          <div className="ch-kpi">
            <div className="ch-kpi-v" style={{ color: '#b45309' }}>
              {m.patrimonial}
            </div>
            <div className="ch-kpi-l">Espèces patrimoniales</div>
            <div className="ch-kpi-s">{m.eee} espèces exotiques envahissantes</div>
          </div>
        </div>

        {/* Live iNaturalist feed */}
        {liveData && Array.isArray(liveData.recent_observations) && (
          <section className="ch-card">
            <div className="ch-card-head">
              <div>
                <h2>Dernières observations synchronisées en direct (iNaturalist)</h2>
                <p className="ch-card-sub">
                  Synchronisation automatique hebdomadaire avec masquage des coordonnées pour les
                  espèces sensibles ou menacées.
                </p>
              </div>
              <span className="ch-pat-pill" style={{ background: '#dbeafe', color: '#1e40af' }}>
                Synchro : {formatDateFr(liveData.updated_at)}
              </span>
            </div>
            <div className="ch-live-strip">
              {liveData.recent_observations.slice(0, 8).map((obs) => (
                <a
                  key={obs.id}
                  href={obs.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ch-live-item"
                >
                  {obs.photo && <img src={obs.photo} alt={obs.fr || obs.sci} loading="lazy" />}
                  <div className="ch-live-txt">
                    <strong>{obs.fr || obs.sci}</strong>
                    {obs.fr && obs.fr.toLowerCase() !== String(obs.sci || '').toLowerCase() && (
                      <small>
                        <i>{obs.sci}</i>
                      </small>
                    )}
                    <small>
                      {obs.observed_on} •{' '}
                      {obs.quality_grade === 'research' ? 'Confirmée' : 'À identifier'}
                      {obs.coordinates_masked ? ' • GPS masqué' : ''}
                    </small>
                  </div>
                </a>
              ))}
            </div>
          </section>
        )}

        {/* Accumulation curve */}
        <section className="ch-card">
          <div className="ch-card-head">
            <div>
              <h2>Rythme des découvertes sur la commune (courbe d&apos;accumulation)</h2>
              <p className="ch-card-sub">
                Évolution du nombre cumulé de taxons découverts en fonction de l&apos;effort
                d&apos;observation ({m.singletons} singletons, {m.doubletons} doubletons).
              </p>
            </div>
          </div>
          <div className="ch-svg-box">
            <svg viewBox={`0 0 ${accumPlot.W} ${accumPlot.H}`} role="img" aria-label="Courbe d'accumulation des taxons">
              <defs>
                <linearGradient id="accumGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#16a34a" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#16a34a" stopOpacity="0.03" />
                </linearGradient>
              </defs>
              {[0.25, 0.5, 0.75, 1].map((frac) => {
                const y =
                  accumPlot.padT + (1 - frac) * (accumPlot.H - accumPlot.padT - accumPlot.padB);
                return (
                  <g key={frac}>
                    <line
                      x1={accumPlot.padL}
                      y1={y}
                      x2={accumPlot.W - accumPlot.padR}
                      y2={y}
                      stroke="#e2e8f0"
                      strokeDasharray="4 4"
                    />
                    <text
                      x={accumPlot.padL - 8}
                      y={y + 4}
                      textAnchor="end"
                      fontSize="10"
                      fill="#64748b"
                    >
                      {Math.round(accumPlot.maxTax * frac)}
                    </text>
                  </g>
                );
              })}
              <path d={accumPlot.area} fill="url(#accumGrad)" />
              <path d={accumPlot.path} fill="none" stroke="#15803d" strokeWidth="2.8" />
              {accumPlot.mapped
                .filter((_, idx) => idx % 8 === 0 || idx === accumPlot.mapped.length - 1)
                .map((p) => (
                  <g key={p.obs}>
                    <circle cx={p.x} cy={p.y} r="3.4" fill="#14532d" stroke="#fff" strokeWidth="1.2">
                      <title>{`${p.date} : ${p.taxa} taxons (${p.obs} obs.)`}</title>
                    </circle>
                    <text
                      x={p.x}
                      y={accumPlot.H - 12}
                      textAnchor="middle"
                      fontSize="9.5"
                      fill="#475569"
                    >
                      {p.obs}
                    </text>
                  </g>
                ))}
            </svg>
          </div>
        </section>

        {/* Hourly + Monthly */}
        <div className="ch-grid-2">
          <section className="ch-card">
            <div className="ch-card-head">
              <div>
                <h2>À quelle heure observe-t-on la nature ? (24h)</h2>
                <p className="ch-card-sub">Pics diurnes vs piégeage nocturne des hétérocères.</p>
              </div>
              <div className="ch-tabs">
                <button
                  type="button"
                  className={`ch-tab${hourMode === 'total' ? ' active' : ''}`}
                  onClick={() => setHourMode('total')}
                >
                  Toutes espèces
                </button>
                <button
                  type="button"
                  className={`ch-tab${hourMode === 'lep' ? ' active' : ''}`}
                  onClick={() => setHourMode('lep')}
                >
                  Papillons (Lép.)
                </button>
              </div>
            </div>
            <div className="ch-bars is-24h">
              {hoursArr.map((val, hr) => (
                <div key={hr} className="ch-bar-col" title={`${hr}h : ${val} obs.`}>
                  {val > 0 && <span className="ch-bar-val">{val}</span>}
                  <div
                    className={`ch-bar-fill${hourMode === 'lep' ? ' is-amber' : ''}`}
                    style={{ height: `${Math.max(val > 0 ? 4 : 0, (val / maxHour) * 100)}%` }}
                  />
                </div>
              ))}
            </div>
            <div className="ch-bar-lbls">
              {hoursArr.map((_, hr) => (
                <span key={hr} className="ch-bar-lbl">
                  {hr % 3 === 0 ? `${hr}h` : ''}
                </span>
              ))}
            </div>
          </section>

          <section className="ch-card">
            <div className="ch-card-head">
              <div>
                <h2>Les mois les plus animés (2024–2026)</h2>
                <p className="ch-card-sub">Effort d&apos;observation saisonnier sur le village.</p>
              </div>
              <div className="ch-tabs">
                {['ALL', '2024', '2025', '2026'].map((yr) => (
                  <button
                    key={yr}
                    type="button"
                    className={`ch-tab${monthYear === yr ? ' active' : ''}`}
                    onClick={() => setMonthYear(yr)}
                  >
                    {yr === 'ALL' ? 'Cumul' : yr}
                  </button>
                ))}
              </div>
            </div>
            <div className="ch-bars is-24h">
              {monthsArr.map((val, idx) => (
                <div key={MONTHS_SHORT[idx]} className="ch-bar-col" title={`${MONTHS_SHORT[idx]} : ${val} obs.`}>
                  {val > 0 && <span className="ch-bar-val">{val}</span>}
                  <div
                    className="ch-bar-fill"
                    style={{ height: `${Math.max(val > 0 ? 4 : 0, (val / maxMonth) * 100)}%` }}
                  />
                </div>
              ))}
            </div>
            <div className="ch-bar-lbls">
              {MONTHS_SHORT.map((lbl) => (
                <span key={lbl} className="ch-bar-lbl">
                  {lbl}
                </span>
              ))}
            </div>
          </section>
        </div>

        {/* Micro-zones + Guilds */}
        <div className="ch-grid-2">
          <section className="ch-card">
            <div className="ch-card-head">
              <div>
                <h2>Secteurs les plus observés autour du village</h2>
                <p className="ch-card-sub">Répartition spatiale par entité géographique.</p>
              </div>
            </div>
            <div className="ch-hbars">
              {microZonesEntries.map(([name, val]) => (
                <div key={name} className="ch-hbar-row">
                  <div className="ch-hbar-lbl">{name}</div>
                  <div className="ch-hbar-track">
                    <div
                      className="ch-hbar-fill"
                      style={{ width: `${(val.obs / maxMicroObs) * 100}%` }}
                    />
                  </div>
                  <div className="ch-hbar-num">
                    {val.obs} obs. ({val.taxa} tax.)
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="ch-card">
            <div className="ch-card-head">
              <div>
                <h2>Guildes écologiques et rôles fonctionnels</h2>
                <p className="ch-card-sub">Fonctions trophiques des espèces observées.</p>
              </div>
            </div>
            <div className="ch-hbars">
              {(dashData.guilds || []).map((g) => (
                <div key={g.name} className="ch-hbar-row">
                  <div className="ch-hbar-lbl">{g.name}</div>
                  <div className="ch-hbar-track">
                    <div
                      className="ch-hbar-fill"
                      style={{
                        width: `${(g.obs / maxGuildObs) * 100}%`,
                        background: 'linear-gradient(90deg, #0d9488, #0f766e)',
                      }}
                    />
                  </div>
                  <div className="ch-hbar-num">
                    {g.obs} obs. ({g.taxa} tax.)
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Phenological heatmap */}
        <section className="ch-card">
          <div className="ch-card-head">
            <div>
              <h2>Calendrier des grands groupes au fil de l&apos;année</h2>
              <p className="ch-card-sub">
                Nombre d&apos;observations par mois pour les {Object.keys(dashData.heatmap || {}).length} grands ensembles faunistiques.
              </p>
            </div>
          </div>
          <div className="ch-heat-wrap">
            <table className="ch-heat-tbl">
              <thead>
                <tr>
                  <th>Ensemble taxonomique</th>
                  {MONTHS_SHORT.map((mo) => (
                    <th key={mo}>{mo}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {Object.entries(dashData.heatmap || {}).map(([grp, vals]) => (
                  <tr key={grp}>
                    <td>{grp}</td>
                    {vals.map((v, i) => {
                      const ratio = v / heatmapMax;
                      const alpha = v === 0 ? 0 : 0.12 + ratio * 0.78;
                      const bg = v === 0 ? '#ffffff' : `rgba(21, 128, 61, ${alpha.toFixed(2)})`;
                      const fg = ratio > 0.45 ? '#ffffff' : '#0f172a';
                      return (
                        <td key={i} style={{ background: bg, color: fg, fontWeight: v > 0 ? 700 : 400 }}>
                          {v || '·'}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Taxonomic groups table */}
        <section className="ch-card">
          <div className="ch-card-head">
            <div>
              <h2>Répartition par groupe taxonomique ({sortedGroups.length} groupes)</h2>
              <p className="ch-card-sub">Cliquez sur une colonne pour trier le tableau.</p>
            </div>
          </div>
          <div className="ch-tbl-wrap">
            <table className="ch-tbl">
              <thead>
                <tr>
                  <th onClick={() => toggleSort('g')}>Groupe taxonomique</th>
                  <th onClick={() => toggleSort('obs')}>Observations</th>
                  <th onClick={() => toggleSort('taxa')}>Taxons</th>
                  <th onClick={() => toggleSort('rg')}>Confirmées (RG)</th>
                  <th onClick={() => toggleSort('pct_rg')}>% Confirmées</th>
                  <th onClick={() => toggleSort('pat')}>Patrimoniales</th>
                </tr>
              </thead>
              <tbody>
                {sortedGroups.map((row) => (
                  <tr key={row.g}>
                    <td>
                      <b>{row.g}</b>
                    </td>
                    <td>{row.obs}</td>
                    <td>{row.taxa}</td>
                    <td>{row.rg}</td>
                    <td>{row.pct_rg}%</td>
                    <td>{row.pat > 0 ? <span className="ch-pat-pill">{row.pat}</span> : '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Needs ID */}
        <section className="ch-card">
          <div className="ch-card-head">
            <div>
              <h2>
                Aidez à identifier ces observations en attente ({filteredNid.length} sur{' '}
                {(dashData.needs_id || []).length})
              </h2>
              <p className="ch-card-sub">
                Observations nécessitant encore un avis sur iNaturalist pour passer en « Qualité
                recherche ».
              </p>
            </div>
          </div>

          <div className="ch-nid-tools">
            <input
              type="search"
              value={nidSearch}
              onChange={(e) => {
                setNidSearch(e.target.value);
                setNidPage(0);
              }}
              placeholder="Filtrer par nom français, scientifique…"
              aria-label="Filtrer les observations à identifier"
            />
            <select
              value={nidGroup}
              onChange={(e) => {
                setNidGroup(e.target.value);
                setNidPage(0);
              }}
              aria-label="Filtrer par groupe"
            >
              <option value="ALL">Tous les groupes</option>
              {nidGroups.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>

          <div className="ch-nid-grid">
            {visibleNid.map((item) => (
              <div key={item.id} className="ch-nid-card">
                {item.tid && item.img ? (
                  <img
                    src={`assets/thumbs/${item.tid}.jpg`}
                    alt={item.fr || item.s}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                ) : null}
                <div className="ch-nid-body">
                  <h4>{item.fr || item.s}</h4>
                  {item.fr && item.fr.toLowerCase() !== String(item.s || '').toLowerCase() && (
                    <div className="ch-nid-sci">{item.s}</div>
                  )}
                  <div className="ch-nid-meta">
                    {item.g} • {item.d}
                  </div>
                  <a
                    href={item.u}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ch-nid-link"
                  >
                    Proposer une identification &rarr;
                  </a>
                </div>
              </div>
            ))}
          </div>

          {maxPage > 0 && (
            <div className="ch-pager">
              <button
                type="button"
                className="ch-tab"
                disabled={safePage <= 0}
                onClick={() => setNidPage((p) => Math.max(0, p - 1))}
              >
                &larr; Précédent
              </button>
              <span style={{ fontSize: '12.5px', fontWeight: 700, color: '#334155' }}>
                Page {safePage + 1} / {maxPage + 1}
              </span>
              <button
                type="button"
                className="ch-tab"
                disabled={safePage >= maxPage}
                onClick={() => setNidPage((p) => Math.min(maxPage, p + 1))}
              >
                Suivant &rarr;
              </button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
