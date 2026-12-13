import { Link } from 'react-router-dom';
import dashData from '../data/dashboard_data.json';
import quizItems from '../data/quiz_items.json';
import fichesData from '../data/fiches.json';
import './HomePage.css';

export default function HomePage() {
  const m = dashData.metrics || {};
  const fmt = (n) => Number(n || 0).toLocaleString('fr-FR');
  const totalTaxa = fmt(m.total_taxa || 1084);
  const speciesLevel = fmt(m.species_level || 834);
  const totalObs = fmt(m.total_obs || 2000);
  const publicPoints = fmt(m.public_points || 1877);
  const patrimonialCount = fmt(m.patrimonial || 61);
  const quizCount = fmt(quizItems.length || 376);
  const fichesCount = fmt(fichesData.length || 100);

  return (
    <>
      <section className="hero">
        <div className="hero-in">
          <div>
            <h1>À la découverte de la nature vivante autour de notre village</h1>
            <p className="lead">
              On croise souvent la nature autour de Saint-François-Lacroix sans toujours savoir qui l&apos;habite vraiment. Pourtant, plus de <b>{totalTaxa} espèces</b> d&apos;oiseaux, d&apos;insectes, de plantes, d&apos;amphibiens et de champignons y ont déjà été recensées. Que vous soyez simple promeneur, curieux, enfant ou passionné, ce site est là pour vous faire découvrir les voisins sauvages de notre magnifique commune et apprendre à les préserver au quotidien.
            </p>
            <div className="cta-row">
              <Link className="cta-main" to="/carte">Explorer la carte du village &rarr;</Link>
              <Link className="cta-sec" to="/quiz">Jouer au quiz</Link>
              <Link className="cta-sec" to="/participer">Participer avec iNaturalist</Link>
            </div>
          </div>
          <div className="hero-gallery">
            <div className="hg-card">
              <img src="assets/commune/chapelle_sfl.jpg" alt="Chapelle de Saint-François" />
              <div className="hg-cap">Chapelle de Saint-François</div>
            </div>
            <div className="hg-card">
              <img src="assets/commune/chapelle_lacroix_sfl.jpg" alt="Chapelle de Lacroix" />
              <div className="hg-cap">Chapelle de Lacroix</div>
            </div>
            <div className="hg-card">
              <img src="assets/commune/monument_sfl.jpg" alt="Monument de Lacroix" />
              <div className="hg-cap">Entrée du village (Lacroix)</div>
            </div>
            <div className="hg-card">
              <img src="assets/commune/vue_bocage_sfl.jpg" alt="Paysage bocager" />
              <div className="hg-cap">Haies &amp; paysages bocagers</div>
            </div>
          </div>
        </div>
      </section>

      <main className="wrap">
        <div className="stats-bar">
          <div className="st-card"><div className="v">{totalTaxa}</div><div className="l">Espèces &amp; groupes observés</div><div className="s">dont {speciesLevel} identifiées à l&apos;espèce</div></div>
          <div className="st-card"><div className="v">{totalObs}</div><div className="l">Observations recensées</div><div className="s">dont {publicPoints} points publics cartographiés</div></div>
          <div className="st-card"><div className="v">{patrimonialCount}</div><div className="l">Espèces protégées ou rares</div><div className="s">et faune sensible masquée sur la carte</div></div>
          <div className="st-card"><div className="v">80</div><div className="l">Secteurs encore vierges</div><div className="s">carrés de 250 m à explorer en balade</div></div>
          <div className="st-card"><div className="v">{quizCount}</div><div className="l">Espèces en Quiz photo</div><div className="s">validées « Qualité recherche »</div></div>
        </div>

        <section className="editorial-band">
          <div>
            <span className="ed-tag">Manifeste local • Vie sauvage de proximité</span>
            <h2>La biodiversité extraordinaire qui se cache au cœur de nos bocages et de notre petite commune</h2>
            <p>
              On pense souvent qu&apos;il faut aller en montagne ou dans un grand parc national pour voir une nature riche. En réalité, elle est déjà là, juste derrière nos jardins : dans les <b>haies d&apos;aubépine et de prunellier</b>, les <b>vieux vergers de mirabelliers et de pommiers</b>, les talus fleuris, les fossés humides et les lisières qui relient Saint-François à Lacroix.
            </p>
            <p>
              Dans notre village, chaque élément du paysage compte. Une bande d&apos;herbe non tondue abrite des dizaines d&apos;abeilles sauvages et de papillons de nuit ; une mare ou une simple ornière humide permet encore au <b>Sonneur à ventre jaune</b>, un petit crapaud devenu rare, de se reproduire ; un vieux tronc mort nourrit pics, coléoptères et lichens. C&apos;est toute cette vie discrète que ce site propose de mieux regarder, pour apprendre à la préserver ensemble.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '12px' }}>
              <Link className="btn" to="/fiches">Découvrir les Fiches Espèces &rarr;</Link>
              <Link className="btn-sm" to="/a-propos">Origine du projet &amp; démarche</Link>
            </div>
          </div>
          <figure className="ed-photo" style={{ margin: 0 }}>
            <img src="assets/commune/bocage.jpg" alt="Bocage et haies champêtres typiques autour du village" />
            <figcaption>Haies vives, arbres isolés et prairies bocagères : une mosaïque vivante essentielle pour la faune et la flore.</figcaption>
          </figure>
        </section>

        <div className="sec-hdr">
          <h2>Ce que vous trouverez sur ce site</h2>
          <p>Des outils simples et gratuits pour découvrir la faune et la flore de Saint-François-Lacroix.</p>
        </div>
        <div className="grid3">
          <div className="card">
            <div>
              <div className="ico">🗺️</div>
              <h3>1. Carte du village</h3>
              <p>Parcourez les <b>{publicPoints} observations publiques</b> sur fond IGN officiel et repérez les <b>80 secteurs encore peu explorés</b> pour vos balades. Les espèces protégées et la faune sensible restent masquées pour leur tranquillité.</p>
            </div>
            <Link className="btn" to="/carte">Ouvrir la Carte &rarr;</Link>
          </div>
          <div className="card">
            <div>
              <div className="ico">🌿</div>
              <h3>2. Les 13 milieux naturels</h3>
              <p>Prairies fleuries, haies bocagères, saulaies, boisements, mares, ruisseaux, vieux vergers et murets du village : cliquez sur chaque habitat pour voir qui y vit et comment le préserver.</p>
            </div>
            <Link className="btn" to="/milieux">Explorer les milieux &rarr;</Link>
          </div>
          <div className="card">
            <div>
              <div className="ico">📚</div>
              <h3>3. {fichesCount} Fiches Espèces &amp; Saisons</h3>
              <p>Feuilletez nos <b>{fichesCount} fiches illustrées</b> (repères simples pour reconnaître chaque espèce sur le terrain, conseils de préservation et tirage aléatoire) et suivez le rythme des saisons dans <b>Chiffres</b>.</p>
            </div>
            <Link className="btn" to="/fiches">Voir les Fiches Espèces &rarr;</Link>
          </div>
          <div className="card">
            <div>
              <div className="ico">🎯</div>
              <h3>4. Quiz naturaliste</h3>
              <p>Reconnaissez en photo les <b>{quizCount} espèces validées</b> de la commune : 5 niveaux progressifs (de <i>Débutant</i> à <i>Expert</i>), défi express en 10 questions et carnet personnel de découvertes.</p>
            </div>
            <Link className="btn" to="/quiz">Jouer au quiz &rarr;</Link>
          </div>
          <div className="card">
            <div>
              <div className="ico">🔦</div>
              <h3>5. Observer sur le terrain</h3>
              <p>Apprenez 6 astuces simples et douces pour voir la vie discrète dans votre jardin ou en promenade : <b>jumelles, parapluie japonais, filet, loupe, drap nocturne et indices de présence</b>.</p>
            </div>
            <Link className="btn" to="/aller-plus-loin">Découvrir les méthodes &rarr;</Link>
          </div>
          <div className="card">
            <div>
              <div className="ico">📱</div>
              <h3>6. Participer (iNaturalist)</h3>
              <p>Installez gratuitement <b>iNaturalist</b> (ou <i>Seek</i> avec les enfants) et partagez vos photos du jardin ou des chemins : des naturalistes vous aident à identifier l&apos;espèce et vos trouvailles complètent l&apos;atlas !</p>
            </div>
            <Link className="btn" to="/participer">Installer &amp; participer &rarr;</Link>
          </div>
        </div>

        <div className="sec-hdr">
          <h2>Six trésors naturels emblématiques ou très rares sur la commune</h2>
          <p>Espèces patrimoniales et protégées phares de Saint-François-Lacroix (statuts officiels : Liste Rouge, Directives européennes, PNA, ZNIEFF Lorraine).</p>
        </div>
        <div className="grid3">
          <div className="sp-card">
            <div className="sp-img"><img src="assets/showcase/milvus_milvus.jpg" alt="Le Milan royal" /></div>
            <div className="sp-body">
              <span className="sp-tag">1er ex æquo • PNA • Vulnérable FR</span>
              <h4>Le Milan royal</h4>
              <div className="sp-sci">Milvus milvus • 3 obs. Qualité recherche</div>
              <p>Grand rapace protégé en France et en Europe (Plan national d&apos;actions en cours), vulnérable sur les Listes Rouges France et Grand Est. Photo : Tim Sträter (CC BY 2.0).</p>
            </div>
          </div>
          <div className="sp-card">
            <div className="sp-img"><img src="assets/showcase/bombina_variegata.jpg" alt="Le Sonneur à ventre jaune" /></div>
            <div className="sp-body">
              <span className="sp-tag">1er ex æquo • PNA • Directive Habitats</span>
              <h4>Le Sonneur à ventre jaune</h4>
              <div className="sp-sci">Bombina variegata • 1 obs. Qualité recherche</div>
              <p>Petit amphibien protégé en France et en Europe (vulnérable France, ZNIEFF Lorraine), témoin précieux des mares et ornières préservées (localisation masquée). Photo : Christian Fischer (CC BY-SA 3.0) — <Link to="/fiches/13_sonneur_ventre_jaune" style={{ color: '#15803d', fontWeight: 700, textDecoration: 'none' }}>Voir sa fiche &rarr;</Link></p>
            </div>
          </div>
          <div className="sp-card">
            <div className="sp-img"><img src="assets/showcase/lycaena_dispar.jpg" alt="Le Cuivré des marais" /></div>
            <div className="sp-body">
              <span className="sp-tag">3e rang • PNA • Directive Habitats</span>
              <h4>Le Cuivré des marais</h4>
              <div className="sp-sci">Lycaena dispar • 2 obs. Qualité recherche</div>
              <p>Papillon cuivré flamboyant protégé en France et en Europe (Plan national d&apos;actions, déterminant ZNIEFF Lorraine), inféodé aux prairies humides à oseilles sauvages. Photo : SteveM4560 (CC BY).</p>
            </div>
          </div>
          <div className="sp-card">
            <div className="sp-img"><img src="assets/showcase/circus_cyaneus.jpg" alt="Le Busard Saint-Martin" /></div>
            <div className="sp-body">
              <span className="sp-tag">4e rang • Oiseaux Annexe I • En danger Grand Est</span>
              <h4>Le Busard Saint-Martin</h4>
              <div className="sp-sci">Circus cyaneus • 1 obs. Qualité recherche</div>
              <p>Rapace élégant des plaines et milieux ouverts (mâle gris pâle et blanc à pointes noires), protégé en France et en Europe, classé En danger en Grand Est (localisation masquée). Photo : Ron Knight (CC BY) — <Link to="/fiches/06_busard_saint_martin" style={{ color: '#15803d', fontWeight: 700, textDecoration: 'none' }}>Voir sa fiche &rarr;</Link></p>
            </div>
          </div>
          <div className="sp-card">
            <div className="sp-img"><img src="assets/showcase/proserpinus_proserpina.jpg" alt="Le Sphinx de l'épilobe" /></div>
            <div className="sp-body">
              <span className="sp-tag">5e rang • Protégé FR &amp; Europe • Directive Habitats</span>
              <h4>Le Sphinx de l&apos;épilobe</h4>
              <div className="sp-sci">Proserpinus proserpina • 1 obs. Qualité recherche</div>
              <p>Papillon crépusculaire vert mousse aux ailes dentelées, protégé en France et en Europe (Annexe IV Directive Habitats), lié aux lisières humides à épilobes et salicaire. Photo : Lucarelli (CC BY-SA 3.0) — <Link to="/fiches/20_sphinx_epilobe" style={{ color: '#15803d', fontWeight: 700, textDecoration: 'none' }}>Voir sa fiche &rarr;</Link></p>
            </div>
          </div>
          <div className="sp-card">
            <div className="sp-img"><img src="assets/showcase/stethophyma_grossum.jpg" alt="Le Criquet ensanglanté" /></div>
            <div className="sp-body">
              <span className="sp-tag">6e rang • ZNIEFF Lorraine • Zones humides</span>
              <h4>Le Criquet ensanglanté</h4>
              <div className="sp-sci">Stethophyma grossum • 1 obs. Qualité recherche</div>
              <p>Grand criquet coloré des prairies humides (déterminant ZNIEFF Lorraine, quasi menacé en Grand Est), véritable indicateur de la santé des zones humides. Photo : Andreas Eichler (CC BY-SA 4.0) — <Link to="/fiches/39_criquet_ensanglante" style={{ color: '#15803d', fontWeight: 700, textDecoration: 'none' }}>Voir sa fiche &rarr;</Link></p>
            </div>
          </div>
        </div>

        <div className="sec-hdr" style={{ marginTop: '38px' }}>
          <h2>Notre territoire communal : 4 milieux clés à préserver</h2>
          <p>Des paysages agricoles et bocagers entre Saint-François et Lacroix qui expliquent cette richesse biologique.</p>
        </div>
        <div className="hab-grid4">
          <Link className="hab-card" to="/milieux">
            <img src="assets/commune/milieu_village.jpg" alt="Bâti et abords du village de Saint-François-Lacroix" loading="lazy" />
            <div className="hab-card-body">
              <div>
                <h4>Bâti &amp; abords du village</h4>
                <p>Murets en pierre, granges et jardins accueillent hirondelles, moineaux, chouette effraie et chauves-souris.</p>
              </div>
              <span className="hab-card-link">Voir l&apos;habitat &rarr;</span>
            </div>
          </Link>
          <Link className="hab-card" to="/milieux">
            <img src="assets/commune/milieu_verger.jpg" alt="Vergers traditionnels et haies bocagères" loading="lazy" />
            <div className="hab-card-body">
              <div>
                <h4>Vergers &amp; haies bocagères</h4>
                <p>Mirabelliers, pommiers, aubépines et prunelliers forment des refuges vitaux pour pollinisateurs et oiseaux.</p>
              </div>
              <span className="hab-card-link">Voir l&apos;habitat &rarr;</span>
            </div>
          </Link>
          <Link className="hab-card" to="/milieux">
            <img src="assets/commune/milieu_mares.jpg" alt="Mares et zones humides de Lorraine" loading="lazy" />
            <div className="hab-card-body">
              <div>
                <h4>Mares &amp; prairies humides</h4>
                <p>Points d&apos;eau calmes et prés humides essentiels au Sonneur à ventre jaune, aux libellules et aux tritons.</p>
              </div>
              <span className="hab-card-link">Voir l&apos;habitat &rarr;</span>
            </div>
          </Link>
          <Link className="hab-card" to="/milieux">
            <img src="assets/commune/milieu_foret.jpg" alt="Boisements de feuillus et lisières forestières" loading="lazy" />
            <div className="hab-card-body">
              <div>
                <h4>Boisements &amp; bosquets</h4>
                <p>Sous-bois de feuillus, lisières et bois mort abritent pics, chauves-souris, champignons et grands coléoptères.</p>
              </div>
              <span className="hab-card-link">Voir l&apos;habitat &rarr;</span>
            </div>
          </Link>
        </div>

        <div className="steps">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
            <div>
              <h2 style={{ margin: '0 0 2px', color: '#14532d', fontSize: '20px' }}>Envie de donner un coup de main depuis votre jardin ou en balade ?</h2>
              <p style={{ margin: 0, fontSize: '13.5px', color: '#166534' }}>Pas besoin d&apos;être spécialiste : chaque photo prise près de chez vous fait avancer la connaissance du village.</p>
            </div>
            <Link className="btn" to="/participer">Guide complet pour installer iNaturalist &rarr;</Link>
          </div>
          <div className="grid3">
            <div className="step-item"><span className="step-num">1</span><b>Photographiez une rencontre</b><br /><span style={{ fontSize: '13px', color: '#475569' }}>Fleur, oiseau, champignon, insecte dans votre jardin ou sur un chemin : prenez 1 ou 2 photos nettes avec votre téléphone.</span></div>
            <div className="step-item"><span className="step-num">2</span><b>Partagez sur iNaturalist (gratuit)</b><br /><span style={{ fontSize: '13px', color: '#475569' }}>Postez l&apos;observation géolocalisée : des naturalistes vous aident gratuitement à identifier l&apos;espèce et complètent la carte communale.</span></div>
            <div className="step-item"><span className="step-num">3</span><b>Explorez &amp; respectez</b><br /><span style={{ fontSize: '13px', color: '#475569' }}>Privilégiez les 80 secteurs encore vierges sur la carte, sans cueillir les plantes rares ni déranger mares et nids.</span></div>
          </div>
        </div>

        <div className="agir-home-band">
          <div style={{ flex: '1 1 540px', maxWidth: '780px' }}>
            <h2>🏡 Agir en faveur de la biodiversité au jardin</h2>
            <p>
              Haie morte ou plessée, mare naturelle, nichoirs LPO, gîtes à hérisson ou belette, muret de pierres sèches, hôtel à insectes, herbe haute, fleurs locales et compost : découvrez <b>12 actions concrètes</b> expliquées pas à pas pour attirer la faune sauvage chez vous.
            </p>
          </div>
          <Link className="btn" to="/agir" style={{ whiteSpace: 'nowrap' }}>Découvrir les 12 actions &rarr;</Link>
        </div>

        <div className="sec-hdr">
          <h2>Dossier</h2>
          <p>Ressources imprimables pour les promenades, les écoles, les naturalistes et la gestion communale.</p>
        </div>
        <div className="docs-grid">
          <div className="doc-box">
            <div>
              <span className="doc-tag">Guide PDF • Taxon par taxon</span>
              <h3 style={{ margin: '4px 0', fontSize: '15px' }}>Guide photo des espèces communes</h3>
              <p style={{ margin: 0, fontSize: '12.5px', color: '#475569' }}>10 planches organisées taxon par taxon (Oiseaux, Papillons, Plantes, Araignées, Coléoptères, Pollinisateurs, Mammifères/Orthoptères, Punaises, Champignons/Lichens, Amphibiens/Reptiles) : 60 espèces les plus observées et comment les reconnaître.</p>
            </div>
            <a className="btn-sm" href="06_Planches_Comparatives_Saint_Francois_Lacroix.pdf" target="_blank" rel="noopener noreferrer">Ouvrir le guide PDF (9,3 Mo) &rarr;</a>
          </div>
          <div className="doc-box">
            <div>
              <span className="doc-tag">Dossier Mairie &amp; Écologie</span>
              <h3 style={{ margin: '4px 0', fontSize: '15px' }}>Dossier Biodiversité (ABC) &amp; Plantes-Hôtes</h3>
              <p style={{ margin: 0, fontSize: '12.5px', color: '#475569' }}>Inventaire des 51 espèces patrimoniales, diagnostic écologique des milieux, liens plantes-insectes et calendrier de prospection.</p>
            </div>
            <a className="btn-sm" href="05_Dossier_ABC_Reseau_Ecologique_Saint_Francois_Lacroix.pdf" target="_blank" rel="noopener noreferrer">Lire le dossier ABC (0,3 Mo) &rarr;</a>
          </div>
          <div className="doc-box">
            <div>
              <span className="doc-tag">Tableau Excel (6 onglets)</span>
              <h3 style={{ margin: '4px 0', fontSize: '15px' }}>Base complète des espèces recensées</h3>
              <p style={{ margin: 0, fontSize: '12.5px', color: '#475569' }}>Catalogue filtrable avec statuts protégés, calendrier mensuel, file d&apos;identification et registre des observations de la commune.</p>
            </div>
            <a className="btn-sm" href="04_Base_Biodiversite_Saint_Francois_Lacroix.xlsx">Ouvrir le classeur Excel &rarr;</a>
          </div>
          <div className="doc-box">
            <div>
              <span className="doc-tag">Cartographie QGIS / Google Earth</span>
              <h3 style={{ margin: '4px 0', fontSize: '15px' }}>Fichiers SIG (espèces protégées masquées)</h3>
              <p style={{ margin: 0, fontSize: '12.5px', color: '#475569' }}>Contours de la commune, grille 250 m des secteurs à explorer et {publicPoints} observations publiques prêtes pour logiciel cartographique.</p>
            </div>
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              <a className="btn-sm" href="02_Observations_Saint_Francois_Lacroix.kml">Google Earth (.kml)</a>
              <a className="btn-sm" href="02_Observations_Saint_Francois_Lacroix.geojson">Points (.geojson)</a>
              <a className="btn-sm" href="02_Commune_et_Grille_ZonesBlanches_250m.geojson">Grille 250m</a>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
