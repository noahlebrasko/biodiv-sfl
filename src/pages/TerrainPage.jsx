import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import siteStats from '../data/site_stats.json';
import {
  clearTerrainState,
  loadTerrainState,
  toggleCellExplored,
  updateCellNote,
} from '../utils/terrainStorage';
import './TerrainPage.css';

function haversineMeters(lat1, lon1, lat2, lon2) {
  const R = 6371000;
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export default function TerrainPage() {
  const [online, setOnline] = useState(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [installPrompt, setInstallPrompt] = useState(null);
  const [swReady, setSwReady] = useState(false);
  const [cacheProgress, setCacheProgress] = useState(null);

  const [cells, setCells] = useState([]);
  const [terrainState, setTerrainState] = useState(() => loadTerrainState());

  const [scope, setScope] = useState('zone_blanche'); // 'zone_blanche' | 'all_unexplored'
  const [statusFilter, setStatusFilter] = useState('ALL'); // 'ALL' | 'TODO' | 'DONE'
  const [query, setQuery] = useState('');
  const [nearestInfo, setNearestInfo] = useState('');

  const publicPoints = Number(siteStats.public_points || 1805).toLocaleString('fr-FR');
  const fichesCount = Number(siteStats.fiches_count || 100);

  useEffect(() => {
    const onOnline = () => setOnline(true);
    const onOffline = () => setOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);

    const onBeforeInstall = (e) => {
      e.preventDefault();
      setInstallPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', onBeforeInstall);

    const onTerrainUpdated = () => setTerrainState(loadTerrainState());
    window.addEventListener('biodiv-terrain-updated', onTerrainUpdated);

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.ready.then(() => setSwReady(true)).catch(() => {});
      const onMsg = (event) => {
        const d = event.data;
        if (!d) return;
        if (d.type === 'PRECACHE_PROGRESS') {
          setCacheProgress({ done: d.done, total: d.total, finished: false });
        } else if (d.type === 'PRECACHE_DONE') {
          setCacheProgress({ done: d.done, total: d.total, finished: true });
        }
      };
      navigator.serviceWorker.addEventListener('message', onMsg);
      return () => {
        window.removeEventListener('online', onOnline);
        window.removeEventListener('offline', onOffline);
        window.removeEventListener('beforeinstallprompt', onBeforeInstall);
        window.removeEventListener('biodiv-terrain-updated', onTerrainUpdated);
        navigator.serviceWorker.removeEventListener('message', onMsg);
      };
    }

    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('biodiv-terrain-updated', onTerrainUpdated);
    };
  }, []);

  useEffect(() => {
    let active = true;
    fetch('02_Commune_et_Grille_ZonesBlanches_250m.geojson')
      .then((r) => (r.ok ? r.json() : null))
      .then((geo) => {
        if (!active || !geo) return;
        const list = (geo.features || [])
          .filter((f) => f.properties?.feature_type === 'grid_250m')
          .map((f) => f.properties)
          .sort((a, b) => a.cell_id.localeCompare(b.cell_id));
        setCells(list);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const whiteCells = useMemo(
    () => cells.filter((c) => c.zone_status === 'zone_blanche'),
    [cells]
  );

  const exploredWhiteCount = useMemo(() => {
    return whiteCells.filter((c) => terrainState.explored?.[c.cell_id]?.done).length;
  }, [whiteCells, terrainState]);

  const visibleCells = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cells.filter((c) => {
      if (scope === 'zone_blanche' && c.zone_status !== 'zone_blanche') return false;
      if (
        scope === 'all_unexplored' &&
        c.zone_status !== 'zone_blanche' &&
        c.zone_status !== 'sous_prospectee'
      ) {
        return false;
      }
      const isDone = Boolean(terrainState.explored?.[c.cell_id]?.done);
      if (statusFilter === 'TODO' && isDone) return false;
      if (statusFilter === 'DONE' && !isDone) return false;
      if (q) {
        const note = (terrainState.explored?.[c.cell_id]?.note || '').toLowerCase();
        if (!c.cell_id.toLowerCase().includes(q) && !note.includes(q)) return false;
      }
      return true;
    });
  }, [cells, scope, statusFilter, query, terrainState]);

  const handlePrecacheOffline = async () => {
    if (!('serviceWorker' in navigator)) {
      alert('Ce navigateur ne permet pas la consultation hors-ligne.');
      return;
    }
    const reg = await navigator.serviceWorker.ready;
    const worker = reg.active || navigator.serviceWorker.controller;
    if (!worker) {
      alert('Préparation en cours : rechargez la page une fois puis réessayez.');
      return;
    }

    const fichesMod = await import('../data/fiches.json');
    const urls = [
      './02_Commune_et_Grille_ZonesBlanches_250m.geojson',
      './02_Observations_Saint_Francois_Lacroix.geojson',
      './data/inaturalist_live.json',
      ...(fichesMod.default || []).map((f) => `./fiches/${f.slug}.html`),
    ];
    setCacheProgress({ done: 0, total: urls.length, finished: false });
    worker.postMessage({ type: 'PRECACHE_TERRAIN', urls });
  };

  const handleInstallApp = async () => {
    if (!installPrompt) return;
    installPrompt.prompt();
    await installPrompt.userChoice;
    setInstallPrompt(null);
  };

  const handleFindNearestCell = () => {
    if (!navigator.geolocation || cells.length === 0) {
      setNearestInfo('Géolocalisation indisponible sur cet appareil.');
      return;
    }
    setNearestInfo('Recherche de votre position en cours…');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        let best = null;
        let bestDist = Infinity;
        for (const c of cells) {
          const d = haversineMeters(latitude, longitude, c.centroid_lat, c.centroid_lon);
          if (d < bestDist) {
            bestDist = d;
            best = c;
          }
        }
        if (best) {
          setQuery(best.cell_id);
          setScope('all_unexplored');
          setStatusFilter('ALL');
          setNearestInfo(
            `Le secteur le plus proche de vous est ${best.cell_id} (à environ ${Math.round(bestDist)} m).`
          );
        }
      },
      () => setNearestInfo('Position GPS non autorisée ou signal indisponible.'),
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const handleExportNotes = () => {
    const payload = {
      exported_at: new Date().toISOString(),
      commune: 'Saint-François-Lacroix (57320)',
      progress: {
        explored_white_cells: exploredWhiteCount,
        total_white_cells: whiteCells.length,
      },
      cells: terrainState.explored,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `carnet_balade_sfl_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const pct = whiteCells.length > 0 ? Math.round((exploredWhiteCount / whiteCells.length) * 100) : 0;

  return (
    <div>
      <section className="tr-hero">
        <div className="tr-hero-in">
          <span className="tr-pill">Carnet de balade &amp; consultation sans réseau • Saint-François-Lacroix</span>
          <h1>Mode Terrain : explorer les coins oubliés du village</h1>
          <p>
            Certains chemins, haies et bosquets entre Saint-François et Lacroix n&apos;ont encore jamais reçu une seule observation. Cette page est votre carnet de promenade pour trouver ces secteurs encore vierges près de chez vous, noter ce que vous y voyez et garder le site sous la main même sans réseau 4G.
          </p>
        </div>
      </section>

      <main className="tr-wrap">
        <section className="tr-guide-box" aria-label="À quoi sert le Mode Terrain">
          <h2>À quoi sert cette page et comment s&apos;en servir ?</h2>
          <div className="tr-guide-grid">
            <div className="tr-guide-step">
              <strong>1. Repérez un secteur encore vierge</strong>
              La commune est découpée en carrés de 250 m × 250 m. Les {whiteCells.length || 80} secteurs ci-dessous n&apos;ont aucune observation connue : ce sont vos idées de balade !
            </div>
            <div className="tr-guide-step">
              <strong>2. Gardez vos notes de promenade</strong>
              Cochez un secteur quand vous y êtes passé et notez ce que vous y avez vu (mare, haie fleurie, traces…). Tout reste enregistré sur votre téléphone et s&apos;affiche en bleu sur la Carte.
            </div>
            <div className="tr-guide-step">
              <strong>3. Emportez le site même sans 4G</strong>
              Avant de partir en forêt ou vers Lacroix, cliquez sur « Télécharger pour consulter sans réseau » pour ouvrir les 100 fiches espèces et les points de la carte hors-ligne.
            </div>
          </div>
        </section>

        <div className="tr-top-grid">
          <div className="tr-card">
            <span className={`tr-status-badge ${online ? 'is-online' : 'is-offline'}`}>
              {online ? '🟢 Connexion internet active' : '🟠 Mode hors-ligne actif (sans réseau)'}
            </span>
            <h2>Emporter le site sans réseau (forêt, chemins…)</h2>
            <p>
              Télécharge sur votre appareil les {publicPoints} observations publiques, la carte des secteurs à explorer et les {fichesCount} fiches espèces pour tout consulter même quand le téléphone ne capte plus.
            </p>
            <div className="tr-actions">
              <button
                type="button"
                className="tr-btn"
                disabled={!swReady || (cacheProgress && !cacheProgress.finished)}
                onClick={handlePrecacheOffline}
              >
                {cacheProgress && !cacheProgress.finished
                  ? 'Téléchargement en cours…'
                  : '📥 Télécharger pour consulter sans réseau'}
              </button>
              {installPrompt && (
                <button type="button" className="tr-btn-sec" onClick={handleInstallApp}>
                  📲 Ajouter sur l&apos;écran d&apos;accueil
                </button>
              )}
            </div>
            {cacheProgress && (
              <div className="tr-progress-wrap">
                <div className="tr-progress-bar">
                  <div
                    className="tr-progress-fill"
                    style={{
                      width: `${Math.round((cacheProgress.done / Math.max(cacheProgress.total, 1)) * 100)}%`,
                    }}
                  />
                </div>
                <div className="tr-progress-txt">
                  {cacheProgress.finished
                    ? `✓ C'est prêt ! (${cacheProgress.done} fichiers enregistrés pour consultation sans réseau)`
                    : `${cacheProgress.done} / ${cacheProgress.total} fichiers enregistrés…`}
                </div>
              </div>
            )}
          </div>

          <div className="tr-card">
            <h2>Votre progression dans les secteurs à découvrir</h2>
            <p>
              Chaque carré représente 250 m × 250 m autour du village. Vos coches sont enregistrées uniquement sur votre appareil et colorent la carte en bleu pour vous repérer.
            </p>
            <div className="tr-progress-wrap" style={{ marginBottom: '14px' }}>
              <div className="tr-progress-bar">
                <div className="tr-progress-fill" style={{ width: `${pct}%` }} />
              </div>
              <div className="tr-progress-txt">
                {exploredWhiteCount} / {whiteCells.length} secteurs encore vierges explorés ({pct}%)
              </div>
            </div>
            <div className="tr-actions">
              <button type="button" className="tr-btn" onClick={handleFindNearestCell}>
                📍 Quel secteur est à côté de moi ?
              </button>
              <button type="button" className="tr-btn-sec" onClick={handleExportNotes}>
                💾 Sauvegarder mes notes
              </button>
              {exploredWhiteCount > 0 && (
                <button
                  type="button"
                  className="tr-btn-sec"
                  onClick={() => {
                    if (window.confirm('Effacer toutes vos coches et notes enregistrées sur cet appareil ?')) {
                      clearTerrainState();
                    }
                  }}
                >
                  Tout effacer
                </button>
              )}
            </div>
            {nearestInfo && (
              <p style={{ marginTop: '10px', marginBottom: 0, color: '#14532d', fontWeight: 700 }}>
                {nearestInfo}
              </p>
            )}
          </div>
        </div>

        <section className="tr-card">
          <div className="tr-tools">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Chercher un secteur (ex : SFL-R04C05) ou un mot de vos notes…"
              aria-label="Filtrer les secteurs"
            />
            <select
              value={scope}
              onChange={(e) => setScope(e.target.value)}
              aria-label="Secteurs à afficher"
            >
              <option value="zone_blanche">
                Secteurs encore vierges uniquement ({whiteCells.length})
              </option>
              <option value="all_unexplored">
                Secteurs vierges + peu explorés
              </option>
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Votre avancement"
            >
              <option value="ALL">Tous ({visibleCells.length})</option>
              <option value="TODO">Pas encore visités</option>
              <option value="DONE">Déjà visités</option>
            </select>
          </div>

          <div className="tr-grid">
            {visibleCells.map((c) => {
              const entry = terrainState.explored?.[c.cell_id] || {};
              const isDone = Boolean(entry.done);
              const isLow = c.zone_status === 'sous_prospectee';

              return (
                <article
                  key={c.cell_id}
                  className={`tr-cell-card${isLow ? ' is-low' : ''}${isDone ? ' is-done' : ''}`}
                >
                  <div className="tr-cell-top">
                    <span className="tr-cell-id">{c.cell_id}</span>
                    <span className="tr-cell-tag">
                      {isDone
                        ? `Visité${entry.date ? ` (${entry.date})` : ''}`
                        : isLow
                        ? `${c.obs_count} obs. connues`
                        : '0 obs. (à découvrir)'}
                    </span>
                  </div>

                  <div className="tr-cell-meta">
                    Secteur 250 m • {isLow ? 'Peu exploré' : 'Aucune donnée sur iNaturalist'}
                  </div>

                  <textarea
                    className="tr-cell-note"
                    value={entry.note || ''}
                    onChange={(e) => updateCellNote(c.cell_id, e.target.value)}
                    placeholder="Vos notes de balade (haie, mare, fleurs ou animaux vus…)"
                    aria-label={`Notes pour ${c.cell_id}`}
                  />

                  <div className="tr-cell-btns">
                    <button
                      type="button"
                      className="tr-cell-toggle"
                      onClick={() => toggleCellExplored(c.cell_id)}
                    >
                      {isDone ? '✓ Visité' : '☐ J’y suis passé'}
                    </button>
                    <Link to={`/carte?cell=${encodeURIComponent(c.cell_id)}`} className="tr-cell-link">
                      Voir sur la Carte
                    </Link>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${c.centroid_lat},${c.centroid_lon}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tr-cell-link"
                    >
                      Y aller (GPS)
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
