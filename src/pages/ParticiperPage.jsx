import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import dashData from '../data/dashboard_data.json';
import './InnerPages.css';

export default function ParticiperPage() {
  const m = dashData.metrics || {};
  const totalObs = Number(m.total_obs || 2000).toLocaleString('fr-FR');
  const totalTaxa = Number(m.total_taxa || 1084).toLocaleString('fr-FR');
  const [liveData, setLiveData] = useState(null);

  useEffect(() => {
    fetch('data/inaturalist_live.json')
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (json && Array.isArray(json.recent_observations)) {
          setLiveData(json);
        }
      })
      .catch(() => {});
  }, []);

  const updatedLabel = liveData?.updated_at
    ? new Date(liveData.updated_at).toLocaleDateString('fr-FR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : null;
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-in">
          <span className="hero-pill">Sciences participatives • Application mondiale utilisée localement</span>
          <h1>Observer et partager la nature avec iNaturalist</h1>
          <p className="lead">
            Pas besoin d&apos;être biologiste pour contribuer ! <b>iNaturalist</b> est une application gratuite utilisée partout dans le monde pour identifier et recenser le vivant. Lors de vos balades sur le territoire de Saint-François-Lacroix comme ailleurs, chaque photo prise dans un jardin ou sur un chemin enrichit la connaissance naturaliste.
          </p>
        </div>
      </section>

      <main className="wrap">
        <div className="alert-ok">
          <b>Comment vos sorties nourrissent aussi l&apos;inventaire local :</b> si <b>{totalObs} observations et {totalTaxa} espèces</b> ont déjà été relevées sur Saint-François-Lacroix via iNaturalist, certains secteurs comme le côté de <b>Lacroix</b> manquent encore d&apos;observations ! Vos balades complètent directement cet atlas vivant.
        </div>

        <div className="sec-hdr">
          <h2>Installer l&apos;application en 2 minutes (100 % gratuite, sans publicité)</h2>
          <p>iNaturalist est une initiative scientifique mondiale à but non lucratif (Académie des sciences de Californie &amp; National Geographic), reconnue et exploitée en France par le Muséum national d&apos;Histoire naturelle (INPN).</p>
        </div>

        <div className="grid2">
          <div className="app-box">
            <div>
              <span style={{ display: 'inline-block', background: '#dcfce7', color: '#166534', fontSize: '11px', fontWeight: 700, padding: '3px 9px', borderRadius: '12px', marginBottom: '8px' }}>L&apos;APPLICATION DE RÉFÉRENCE</span>
              <h3 style={{ margin: '0 0 6px', fontSize: '19px', color: '#14532d' }}>iNaturalist (pour ados &amp; adultes)</h3>
              <p style={{ margin: 0, fontSize: '13.5px', color: '#334155' }}>
                Enregistre vos photos avec la date et le lieu partout dans le monde, propose une reconnaissance visuelle immédiate et permet à la communauté naturaliste de valider vos trouvailles — alimentant aussi bien votre carnet personnel que l&apos;inventaire de Saint-François-Lacroix.
              </p>
            </div>
            <div className="store-row">
              <a className="store-btn green" href="https://play.google.com/store/apps/details?id=org.inaturalist.android" target="_blank" rel="noopener noreferrer">Android (Google Play)</a>
              <a className="store-btn" href="https://apps.apple.com/fr/app/inaturalist/id421397028" target="_blank" rel="noopener noreferrer">iPhone / iPad (App Store)</a>
              <a className="btn-outline" href="https://www.inaturalist.org/" target="_blank" rel="noopener noreferrer">Version ordinateur (inaturalist.org)</a>
            </div>
          </div>

          <div className="app-box" style={{ borderColor: '#0369a1' }}>
            <div>
              <span style={{ display: 'inline-block', background: '#e0f2fe', color: '#0369a1', fontSize: '11px', fontWeight: 700, padding: '3px 9px', borderRadius: '12px', marginBottom: '8px' }}>IDÉAL EN FAMILLE &amp; POUR LES ENFANTS</span>
              <h3 style={{ margin: '0 0 6px', fontSize: '19px', color: '#0c4a6e' }}>Seek par iNaturalist</h3>
              <p style={{ margin: 0, fontSize: '13.5px', color: '#334155' }}>
                Une application ludique qui reconnaît plantes, papillons et insectes en direct dès que vous pointez la caméra, avec des badges à collectionner. Fonctionne même sans compte (avec possibilité d&apos;envoyer ses photos vers iNaturalist si les parents le souhaitent).
              </p>
            </div>
            <div className="store-row">
              <a className="btn-outline" style={{ borderColor: '#0369a1', color: '#0369a1', background: '#f0f9ff' }} href="https://www.inaturalist.org/pages/seek_app" target="_blank" rel="noopener noreferrer">Découvrir Seek par iNaturalist &rarr;</a>
            </div>
          </div>
        </div>

        <div className="sec-hdr">
          <h2>Comment poster votre première observation en 4 étapes</h2>
          <p>C&apos;est très simple, même si vous ne connaissez pas encore le nom de l&apos;espèce photographiée.</p>
        </div>
        <div className="grid4">
          <div className="step-card">
            <div className="step-badge">1</div>
            <h3>Créez votre compte gratuit</h3>
            <p>Ouvrez iNaturalist, activez la localisation de votre téléphone pour enregistrer le lieu de la rencontre (autour du village comme partout ailleurs) et choisissez un pseudonyme.</p>
          </div>
          <div className="step-card">
            <div className="step-badge">2</div>
            <h3>Prenez 1 à 2 photos nettes</h3>
            <p>Appuyez sur le bouton <b>« Observer » (+)</b>. Photographiez l&apos;espèce sauvage sur place : pour une fleur, cadrez la fleur et les feuilles ; pour un insecte ou un oiseau, restez calme pour ne pas l&apos;effrayer.</p>
          </div>
          <div className="step-card">
            <div className="step-badge">3</div>
            <h3>Laissez-vous guider</h3>
            <p>Cliquez sur <b>« Qu&apos;avez-vous vu ? »</b> : l&apos;outil propose des espèces probables dans notre région. Si vous hésitez, mettez simplement « Plante », « Papillon » ou « Oiseau » !</p>
          </div>
          <div className="step-card">
            <div className="step-badge">4</div>
            <h3>Partagez &amp; apprenez</h3>
            <p>Validez ! Rapidement, des naturalistes bénévoles de France et d&apos;Europe confirment l&apos;identification exacte et font passer votre trouvaille en <b>« Qualité recherche »</b>.</p>
          </div>
        </div>

        <section
          aria-label="Que deviennent vos données"
          style={{
            background: 'linear-gradient(135deg, #f0fdf4 0%, #ffffff 100%)',
            border: '1px solid #bbf7d0',
            borderLeft: '6px solid #15803d',
            borderRadius: '14px',
            padding: '20px 22px',
            marginTop: '22px',
          }}
        >
          <h2 style={{ margin: '0 0 8px', fontSize: '19px', color: '#14532d' }}>
            Que deviennent vos observations une fois envoyées ?
          </h2>
          <p style={{ margin: '0 0 12px', fontSize: '14px', color: '#334155', lineHeight: 1.55 }}>
            Votre photo ne reste pas perdue dans votre téléphone : elle sert concrètement à deux échelles, tout en restant 100 % gratuite et anonyme sur la carte du village.
          </p>
          <div className="grid2">
            <div style={{ background: '#fff', border: '1px solid #dcfce7', borderRadius: '10px', padding: '14px' }}>
              <strong style={{ display: 'block', color: '#15803d', marginBottom: '4px', fontSize: '14.5px' }}>
                🏡 1. Ici, pour l&apos;atlas communal de Saint-François-Lacroix
              </strong>
              <p style={{ margin: 0, fontSize: '13.5px', color: '#334155', lineHeight: 1.5 }}>
                Chaque observation prise sur la commune remonte directement dans cet observatoire que je mets à jour : cela permet de recenser les espèces qui vivent autour de chez nous, de repérer les secteurs encore peu explorés (notamment côté Lacroix) et de mieux protéger nos haies, mares et vergers.
              </p>
            </div>
            <div style={{ background: '#fff', border: '1px solid #dcfce7', borderRadius: '10px', padding: '14px' }}>
              <strong style={{ display: 'block', color: '#15803d', marginBottom: '4px', fontSize: '14.5px' }}>
                🌍 2. Pour les scientifiques et les cartes de répartition mondiales
              </strong>
              <p style={{ margin: 0, fontSize: '13.5px', color: '#334155', lineHeight: 1.5 }}>
                Dès qu&apos;une observation est confirmée (« Qualité recherche »), elle rejoint les grandes bases scientifiques ouvertes : l&apos;<b>INPN</b> en France (Muséum national d&apos;Histoire naturelle) et le <b>GBIF</b> à l&apos;international. Les chercheurs du monde entier s&apos;en servent pour tracer les cartes de répartition des espèces et suivre leur évolution face au climat.
              </p>
            </div>
          </div>
        </section>

        <div className="sec-hdr">
          <h2>Observer sans nuire : charte de respect &amp; protection des lieux sensibles</h2>
          <p>Prendre soin de la faune et de la flore reste toujours la priorité absolue.</p>
        </div>
        <div className="do-dont">
          <div className="rule-box" style={{ borderTop: '4px solid #15803d' }}>
            <h3 style={{ margin: 0, color: '#14532d' }}>Les bons réflexes du promeneur</h3>
            <ul>
              <li>Côté <b>Saint-François</b>, de nombreuses observations ont déjà été réalisées, alors qu&apos;il n&apos;y en a pas encore côté <b>Lacroix</b> : ouvrez l&apos;œil lors de vos balades de ce côté en restant sur les chemins publics (<Link to="/carte" style={{ color: '#1b4332', fontWeight: 700 }}>voir la carte</Link>).</li>
              <li>Photographiez uniquement des espèces <b>sauvages</b> (ou cochez « Captive / cultivée » pour une plante de jardin ou un animal domestique).</li>
              <li>Restez en bordure des prairies de fauche hautes et des berges humides fragiles pour ne pas les piétiner.</li>
              <li>Observez sans prélever ni déranger : laissez les fleurs rares, les nids et les amphibiens tranquilles.</li>
            </ul>
          </div>
          <div className="rule-box" style={{ borderTop: '4px solid #d97706' }}>
            <h3 style={{ margin: 0, color: '#92400e' }}>Protection des coordonnées sensibles</h3>
            <ul>
              <li>Pour les espèces protégées ou patrimoniales, les <b>points GPS précis sont masqués</b> sur les cartes publiques afin de préserver leurs habitats.</li>
              <li>Dans l&apos;application iNaturalist, les espèces menacées sont automatiquement « obscurcies » partout dans le monde (leur localisation est floutée dans un large secteur).</li>
              <li>Vous pouvez aussi régler manuellement la <b>Géoprécision &rarr; « Obscurcie »</b> lorsque vous photographiez un nid, une orchidée ou une espèce fragile.</li>
            </ul>
          </div>
        </div>

        <div className="alert-warn" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
          <div>
            <b>Vous avez déjà pris des photos sans oser les identifier ?</b> Consultez nos planches d&apos;aide ou explorez la file des observations communales en attente de confirmation.
          </div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <Link className="btn" to="/carte">Ouvrir la carte interactive &rarr;</Link>
            <Link className="btn-outline" to="/chiffres">Voir les observations à identifier</Link>
          </div>
        </div>

        {liveData && (
          <section className="live-sync-box">
            <div className="live-sync-head">
              <div>
                <h3>Dernières observations iNaturalist du secteur</h3>
                <p style={{ margin: '2px 0 0', fontSize: '13px', color: '#475569' }}>
                  Flux mis à jour automatiquement chaque semaine (avec masquage systématique des coordonnées pour les espèces protégées ou sensibles).
                </p>
              </div>
              <span className="live-sync-meta">
                Synchro du {updatedLabel} • {liveData.total_observations} obs. sur l&apos;emprise ({liveData.research_grade_observations} Qualité recherche)
              </span>
            </div>
            <div className="live-obs-grid">
              {liveData.recent_observations.slice(0, 6).map((obs) => (
                <a
                  key={obs.id}
                  href={obs.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="live-obs-card"
                >
                  {obs.photo && <img src={obs.photo} alt={obs.fr} loading="lazy" />}
                  <div className="live-obs-body">
                    <strong>{obs.fr}</strong>
                    <em>{obs.sci}</em>
                    <div>
                      <span className="live-obs-tag">
                        {obs.quality_grade === 'research' ? 'Qualité recherche' : 'À confirmer'}
                      </span>
                      {obs.coordinates_masked && (
                        <span className="live-obs-tag masked">GPS masqué</span>
                      )}
                    </div>
                    <div style={{ marginTop: '4px', color: '#64748b', fontSize: '11px' }}>
                      {obs.observed_on || 'Date récente'}{obs.user_login ? ` • @${obs.user_login}` : ''}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </section>
        )}
      </main>
    </>
  );
}
