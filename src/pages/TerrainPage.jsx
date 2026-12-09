import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import fichesData from '../data/fiches.json';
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
  const [cacheProgress, setCacheProgress] = useState(null); // { done, total, finished }

  const [cells, setCells] = useState([]);
  const [terrainState, setTerrainState] = useState(() => loadTerrainState());

  const [scope, setScope] = useState('zone_blanche'); // 'zone_blanche' | 'all_unexplored'
  const [statusFilter, setStatusFilter] = useState('ALL'); // 'ALL' | 'TODO' | 'DONE'
  const [query, setQuery] = useState('');
  const [nearestInfo, setNearestInfo] = useState('');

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
      alert("Ce navigateur ne supporte pas le mode hors-ligne (Service Worker).");
      return;
    }
    const reg = await navigator.serviceWorker.ready;
    const worker = reg.active || navigator.serviceWorker.controller;
    if (!worker) {
      alert('Service Worker en cours d’activation, rechargez la page et réessayez.');
      return;
    }

    const urls = [
      './02_Commune_et_Grille_ZonesBlanches_250m.geojson',
      './02_Observations_Saint_Francois_Lacroix.geojson',
      './data/inaturalist_live.json',
      ...fichesData.map((f) => `./fiches/${f.slug}.html`),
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
      setNearestInfo('Géolocalisation indisponible.');
      return;
    }
    setNearestInfo('Localisation en cours…');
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
            `Maille la plus proche : ${best.cell_id} (à ~${Math.round(bestDist)} m du centre).`
          );
        }
      },
      () => setNearestInfo('Autorisation GPS refusée ou signal indisponible.'),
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
    a.download = `prospection_sfl_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const pct = whiteCells.length > 0 ? Math.round((exploredWhiteCount / whiteCells.length) * 100) : 0;

  return (
    <div>
      <section className="tr-hero">
        <div className="tr-hero-in">
          <span className="tr-pill">Mode Terrain &amp; PWA Hors-Ligne • Saint-François-Lacroix</span>
          <h1>Carnet de prospection des 80 mailles blanches</h1>
          <p>
            Préparez vos balades naturalistes : téléchargez les 100 fiches espèces et la carte pour
            consulter l&apos;observatoire sans réseau 4G, puis cochez les carrés de 250 m explorés.
          </p>
        </div>
      </section>

      <main className="tr-wrap">
        <div className="tr-top-grid">
          <div className="tr-card">
            <span className={`tr-status-badge ${online ? 'is-online' : 'is-offline'}`}>
              {online ? '🟢 Connexion active' : '🟠 Mode hors-ligne actif'}
            </span>
            <h2>Pack Hors-Ligne (Fiches + Données Carte)</h2>
            <p>
              Met en cache local les données GeoJSON (1 789 observations + grille 250 m) et les 100
              fiches espèces pour les ouvrir en forêt même sans couverture mobile.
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
                  : '📥 Télécharger pour usage hors-ligne'}
              </button>
              {installPrompt && (
                <button type="button" className="tr-btn-sec" onClick={handleInstallApp}>
                  📲 Installer l&apos;application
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
                    ? `✓ Pack hors-ligne prêt (${cacheProgress.done} fichiers en cache)`
                    : `${cacheProgress.done} / ${cacheProgress.total} fichiers mis en cache…`}
                </div>
              </div>
            )}
          </div>

          <div className="tr-card">
            <h2>Avancement sur les 80 zones blanches</h2>
            <p>
              Chaque carré mesure 250 m × 250 m. Vos coches et notes sont sauvegardées
              automatiquement sur cet appareil et s&apos;affichent en bleu sur la Carte Interactive.
            </p>
            <div className="tr-progress-wrap" style={{ marginBottom: '14px' }}>
              <div className="tr-progress-bar">
                <div className="tr-progress-fill" style={{ width: `${pct}%` }} />
              </div>
              <div className="tr-progress-txt">
                {exploredWhiteCount} / {whiteCells.length} mailles blanches explorées ({pct}%)
              </div>
            </div>
            <div className="tr-actions">
              <button type="button" className="tr-btn" onClick={handleFindNearestCell}>
                📍 Trouver ma maille (GPS)
              </button>
              <button type="button" className="tr-btn-sec" onClick={handleExportNotes}>
                💾 Exporter carnet
              </button>
              {exploredWhiteCount > 0 && (
                <button
                  type="button"
                  className="tr-btn-sec"
                  onClick={() => {
                    if (window.confirm('Réinitialiser toute votre progression terrain locale ?')) {
                      clearTerrainState();
                    }
                  }}
                >
                  Réinitialiser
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
              placeholder="Chercher une maille (ex : SFL-R04C05) ou un mot de vos notes…"
              aria-label="Filtrer les mailles"
            />
            <select
              value={scope}
              onChange={(e) => setScope(e.target.value)}
              aria-label="Secteurs à afficher"
            >
              <option value="zone_blanche">
                Zones blanches uniquement ({whiteCells.length})
              </option>
              <option value="all_unexplored">
                Zones blanches + sous-prospectées
              </option>
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Statut de prospection"
            >
              <option value="ALL">Tous les statuts ({visibleCells.length})</option>
              <option value="TODO">À explorer</option>
              <option value="DONE">Déjà explorées</option>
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
                        ? `Explorée${entry.date ? ` (${entry.date})` : ''}`
                        : isLow
                        ? `${c.obs_count} obs.`
                        : '0 obs. (vierge)'}
                    </span>
                  </div>

                  <div className="tr-cell-meta">
                    Centroïde : {c.centroid_lat.toFixed(5)}, {c.centroid_lon.toFixed(5)}
                  </div>

                  <textarea
                    className="tr-cell-note"
                    value={entry.note || ''}
                    onChange={(e) => updateCellNote(c.cell_id, e.target.value)}
                    placeholder="Notes terrain (milieu, mare, espèces vues…)"
                    aria-label={`Notes pour ${c.cell_id}`}
                  />

                  <div className="tr-cell-btns">
                    <button
                      type="button"
                      className="tr-cell-toggle"
                      onClick={() => toggleCellExplored(c.cell_id)}
                    >
                      {isDone ? '✓ Explorée' : '☐ Cocher explorée'}
                    </button>
                    <Link to={`/carte?cell=${encodeURIComponent(c.cell_id)}`} className="tr-cell-link">
                      Carte
                    </Link>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${c.centroid_lat},${c.centroid_lon}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tr-cell-link"
                    >
                      GPS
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
