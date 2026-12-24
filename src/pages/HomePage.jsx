import { Link } from 'react-router-dom';
import siteStats from '../data/site_stats.json';
import './HomePage.css';

export default function HomePage() {
  const fmt = (n) => Number(n || 0).toLocaleString('fr-FR');
  const totalTaxa = fmt(siteStats.total_taxa || 1084);
  const totalObs = fmt(siteStats.total_obs || 2000);
  const publicPoints = fmt(siteStats.public_points || 1805);
  const patrimonialCount = fmt(siteStats.patrimonial ?? 51);
  const quizCount = fmt(siteStats.quiz_count || 691);
  const fichesCount = fmt(siteStats.fiches_count || 112);

  const SECTIONS = [
    {
      kicker: '01 · Cartographie',
      title: 'Carte interactive',
      desc: `Visualisez ${publicPoints} observations sur fond IGN et repérez les mailles peu prospectées.`,
      to: '/carte',
      cta: 'Ouvrir la carte →',
    },
    {
      kicker: '02 · Habitats',
      title: 'Milieux naturels',
      desc: 'Les 13 grands habitats de la commune : prairies, haies, mares, vergers et boisements.',
      to: '/milieux',
      cta: 'Voir les milieux →',
    },
    {
      kicker: '03 · Inventaire',
      title: 'Fiches Espèces',
      desc: `${fichesCount} fiches détaillées avec critères d’identification, confusions et écologie.`,
      to: '/fiches',
      cta: 'Consulter les fiches →',
    },
    {
      kicker: '04 · Jardin',
      title: 'Actions jardin',
      desc: '12 aménagements pratiques pour favoriser l’accueil de la faune sauvage chez soi.',
      to: '/agir',
      cta: 'Voir les 12 actions →',
    },
    {
      kicker: '05 · Entraînement',
      title: 'Quiz photo',
      desc: `Testez votre identification sur ${quizCount} espèces validées autour du village.`,
      to: '/quiz',
      cta: 'Lancer le quiz →',
    },
    {
      kicker: '06 · Suivi',
      title: 'Chiffres & saisons',
      desc: 'Évolution des observations mois par mois, groupes biologiques et courbe de découverte.',
      to: '/chiffres',
      cta: 'Voir les chiffres →',
    },
    {
      kicker: '07 · Méthodes',
      title: 'Aller plus loin',
      desc: '6 méthodes d’observation respectueuses pour étudier la petite faune discrète.',
      to: '/aller-plus-loin',
      cta: 'Découvrir les méthodes →',
    },
    {
      kicker: '08 · Sciences participatives',
      title: 'Participer',
      desc: 'Publiez vos observations sur iNaturalist pour compléter l’inventaire communal.',
      to: '/participer',
      cta: 'Comment participer →',
    },
    {
      kicker: '09 · Démarche',
      title: 'À propos',
      desc: 'Présentation du projet naturaliste mené à Saint-François-Lacroix et mentions légales.',
      to: '/a-propos',
      cta: 'En savoir plus →',
    },
  ];

  const TREASURES = [
    {
      img: 'assets/showcase/milvus_milvus.jpg',
      tag: 'PNA • Vulnérable FR',
      name: 'Milan royal',
      sci: 'Milvus milvus',
      note: 'Grand rapace protégé des paysages ouverts.',
      credit: 'Tim Sträter (CC BY 2.0)',
      to: '/fiches/112_milan_royal',
    },
    {
      img: 'assets/showcase/bombina_variegata.jpg',
      tag: 'PNA • Directive Habitats',
      name: 'Sonneur à ventre jaune',
      sci: 'Bombina variegata',
      note: 'Petit amphibien rare des mares et ornières.',
      credit: 'Christian Fischer (CC BY-SA 3.0)',
      to: '/fiches/13_sonneur_ventre_jaune',
    },
    {
      img: 'assets/showcase/lycaena_dispar.jpg',
      tag: 'PNA • ZNIEFF Lorraine',
      name: 'Cuivré des marais',
      sci: 'Lycaena dispar',
      note: 'Papillon protégé des prairies humides.',
      credit: 'SteveM4560 (CC BY)',
      to: '/fiches/111_cuivre_des_marais',
    },
    {
      img: 'assets/showcase/circus_cyaneus.jpg',
      tag: 'En danger Grand Est',
      name: 'Busard Saint-Martin',
      sci: 'Circus cyaneus',
      note: 'Rapace des plaines agricoles et bocages.',
      credit: 'Ron Knight (CC BY)',
      to: '/fiches/06_busard_saint_martin',
    },
    {
      img: 'assets/showcase/proserpinus_proserpina.jpg',
      tag: 'Directive Habitats',
      name: "Sphinx de l'épilobe",
      sci: 'Proserpinus proserpina',
      note: 'Papillon nocturne discret des lisières humides.',
      credit: 'Lucarelli (CC BY-SA 3.0)',
      to: '/fiches/20_sphinx_epilobe',
    },
    {
      img: 'assets/showcase/stethophyma_grossum.jpg',
      tag: 'ZNIEFF Lorraine',
      name: 'Criquet ensanglanté',
      sci: 'Stethophyma grossum',
      note: 'Indicateur précieux de la santé des zones humides.',
      credit: 'Andreas Eichler (CC BY-SA 4.0)',
      to: '/fiches/39_criquet_ensanglante',
    },
  ];

  return (
    <>
      <section className="hero">
        <div className="hero-in">
          <div>
            <span className="hero-pill">Saint-François-Lacroix (57320) • Observatoire communal</span>
            <h1>Biodiversité de Saint-François-Lacroix</h1>
            <p className="lead">
              Plus de <b>{totalTaxa} espèces</b> animales, végétales et fongiques recensées sur la commune à partir de {totalObs} observations. Consultez la carte des inventaires, les fiches espèces et les suivis saisonniers.
            </p>
            <div className="cta-row">
              <Link className="cta-main" to="/carte">Explorer la carte →</Link>
              <Link className="cta-sec" to="/fiches">Fiches Espèces</Link>
              <Link className="cta-sec" to="/quiz">Quiz photo</Link>
            </div>
          </div>

          <div className="hero-gallery">
            <div className="hg-card">
              <img src="assets/commune/chapelle_sfl.jpg" alt="Chapelle de Saint-François" />
              <div className="hg-cap">Saint-François</div>
            </div>
            <div className="hg-card">
              <img src="assets/commune/chapelle_lacroix_sfl.jpg" alt="Chapelle de Lacroix" />
              <div className="hg-cap">Lacroix</div>
            </div>
            <div className="hg-card">
              <img src="assets/commune/monument_sfl.jpg" alt="Entrée du village" />
              <div className="hg-cap">Entrée du village</div>
            </div>
            <div className="hg-card">
              <img src="assets/commune/vue_bocage_sfl.jpg" alt="Paysage bocager" />
              <div className="hg-cap">Bocage &amp; haies</div>
            </div>
          </div>
        </div>
      </section>

      <main className="wrap">
        <div className="stats-bar">
          <div className="st-card"><div className="v">{totalTaxa}</div><div className="l">Espèces &amp; groupes</div></div>
          <div className="st-card"><div className="v">{totalObs}</div><div className="l">Observations recensées</div></div>
          <div className="st-card"><div className="v">{patrimonialCount}</div><div className="l">Espèces protégées / rares</div></div>
          <div className="st-card"><div className="v">{quizCount}</div><div className="l">Espèces en quiz photo</div></div>
        </div>

        <div className="sec-hdr">
          <h2>Sommaire de l&apos;observatoire</h2>
          <p>Accès direct aux outils de consultation, fiches et données communales.</p>
        </div>
        <div className="grid3">
          {SECTIONS.map((sec) => (
            <Link key={sec.to} className="card card-link" to={sec.to}>
              <div>
                <div className="sec-kicker">{sec.kicker}</div>
                <h3>{sec.title}</h3>
                <p>{sec.desc}</p>
              </div>
              <span className="card-cta">{sec.cta}</span>
            </Link>
          ))}
        </div>

        <div className="sec-hdr">
          <h2>Espèces remarquables recensées</h2>
          <p>Six espèces protégées ou patrimoniales observées à Saint-François-Lacroix.</p>
        </div>
        <div className="grid3">
          {TREASURES.map((sp) => (
            <div key={sp.sci} className="sp-card">
              <div className="sp-img"><img src={sp.img} alt={sp.name} loading="lazy" /></div>
              <div className="sp-body">
                <span className="sp-tag">{sp.tag}</span>
                <h4>{sp.name}</h4>
                <div className="sp-sci">{sp.sci}</div>
                <p>{sp.note}</p>
                <div className="sp-foot">
                  <span>Photo : {sp.credit}</span>
                  {sp.to && <Link to={sp.to}>Voir la fiche →</Link>}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="sec-hdr">
          <h2>Documents et jeux de données</h2>
          <p>Ressources publiques téléchargeables pour les sorties, l&apos;étude et la gestion locale.</p>
        </div>
        <div className="docs-grid">
          <div className="doc-box">
            <div>
              <span className="doc-tag">Guide PDF</span>
              <h4>Planches photo (60 espèces)</h4>
            </div>
            <a className="btn-sm" href="06_Planches_Comparatives_Saint_Francois_Lacroix.pdf" target="_blank" rel="noopener noreferrer">Ouvrir le PDF →</a>
          </div>
          <div className="doc-box">
            <div>
              <span className="doc-tag">Dossier ABC</span>
              <h4>Synthèse écologique communale</h4>
            </div>
            <a className="btn-sm" href="05_Dossier_ABC_Reseau_Ecologique_Saint_Francois_Lacroix.pdf" target="_blank" rel="noopener noreferrer">Lire le dossier →</a>
          </div>
          <div className="doc-box">
            <div>
              <span className="doc-tag">Tableur Excel</span>
              <h4>Base complète des espèces</h4>
            </div>
            <a className="btn-sm" href="04_Base_Biodiversite_Saint_Francois_Lacroix.xlsx">Télécharger (.xlsx) →</a>
          </div>
          <div className="doc-box">
            <div>
              <span className="doc-tag">Données SIG</span>
              <h4>Cartographie publique</h4>
            </div>
            <div className="doc-links">
              <a className="btn-sm" href="02_Observations_Saint_Francois_Lacroix.kml">KML</a>
              <a className="btn-sm" href="02_Observations_Saint_Francois_Lacroix.geojson">GeoJSON</a>
              <a className="btn-sm" href="02_Commune_et_Grille_ZonesBlanches_250m.geojson">Grille 250m</a>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
