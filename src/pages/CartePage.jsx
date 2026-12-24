import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import fichesData from '../data/fiches.json';
import siteStats from '../data/site_stats.json';
import './CartePage.css';

const PALETTE = {
  'Insectes — Lépidoptères (Papillons)': '#d97706',
  'Insectes — Coléoptères (Coleoptera)': '#dc2626',
  'Plantes vasculaires & Bryophytes (Plantae)': '#15803d',
  'Arachnides (Arachnida)': '#7e22ce',
  'Champignons & Lichens (Fungi)': '#92400e',
  'Insectes — Diptères (Diptera)': '#0891b2',
  'Oiseaux (Aves)': '#2563eb',
  'Insectes — Hyménoptères (Hymenoptera)': '#eab308',
  'Insectes — Hémiptères (Hemiptera)': '#65a30d',
  'Insectes — Orthoptères (Orthoptera)': '#16a34a',
  'Insectes — Odonates (Odonata)': '#0284c7',
  'Insectes — Trichoptères & Autres Ordres': '#6366f1',
  'Mammifères (Mammalia)': '#475569',
  'Mollusques (Mollusca)': '#be185d',
  'Amphibiens (Amphibia)': '#0d9488',
  'Reptiles (Reptilia)': '#059669',
  'Poissons (Actinopterygii)': '#1d4ed8',
  'Crustacés, Myriapodes & Autres Invertébrés': '#b45309',
  'Bactéries, Virus & Indéterminés': '#6b7280',
};

const MONTH_NAMES = [
  'Janvier',
  'Février',
  'Mars',
  'Avril',
  'Mai',
  'Juin',
  'Juillet',
  'Août',
  'Septembre',
  'Octobre',
  'Novembre',
  'Décembre',
];

