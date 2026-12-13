/**
 * Synchronisation automatique iNaturalist — Saint-François-Lacroix (57320)
 * Usage : node scripts/sync_inaturalist.mjs
 * Zero dépendance externe (Node >= 18).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const FICHES_PATH = path.join(ROOT, 'src', 'data', 'fiches.json');
const OUT_DIR = path.join(ROOT, 'public', 'data');
const OUT_PATH = path.join(OUT_DIR, 'inaturalist_live.json');

// Emprise exacte du territoire communal de Saint-François-Lacroix (57320)
const BBOX = {
  swlat: 49.331,
  swlng: 6.421,
  nelat: 49.359,
  nelng: 6.473,
};

function loadProtectedSciSet() {
  try {
    const raw = JSON.parse(fs.readFileSync(FICHES_PATH, 'utf8'));
    return new Set(
      raw
        .filter((f) => f.prot && f.sci)
        .map((f) => String(f.sci).trim().toLowerCase())
    );
  } catch {
    return new Set();
  }
}

async function fetchJson(url) {
  const res = await fetch(url, {
    headers: {
      'User-Agent': 'BiodivSFL-AutoSync/1.0 (https://github.com/noahlebrasko/biodiv-sfl)',
      Accept: 'application/json',
    },
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} on ${url}`);
  }
  return res.json();
}

// Espèces dites « nuisibles » (ESOD) et chassables en France :
// coordonnées GPS masquées sur le site pour éviter tout ciblage.
const SENSITIVE_HUNTED_OR_ESOD = new Set([
  'meles meles',
  'vulpes vulpes',
  'martes',
  'martes foina',
  'martes martes',
  'mustela nivalis',
  'mustela putorius',
  'capreolus capreolus',
  'lepus europaeus',
  'sus scrofa',
  'pica pica',
  'corvus corone',
  'corvus frugilegus',
  'garrulus glandarius',
  'sturnus vulgaris',
  'phasianus colchicus',
  'columba palumbus',
  'anas platyrhynchos',
]);

function isSensitiveObservation(obs, protectedSet) {
  if (obs.obscured === true) return true;
  if (obs.geoprivacy === 'obscured' || obs.geoprivacy === 'private') return true;
  if (obs.taxon_geoprivacy === 'obscured' || obs.taxon_geoprivacy === 'private') return true;
  if (obs.taxon?.threatened === true) return true;
  const sci = String(obs.taxon?.name || '').trim().toLowerCase();
  if (sci && (protectedSet.has(sci) || SENSITIVE_HUNTED_OR_ESOD.has(sci))) return true;
  return false;
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const protectedSet = loadProtectedSciSet();

  const baseParams = new URLSearchParams({
    swlat: String(BBOX.swlat),
    swlng: String(BBOX.swlng),
    nelat: String(BBOX.nelat),
    nelng: String(BBOX.nelng),
    locale: 'fr',
    preferred_place_id: '6753', // France
  });

  const [allObs, rgObs, speciesCounts] = await Promise.all([
    fetchJson(`https://api.inaturalist.org/v1/observations?${baseParams}&per_page=20&order=desc&order_by=observed_on`),
    fetchJson(`https://api.inaturalist.org/v1/observations?${baseParams}&quality_grade=research&per_page=1`),
    fetchJson(`https://api.inaturalist.org/v1/observations/species_counts?${baseParams}&per_page=1`),
  ]);

  const recent = (allObs.results || []).map((obs) => {
    const masked = isSensitiveObservation(obs, protectedSet);
    const coords = obs.geojson?.coordinates;
    const photo = obs.photos?.[0]?.url
      ? obs.photos[0].url.replace('square.', 'medium.')
      : null;

    return {
      id: obs.id,
      observed_on: obs.observed_on || null,
      quality_grade: obs.quality_grade || 'casual',
      taxon_id: obs.taxon?.id || null,
      sci: obs.taxon?.name || 'Taxon non déterminé',
      fr: obs.taxon?.preferred_common_name || obs.species_guess || obs.taxon?.name || 'Observation',
      iconic_taxon: obs.taxon?.iconic_taxon_name || 'Unknown',
      user_login: obs.user?.login || null,
      url: `https://www.inaturalist.org/observations/${obs.id}`,
      photo,
      coordinates_masked: masked,
      lat: !masked && Array.isArray(coords) ? Number(coords[1].toFixed(5)) : null,
      lng: !masked && Array.isArray(coords) ? Number(coords[0].toFixed(5)) : null,
    };
  });

  const payload = {
    updated_at: new Date().toISOString(),
    source: 'iNaturalist API v1 — Emprise communale Saint-François-Lacroix (57320)',
    bbox: BBOX,
    total_observations: allObs.total_results ?? 0,
    research_grade_observations: rgObs.total_results ?? 0,
    total_species: speciesCounts.total_results ?? 0,
    recent_observations: recent,
  };

  fs.writeFileSync(OUT_PATH, JSON.stringify(payload, null, 2) + '\n', 'utf8');
  console.log(
    `[sync_inaturalist] OK: ${payload.total_observations} obs., ${payload.total_species} espèces, ${recent.length} récentes -> public/data/inaturalist_live.json`
  );
}

main().catch((err) => {
  console.error('[sync_inaturalist] Erreur:', err.message);
  process.exitCode = 1;
});