function esc(s) {
  return String(s || '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[c]));
}

function norm(s) {
  return String(s || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

/**
 * Lightweight zero-dependency Canvas Heatmap layer for Leaflet.
 */
function createHeatCanvasLayer(points) {
  const HeatLayer = L.Layer.extend({
    onAdd(map) {
      this._map = map;
      this._canvas = L.DomUtil.create('canvas', 'leaflet-zoom-animated');
      this._canvas.style.pointerEvents = 'none';
      this._canvas.style.position = 'absolute';
      this._canvas.style.top = '0';
      this._canvas.style.left = '0';
      map.getPanes().overlayPane.appendChild(this._canvas);
      map.on('moveend zoomend resize', this._redraw, this);
      this._redraw();
    },
    onRemove(map) {
      map.off('moveend zoomend resize', this._redraw, this);
      if (this._canvas && this._canvas.parentNode) {
        this._canvas.parentNode.removeChild(this._canvas);
      }
      this._map = null;
    },
    setPoints(nextPoints) {
      this._points = nextPoints;
      if (this._map) this._redraw();
    },
    _redraw() {
      const map = this._map;
      if (!map || !this._canvas) return;
      const size = map.getSize();
      this._canvas.width = size.x;
      this._canvas.height = size.y;
      const topLeft = map.containerPointToLayerPoint([0, 0]);
      L.DomUtil.setPosition(this._canvas, topLeft);

      const ctx = this._canvas.getContext('2d');
      ctx.clearRect(0, 0, size.x, size.y);

      const radius = 22;
      for (const pt of this._points || []) {
        const p = map.latLngToContainerPoint([pt[0], pt[1]]);
        if (p.x < -radius || p.y < -radius || p.x > size.x + radius || p.y > size.y + radius) {
          continue;
        }
        const grad = ctx.createRadialGradient(p.x, p.y, 1, p.x, p.y, radius);
        grad.addColorStop(0, 'rgba(220, 38, 38, 0.36)');
        grad.addColorStop(0.45, 'rgba(234, 179, 8, 0.22)');
        grad.addColorStop(1, 'rgba(34, 197, 94, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    },
  });

  const layer = new HeatLayer();
  layer._points = points;
  return layer;
}

export default function CartePage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialQ = searchParams.get('q') || '';
  const targetCell = searchParams.get('cell') || '';

  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const layersRef = useRef({
    commune: null,
    grid: null,
    points: null,
    live: null,
    heat: null,
    gps: null,
  });
  const gridLayerByIdRef = useRef(new Map());

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [communeGeo, setCommuneGeo] = useState(null);
  const [obsList, setObsList] = useState([]);
  const [liveObs, setLiveObs] = useState([]);

  const [searchQuery, setSearchQuery] = useState(initialQ);
  const [groupFilter, setGroupFilter] = useState('ALL');
  const [yearFilter, setYearFilter] = useState('ALL');
  const [monthFilter, setMonthFilter] = useState('ALL');
  const [qualFilter, setQualFilter] = useState('ALL');
  const [statFilter, setStatFilter] = useState('ALL');

  const [showCommune, setShowCommune] = useState(true);
  const [showPoints, setShowPoints] = useState(true);
  const [showGrid, setShowGrid] = useState(true);
  const [showHeat, setShowHeat] = useState(false);
  const [showLive, setShowLive] = useState(true);

  const [mobileOpen, setMobileOpen] = useState(false);
  const [gpsStatus, setGpsStatus] = useState({ msg: '', err: false });

  const ficheSlugBySci = useMemo(() => {
    const m = new Map();
    for (const f of fichesData) {
      m.set(norm(f.sci), f.slug);
    }
    return m;
  }, []);

  // Load GeoJSON + live iNaturalist data once
  useEffect(() => {
    let active = true;
    Promise.all([
      fetch('02_Commune_et_Grille_ZonesBlanches_250m.geojson').then((r) => {
        if (!r.ok) throw new Error(`Erreur GeoJSON grille (${r.status})`);
        return r.json();
      }),
      fetch('02_Observations_Saint_Francois_Lacroix.geojson').then((r) => {
        if (!r.ok) throw new Error(`Erreur GeoJSON observations (${r.status})`);
        return r.json();
      }),
      fetch('data/inaturalist_live.json')
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null),
    ])
      .then(([gridData, obsData, liveData]) => {
        if (!active) return;
        setCommuneGeo(gridData);
        const pts = (obsData.features || [])
          .filter((f) => f.geometry && Array.isArray(f.geometry.coordinates))
          .map((f) => ({
            ...f.properties,
            lat: f.geometry.coordinates[1],
            lng: f.geometry.coordinates[0],
          }));
        setObsList(pts);
        const existingIds = new Set(pts.map((p) => p.id));
        if (liveData && Array.isArray(liveData.recent_observations)) {
          setLiveObs(
            liveData.recent_observations.filter(
              (o) =>
                !existingIds.has(o.id) &&
                !o.coordinates_masked &&
                typeof o.lat === 'number' &&
                typeof o.lng === 'number'
            )
          );
        }
        setLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        setLoadError(err.message || 'Impossible de charger les données cartographiques.');
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  // Initialize Leaflet map once
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current, { preferCanvas: true }).setView([49.344, 6.446], 14);
    mapRef.current = map;

    const ignPlan = L.tileLayer(
      'https://data.geopf.fr/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=GEOGRAPHICALGRIDSYSTEMS.PLANIGNV2&STYLE=normal&FORMAT=image/png&TILEMATRIXSET=PM&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}',
      { maxZoom: 18, attribution: '&copy; IGN France (Géoplateforme)' }
    );
    const ignOrtho = L.tileLayer(
      'https://data.geopf.fr/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=ORTHOIMAGERY.ORTHOPHOTOS&STYLE=normal&FORMAT=image/jpeg&TILEMATRIXSET=PM&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}',
      { maxZoom: 19, attribution: '&copy; IGN France (BD Ortho)' }
    );
    const sat = L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      { maxZoom: 19, attribution: 'Tiles &copy; Esri' }
    );
    const esriTopo = L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',
      { maxZoom: 19, attribution: 'Tiles &copy; Esri' }
    );
    const positron = L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      maxZoom: 19,
      attribution: '&copy; CARTO',
    });
    const offlineBlank = L.layerGroup();

    ignOrtho.addTo(map);
    L.control
      .layers(
        {
          'Photo aérienne IGN (défaut)': ignOrtho,
          'Plan IGN France': ignPlan,
          'Satellite (Esri)': sat,
          'Topo (Esri)': esriTopo,
          'Fond clair (Carto)': positron,
          'Mode hors-ligne (sans tuiles)': offlineBlank,
        },
        null,
        { position: 'topright', collapsed: true }
      )
      .addTo(map);

    layersRef.current.points = L.layerGroup().addTo(map);
    layersRef.current.live = L.layerGroup().addTo(map);
    layersRef.current.gps = L.layerGroup().addTo(map);

    const t1 = window.setTimeout(() => map.invalidateSize(), 150);
    const t2 = window.setTimeout(() => map.invalidateSize(), 600);
    let ro = null;
    if (typeof ResizeObserver !== 'undefined' && mapContainerRef.current) {
      ro = new ResizeObserver(() => map.invalidateSize());
      ro.observe(mapContainerRef.current);
    }

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      if (ro) ro.disconnect();
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Build commune boundary + 250m grid layers
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !communeGeo) return;

    if (layersRef.current.commune) {
      map.removeLayer(layersRef.current.commune);
      layersRef.current.commune = null;
    }
    if (layersRef.current.grid) {
      map.removeLayer(layersRef.current.grid);
      layersRef.current.grid = null;
    }
    gridLayerByIdRef.current.clear();

    const boundaryFeatures = communeGeo.features.filter(
      (f) => f.properties?.feature_type === 'commune_boundary'
    );
    const gridFeatures = communeGeo.features.filter(
      (f) => f.properties?.feature_type === 'grid_250m'
    );

    const communeLayer = L.geoJSON(
      { type: 'FeatureCollection', features: boundaryFeatures },
      {
        style: {
          color: '#14532d',
          weight: 3,
          fillColor: '#dcfce7',
          fillOpacity: 0.08,
          dashArray: '6,4',
        },
      }
    );

    const gridLayer = L.geoJSON(
      { type: 'FeatureCollection', features: gridFeatures },
      {
        style: (feat) => {
          const p = feat.properties || {};
          if (p.zone_status === 'zone_blanche') {
            return { color: '#dc2626', weight: 0.9, fillColor: '#ef4444', fillOpacity: 0.16 };
          }
          if (p.zone_status === 'sous_prospectee') {
            return { color: '#ca8a04', weight: 1, fillColor: '#facc15', fillOpacity: 0.24 };
          }
          if (p.zone_status === 'prospectee') {
            return { color: '#16a34a', weight: 1.2, fillColor: '#4ade80', fillOpacity: 0.28 };
          }
          return { color: '#14532d', weight: 1.5, fillColor: '#15803d', fillOpacity: 0.42 };
        },
        onEachFeature: (feat, layer) => {
          const p = feat.properties || {};
          gridLayerByIdRef.current.set(p.cell_id, layer);
          const labels = {
            zone_blanche: 'Zone blanche (0 obs.)',
            sous_prospectee: 'Sous-prospectée (1–5 obs.)',
            prospectee: 'Prospectée (6–25 obs.)',
            hotspot: 'Point chaud (>25 obs.)',
          };
          layer.bindPopup(() => {
            const wrap = document.createElement('div');
            wrap.className = 'carte-popup-card';
            wrap.innerHTML = `
              <div class="carte-popup-title">Maille 250 m : ${esc(p.cell_id)}</div>
              <div class="carte-popup-sci">${esc(labels[p.zone_status] || p.zone_status)}</div>
              <div class="carte-popup-meta">
                <b>Observations :</b> ${p.obs_count}<br/>
                <b>Espèces / groupes :</b> ${p.taxa_count}<br/>
                <b>Confirmées :</b> ${p.rg_count}
              </div>
              <div class="carte-popup-actions">
                <a class="carte-popup-link" target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/search/?api=1&query=${p.centroid_lat},${p.centroid_lon}">Ouvrir dans Google Maps &rarr;</a>
              </div>
            `;
            return wrap;
          });
        },
      }
    );

    layersRef.current.commune = communeLayer;
    layersRef.current.grid = gridLayer;

    if (targetCell && gridLayerByIdRef.current.has(targetCell)) {
      const targetLayer = gridLayerByIdRef.current.get(targetCell);
      map.fitBounds(targetLayer.getBounds(), { maxZoom: 16, padding: [40, 40] });
      targetLayer.openPopup();
    } else if (!initialQ) {
      map.fitBounds(communeLayer.getBounds(), { padding: [20, 20] });
    }
  }, [communeGeo, targetCell, initialQ]);

  // Toggle commune boundary and 250m grid visibility without resetting zoom
  useEffect(() => {
    const map = mapRef.current;
    const communeLayer = layersRef.current.commune;
    const gridLayer = layersRef.current.grid;
    if (!map) return;

    if (communeLayer) {
      if (showCommune && !map.hasLayer(communeLayer)) communeLayer.addTo(map);
      else if (!showCommune && map.hasLayer(communeLayer)) map.removeLayer(communeLayer);
    }
    if (gridLayer) {
      if (showGrid && !map.hasLayer(gridLayer)) gridLayer.addTo(map);
      else if (!showGrid && map.hasLayer(gridLayer)) map.removeLayer(gridLayer);
    }
  }, [communeGeo, showCommune, showGrid]);

  // Dropdown options computed from observations
  const groupCounts = useMemo(() => {
    const counts = {};
    for (const o of obsList) {
      const g = o.group_label || 'Autres';
      counts[g] = (counts[g] || 0) + 1;
    }
    return Object.entries(counts).sort((a, b) => a[0].localeCompare(b[0], 'fr'));
  }, [obsList]);

  const years = useMemo(() => {
    return [...new Set(obsList.map((o) => o.year).filter(Boolean))].sort((a, b) => a - b);
  }, [obsList]);

  const gridCounts = useMemo(() => {
    if (!communeGeo) return { blanche: 80, sous: 18, prosp: 9, hot: 4 };
    const cells = communeGeo.features.filter((f) => f.properties?.feature_type === 'grid_250m');
    return {
      blanche: cells.filter((c) => c.properties.zone_status === 'zone_blanche').length,
      sous: cells.filter((c) => c.properties.zone_status === 'sous_prospectee').length,
      prosp: cells.filter((c) => c.properties.zone_status === 'prospectee').length,
      hot: cells.filter((c) => c.properties.zone_status === 'hotspot').length,
    };
  }, [communeGeo]);

  // Filtered observations
  const filteredObs = useMemo(() => {
    const q = norm(searchQuery.trim());
    return obsList.filter((o) => {
      if (groupFilter !== 'ALL' && o.group_label !== groupFilter) return false;
      if (yearFilter !== 'ALL' && String(o.year) !== yearFilter) return false;
      if (monthFilter !== 'ALL' && String(o.month) !== monthFilter) return false;
      if (qualFilter !== 'ALL' && o.quality_grade !== qualFilter) return false;
      if (statFilter === 'EEE' && !o.eee_fr) return false;
      if (q) {
        const hay = norm(`${o.vernacular_fr || ''} ${o.scientific_name || ''} ${o.group_label || ''}`);
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [obsList, searchQuery, groupFilter, yearFilter, monthFilter, qualFilter, statFilter]);

  const visibleTaxaCount = useMemo(() => {
    return new Set(filteredObs.map((o) => o.taxon_id || o.scientific_name)).size;
  }, [filteredObs]);

  // Render filtered observation markers + heatmap
  useEffect(() => {
    const map = mapRef.current;
    const pointsGroup = layersRef.current.points;
    if (!map || !pointsGroup) return;

    pointsGroup.clearLayers();
    if (showPoints) {
      if (!map.hasLayer(pointsGroup)) pointsGroup.addTo(map);
    } else if (map.hasLayer(pointsGroup)) {
      map.removeLayer(pointsGroup);
    }

    const heatPts = [];
    const bySpot = new Map();
    for (const o of filteredObs) {
      heatPts.push([o.lat, o.lng]);
      if (showPoints) {
        const key = `${o.lat.toFixed(5)},${o.lng.toFixed(5)}`;
        if (!bySpot.has(key)) bySpot.set(key, []);
        bySpot.get(key).push(o);
      }
    }

    const buildObsHtml = (o) => {
      const qBadge =
        o.quality_grade === 'research'
          ? '<span class="carte-popup-badge b-rg">Espèce confirmée</span>'
          : o.quality_grade === 'needs_id'
          ? '<span class="carte-popup-badge b-nid">En attente d\'ID</span>'
          : '<span class="carte-popup-badge b-cas">Occasionnelle</span>';
      const thumb = o.taxon_id
        ? `<img src="assets/thumbs/${o.taxon_id}.jpg" alt="${esc(o.vernacular_fr || o.scientific_name)}" onerror="this.style.display='none'"/>`
        : '';
      const hasFr =
        o.vernacular_fr &&
        o.vernacular_fr.trim().toLowerCase() !== String(o.scientific_name || '').trim().toLowerCase();
      const titleHtml = hasFr
        ? `<div class="carte-popup-title">${esc(o.vernacular_fr)}</div><div class="carte-popup-sci"><i>${esc(o.scientific_name)}</i></div>`
        : `<div class="carte-popup-title"><i>${esc(o.scientific_name)}</i></div>`;
      return `
        ${thumb}
        ${titleHtml}
        <div>${qBadge}</div>
        <div class="carte-popup-meta">
          <b>Groupe :</b> ${esc(o.group_label)}<br/>
          <b>Date :</b> ${esc(o.observed_on)} ${esc(o.time_local || '')}<br/>
          <b>Secteur :</b> ${esc(o.place_guess)}<br/>
          ${o.eee_fr ? '<b>Alerte :</b> Espèce envahissante à surveiller<br/>' : ''}
        </div>
        <div class="carte-popup-actions">
          <a class="carte-popup-link" target="_blank" rel="noopener noreferrer" href="${esc(o.url)}">Voir sur iNaturalist &rarr;</a>
        </div>
      `;
    };

    if (showPoints) {
      for (const items of bySpot.values()) {
        const first = items[0];
        const col = PALETTE[first.group_label] || '#475569';
        const isMulti = items.length > 1;
        const marker = L.circleMarker([first.lat, first.lng], {
          radius: isMulti ? 7 : 5,
          color: isMulti ? '#0f172a' : '#ffffff',
          weight: isMulti ? 2 : 1,
          fillColor: col,
          fillOpacity: 0.9,
        });
        if (isMulti) {
          marker.bindTooltip(`${items.length} observations à ce point`, { direction: 'top', offset: [0, -6] });
        }

        marker.bindPopup(() => {
          const wrap = document.createElement('div');
          wrap.className = 'carte-popup-card';

          const renderItem = (idx) => {
            const o = items[idx];
            wrap.innerHTML = '';
            if (isMulti) {
              const nav = document.createElement('div');
              nav.className = 'carte-stack-nav';
              const prevBtn = document.createElement('button');
              prevBtn.type = 'button';
              prevBtn.textContent = '←';
              prevBtn.title = 'Observation précédente';
              prevBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                renderItem((idx - 1 + items.length) % items.length);
              });
              const lbl = document.createElement('span');
              lbl.textContent = `Observation ${idx + 1} / ${items.length} ici`;
              const nextBtn = document.createElement('button');
              nextBtn.type = 'button';
              nextBtn.textContent = '→';
              nextBtn.title = 'Observation suivante';
              nextBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                renderItem((idx + 1) % items.length);
              });
              nav.append(prevBtn, lbl, nextBtn);
              wrap.appendChild(nav);
            }

            const body = document.createElement('div');
            body.innerHTML = buildObsHtml(o);
            const slug = ficheSlugBySci.get(norm(o.scientific_name));
            if (slug) {
              const ficheBtn = document.createElement('button');
              ficheBtn.type = 'button';
              ficheBtn.className = 'carte-popup-btn';
              ficheBtn.textContent = 'Ouvrir la fiche espèce';
              ficheBtn.addEventListener('click', () => navigate(`/fiches/${slug}`));
              body.querySelector('.carte-popup-actions')?.prepend(ficheBtn);
            }
            wrap.appendChild(body);
          };

          renderItem(0);
          return wrap;
        });

        marker.addTo(pointsGroup);
      }
    }

    if (showHeat) {
      if (!layersRef.current.heat) {
        layersRef.current.heat = createHeatCanvasLayer(heatPts).addTo(map);
      } else {
        layersRef.current.heat.setPoints(heatPts);
        if (!map.hasLayer(layersRef.current.heat)) layersRef.current.heat.addTo(map);
      }
    } else if (layersRef.current.heat && map.hasLayer(layersRef.current.heat)) {
      map.removeLayer(layersRef.current.heat);
    }
  }, [filteredObs, showPoints, showHeat, ficheSlugBySci, navigate]);

  // Render live iNaturalist recent observations
  useEffect(() => {
    const map = mapRef.current;
    const liveGroup = layersRef.current.live;
    if (!map || !liveGroup) return;

    liveGroup.clearLayers();
    if (!showLive) {
      if (map.hasLayer(liveGroup)) map.removeLayer(liveGroup);
      return;
    }
    if (!map.hasLayer(liveGroup)) liveGroup.addTo(map);

    for (const o of liveObs) {
      const marker = L.circleMarker([o.lat, o.lng], {
        radius: 6,
        color: '#1d4ed8',
        weight: 2,
        fillColor: '#60a5fa',
        fillOpacity: 0.9,
      });
      marker.bindPopup(() => {
        const wrap = document.createElement('div');
        wrap.className = 'carte-popup-card';
        const img = o.photo ? `<img src="${esc(o.photo)}" alt="${esc(o.fr || o.sci)}" onerror="this.style.display='none'"/>` : '';
        const hasFr =
          o.fr &&
          o.fr.trim().toLowerCase() !== String(o.sci || '').trim().toLowerCase();
        wrap.innerHTML = `
          ${img}
          <div class="carte-popup-title">${esc(hasFr ? o.fr : o.sci)}</div>
          ${hasFr ? `<div class="carte-popup-sci"><i>${esc(o.sci)}</i></div>` : ''}
          <div><span class="carte-popup-badge b-live">Synchro iNaturalist Live</span></div>
          <div class="carte-popup-meta">
            <b>Date :</b> ${esc(o.observed_on)}<br/>
            <b>Statut :</b> ${o.quality_grade === 'research' ? 'Confirmée' : 'En attente d\'ID'}
          </div>
          <div class="carte-popup-actions">
            <a class="carte-popup-link" target="_blank" rel="noopener noreferrer" href="${esc(o.url)}">Voir sur iNaturalist &rarr;</a>
          </div>
        `;
        return wrap;
      });
      marker.addTo(liveGroup);
    }
  }, [liveObs, showLive]);

  // If ?q= was passed in URL, zoom to matching observations once loaded
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !initialQ || obsList.length === 0) return;
    if (filteredObs.length > 0 && filteredObs.length < obsList.length) {
      const bounds = L.latLngBounds(filteredObs.map((o) => [o.lat, o.lng]));
      if (bounds.isValid()) {
        map.fitBounds(bounds, { maxZoom: 16, padding: [50, 50] });
      }
    }
    // Only auto-zoom when initialQ loads
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialQ, obsList.length]);

  const handleLocateMe = () => {
    if (!navigator.geolocation) {
      setGpsStatus({ msg: 'Géolocalisation non supportée par ce navigateur.', err: true });
      return;
    }
    setGpsStatus({ msg: 'Recherche de votre position GPS…', err: false });
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude, accuracy } = pos.coords;
        const map = mapRef.current;
        const gpsGroup = layersRef.current.gps;
        if (map && gpsGroup) {
          gpsGroup.clearLayers();
          L.circle([latitude, longitude], {
            radius: Math.min(accuracy || 30, 120),
            color: '#2563eb',
            weight: 1,
            fillColor: '#60a5fa',
            fillOpacity: 0.18,
          }).addTo(gpsGroup);
          L.circleMarker([latitude, longitude], {
            radius: 7,
            color: '#fff',
            weight: 2.5,
            fillColor: '#2563eb',
            fillOpacity: 1,
          })
            .bindPopup('<b>Vous êtes ici</b><br/>Idéal pour vérifier votre maille 250 m !')
            .addTo(gpsGroup)
            .openPopup();
          map.setView([latitude, longitude], 16);
        }
        setGpsStatus({
          msg: `Position trouvée (±${Math.round(accuracy)} m).`,
          err: false,
        });
      },
      (err) => {
        setGpsStatus({
          msg:
            err.code === 1
              ? 'Autorisation GPS refusée.'
              : 'Impossible d’obtenir votre position.',
          err: true,
        });
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const handleReset = () => {
    setSearchQuery('');
    setGroupFilter('ALL');
    setYearFilter('ALL');
    setMonthFilter('ALL');
    setQualFilter('ALL');
    setStatFilter('ALL');
    if (mapRef.current && layersRef.current.commune) {
      mapRef.current.fitBounds(layersRef.current.commune.getBounds(), { padding: [20, 20] });
    }
  };

  return (
    <div className="carte-app">
      <aside className={`carte-sidebar${mobileOpen ? ' is-open' : ''}`}>
        <div className="carte-sb-head">
          <div>
            <h1>Carte des Observations Nature</h1>
            <p>733 ha autour de Saint-François-Lacroix • Atlas communal</p>
          </div>
          <button
            type="button"
            className="carte-mobile-toggle"
            aria-expanded={mobileOpen}
            onClick={() => {
              setMobileOpen((v) => !v);
              setTimeout(() => mapRef.current?.invalidateSize(), 80);
            }}
          >
            {mobileOpen ? 'Voir la carte ▴' : 'Filtres & légende ▾'}
          </button>
        </div>

        <div className="carte-sb-stats">
          <div className="carte-stat-box">
            <div className="carte-stat-val">{filteredObs.length}</div>
            <div className="carte-stat-lbl">Obs. visibles</div>
          </div>
          <div className="carte-stat-box">
            <div className="carte-stat-val">{visibleTaxaCount}</div>
            <div className="carte-stat-lbl">Taxons visibles</div>
          </div>
          <div className="carte-stat-box">
            <div className="carte-stat-val" style={{ color: '#92400e' }}>
              {siteStats.patrimonial ?? 51}
            </div>
            <div className="carte-stat-lbl">Protégées (masquées)</div>
          </div>
        </div>

        <div className="carte-sb-warn">
          <b>Protection de la faune &amp; des milieux sensibles :</b> la localisation GPS des{' '}
          {siteStats.patrimonial ?? 51} espèces protégées ou menacées ainsi que celle des
          mammifères et oiseaux chassables (blaireau, renard, chevreuil…) est volontairement masquée.
        </div>

        <div className="carte-sb-body">
          <div className="carte-ctrl-grp">
            <label htmlFor="carte-search">Rechercher une espèce (français ou latin)</label>
            <input
              id="carte-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Ex : Faucille, Épeire, Mésange, Ortie…"
            />
          </div>

          <div className="carte-ctrl-grp">
            <label htmlFor="carte-group">Groupe taxonomique</label>
            <select
              id="carte-group"
              value={groupFilter}
              onChange={(e) => setGroupFilter(e.target.value)}
            >
              <option value="ALL">Tous les groupes ({obsList.length})</option>
              {groupCounts.map(([grp, cnt]) => (
                <option key={grp} value={grp}>
                  {grp} ({cnt})
                </option>
              ))}
            </select>
          </div>

          <div className="carte-ctrl-row">
            <div className="carte-ctrl-grp">
              <label htmlFor="carte-year">Année</label>
              <select
                id="carte-year"
                value={yearFilter}
                onChange={(e) => setYearFilter(e.target.value)}
              >
                <option value="ALL">Toutes</option>
                {years.map((y) => (
                  <option key={y} value={String(y)}>
                    {y}
                  </option>
                ))}
              </select>
            </div>
            <div className="carte-ctrl-grp">
              <label htmlFor="carte-month">Mois</label>
              <select
                id="carte-month"
                value={monthFilter}
                onChange={(e) => setMonthFilter(e.target.value)}
              >
                <option value="ALL">Tous</option>
                {MONTH_NAMES.map((m, idx) => (
                  <option key={m} value={String(idx + 1)}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="carte-ctrl-row">
            <div className="carte-ctrl-grp">
              <label htmlFor="carte-qual">Fiabilité</label>
              <select
                id="carte-qual"
                value={qualFilter}
                onChange={(e) => setQualFilter(e.target.value)}
              >
                <option value="ALL">Toutes</option>
                <option value="research">Espèce confirmée</option>
                <option value="needs_id">En attente d&apos;ID</option>
                <option value="casual">Occasionnelle</option>
              </select>
            </div>
            <div className="carte-ctrl-grp">
              <label htmlFor="carte-stat">Particularité</label>
              <select
                id="carte-stat"
                value={statFilter}
                onChange={(e) => setStatFilter(e.target.value)}
              >
                <option value="ALL">Toutes les visibles</option>
                <option value="EEE">Espèces envahissantes</option>
              </select>
            </div>
          </div>

          <div className="carte-btn-row">
            <button type="button" className="carte-btn-reset" onClick={handleReset}>
              Tout réafficher
            </button>
            <button type="button" className="carte-btn-gps" onClick={handleLocateMe}>
              Ma position GPS
            </button>
          </div>

          {gpsStatus.msg && (
            <div className={`carte-gps-msg${gpsStatus.err ? ' is-err' : ''}`}>
              {gpsStatus.msg}
            </div>
          )}

          <div className="carte-layer-box">
            <h3>Afficher sur la carte</h3>
            <label className="carte-chk">
              <input
                type="checkbox"
                checked={showCommune}
                onChange={(e) => setShowCommune(e.target.checked)}
              />
              Limites de la commune
            </label>
            <label className="carte-chk">
              <input
                type="checkbox"
                checked={showPoints}
                onChange={(e) => setShowPoints(e.target.checked)}
              />
              Points d&apos;observation ({filteredObs.length})
            </label>
            <label className="carte-chk">
              <input
                type="checkbox"
                checked={showLive}
                onChange={(e) => setShowLive(e.target.checked)}
              />
              Synchro iNaturalist Live ({liveObs.length > 0 ? `${liveObs.length} nouvelle(s)` : 'à jour'})
            </label>
            <label className="carte-chk">
              <input
                type="checkbox"
                checked={showHeat}
                onChange={(e) => setShowHeat(e.target.checked)}
              />
              Carte de chaleur (zones denses)
            </label>
            <label className="carte-chk">
              <input
                type="checkbox"
                checked={showGrid}
                onChange={(e) => setShowGrid(e.target.checked)}
              />
              Carrés de balade 250 m (clic = détail)
            </label>
          </div>

          <div className="carte-legend">
            <h3>Secteurs explorés ou vierges</h3>
            <div className="carte-leg-item">
              <span
                className="carte-swatch"
                style={{ background: 'rgba(239,68,68,0.28)', borderColor: '#dc2626' }}
              />
              Zone blanche (0 obs.) : {gridCounts.blanche}
            </div>
            <div className="carte-leg-item">
              <span
                className="carte-swatch"
                style={{ background: 'rgba(250,204,21,0.34)', borderColor: '#ca8a04' }}
              />
              Peu exploré (1–5 obs.) : {gridCounts.sous}
            </div>
            <div className="carte-leg-item">
              <span
                className="carte-swatch"
                style={{ background: 'rgba(74,222,128,0.34)', borderColor: '#16a34a' }}
              />
              Bien exploré (6–25 obs.) : {gridCounts.prosp}
            </div>
            <div className="carte-leg-item">
              <span
                className="carte-swatch"
                style={{ background: 'rgba(21,128,61,0.50)', borderColor: '#14532d' }}
              />
              Secteur très riche (&gt;25 obs.) : {gridCounts.hot}
            </div>
          </div>

          <div className="carte-legend">
            <h3>Couleurs des groupes (clic = filtrer)</h3>
            <div className="carte-grp-legend">
              {groupCounts.map(([grp, cnt]) => {
                const active = groupFilter === grp;
                return (
                  <button
                    key={grp}
                    type="button"
                    className={`carte-grp-item${active ? ' is-active' : ''}`}
                    onClick={() => setGroupFilter((cur) => (cur === grp ? 'ALL' : grp))}
                  >
                    <span
                      className="carte-grp-dot"
                      style={{ background: PALETTE[grp] || '#475569' }}
                    />
                    <span className="carte-grp-name">{grp.split(' (')[0]}</span>
                    <span className="carte-grp-cnt">{cnt}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </aside>

      <div className="carte-map-wrap">
        <div ref={mapContainerRef} className="carte-map-el" />
        {!loading && !loadError && filteredObs.length === 0 && (
          <div className="carte-empty-ov">
            <div>
              <strong>Aucune observation publique visible pour cette sélection</strong>
              <p>
                {searchQuery
                  ? `« ${searchQuery} » correspond peut-être à une espèce protégée ou sensible dont les coordonnées GPS sont masquées sur la carte publique.`
                  : 'Aucune observation ne correspond aux filtres sélectionnés.'}
              </p>
              <button type="button" className="carte-btn-gps" onClick={handleReset}>
                Réafficher toutes les observations
              </button>
            </div>
          </div>
        )}
        {(loading || loadError) && (
          <div className="carte-loading">
            {loadError ? (
              <span style={{ color: '#b91c1c' }}>{loadError}</span>
            ) : (
              'Chargement des observations et de la grille communale…'
            )}
          </div>
        )}
      </div>
    </div>
  );
}
