import { Link } from 'react-router-dom';
import './HomePage.css';

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-in">
          <div>
            <h1>À la découverte de la nature vivante autour de notre village</h1>
            <p className="lead">
              Saviez-vous que plus de <b>1 031 espèces sauvages</b> — oiseaux, insectes, papillons, fleurs des prés, amphibiens et champignons — ont déjà été recensées sur le territoire de Saint-François-Lacroix ? Pensé pour être simple et concret, ce site invite chaque habitant, enfant, promeneur ou passionné de la nature à mieux observer, reconnaître et préserver ce patrimoine vivant.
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
          <div className="st-card"><div className="v">1 031</div><div className="l">Espèces &amp; groupes observés</div><div className="s">dont 799 identifiées à l&apos;espèce</div></div>
          <div className="st-card"><div className="v">1 895</div><div className="l">Observations recensées</div><div className="s">dont 1 789 points publics cartographiés</div></div>
          <div className="st-card"><div className="v">51</div><div className="l">Espèces protégées ou rares</div><div className="s">localisations masquées par protection</div></div>
          <div className="st-card"><div className="v">80</div><div className="l">Secteurs encore vierges</div><div className="s">carrés de 250 m à explorer en balade</div></div>
          <div className="st-card"><div className="v">376</div><div className="l">Espèces en Quiz photo</div><div className="s">validées « Qualite recherche »</div></div>
        </div>

        <section className="editorial-band">
          <div>
            <span className="ed-tag">Manifeste local • Vie sauvage de proximité</span>
            <h2>La biodiversité extraordinaire qui se cache au cœur de nos bocages et de notre petite commune</h2>
            <p>
              On imagine souvent la nature remarquable loin d&apos;ici, dans les grands parcs nationaux ou en montagne. Pourtant, elle bat à plein poumon juste derrière nos jardins : dans les <b>haies vives d&apos;aubépine et de prunellier</b>, les <b>vieux vergers de mirabelliers et pommiers</b>, les talus fleuris, les fossés humides et les lisières qui relient Saint-François et Lacroix au sein de notre même village.
            </p>
            <p>
              Dans une commune rurale à taille humaine comme <b>Saint-François-Lacroix</b>, chaque haie préservée sert d&apos;autoroute à la vie : une simple bande enherbée abrite des dizaines d&apos;abeilles sauvages et de papillons de nuit ; une mare discrète ou un creux d&apos;ornière permet encore au rare <b>Sonneur à ventre jaune</b> de survivre ; un vieux tronc mort nourrit pics, coléoptères et lichens. Notre territoire bocager regorge d&apos;une vie insoupçonnée qu&apos;il suffit d&apos;apprendre à regarder pour avoir envie de la protéger ensemble.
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
          <h2>À quoi sert cet observatoire communal ?</h2>
          <p>Des outils interactifs et accessibles à tous les habitants de Saint-François-Lacroix.</p>
        </div>
        <div className="grid3">
          <div className="card">
            <div>
              <div className="ico">🗺️</div>
              <h3>1. Carte du village</h3>
              <p>Explorez les <b>1 789 observations publiques</b> sur fond IGN officiel et repérez les <b>80 secteurs encore vierges</b> pour vos promenades. Les <b>51 espèces protégées restent masquées</b> pour préserver leurs milieux de vie.</p>
            </div>
            <Link className="btn" to="/carte">Ouvrir la Carte &rarr;</Link>
          </div>
          <div className="card">
            <div>
              <div className="ico">🌿</div>
              <h3>2. Les 13 milieux naturels</h3>
              <p>Prairies mésophiles ou humides, mégaphorbiaies, haies, saulaies, boisements, mares, ruisseaux, bois mort, vergers et bâtis : cliquez sur chaque habitat pour ouvrir sa fiche.</p>
            </div>
            <Link className="btn" to="/milieux">Explorer les milieux &rarr;</Link>
          </div>
          <div className="card">
            <div>
              <div className="ico">📚</div>
              <h3>3. 100 Fiches Espèces &amp; Saisons</h3>
              <p>Consultez nos <b>100 fiches espèces illustrées</b> (planches naturalistes, critères amateur &amp; scientifiques + tirage aléatoire) et la rubrique <b>Chiffres</b>.</p>
            </div>
            <Link className="btn" to="/fiches">Voir les Fiches Espèces &rarr;</Link>
          </div>
          <div className="card">
            <div>
              <div className="ico">🎯</div>
              <h3>4. Quiz naturaliste</h3>
              <p>Testez vos connaissances sur les <b>376 espèces « Qualité recherche »</b> de la commune : 5 niveaux progressifs (de <i>Découverte débutant</i> à <i>Expert</i> + <i>Trésors protégés</i>), défi en 10 questions et carnet personnel.</p>
            </div>
            <Link className="btn" to="/quiz">Jouer au quiz &rarr;</Link>
          </div>
          <div className="card">
            <div>
              <div className="ico">🔦</div>
              <h3>5. Aller plus loin (Techniques)</h3>
              <p>Découvrez 6 techniques de terrain respectueuses pour observer la vie discrète : <b>recherche à vue, piège lumineux, parapluie japonais, filet fauchoir, loupe et indices de présence</b>.</p>
            </div>
            <Link className="btn" to="/aller-plus-loin">Découvrir les techniques &rarr;</Link>
          </div>
          <div className="card">
            <div>
              <div className="ico">📱</div>
              <h3>6. Participer (iNaturalist)</h3>
              <p>Installez gratuitement <b>iNaturalist</b> (ou <i>Seek</i> pour les enfants) et publiez vos photos prises dans votre jardin ou en promenade : chaque observation enrichit l&apos;atlas communal !</p>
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
              <p>Rapace élégant des plaines et milieux ouverts (mâle gris pâle et blanc à pointes noires), protégé en France et en Europe, classé En danger en Grand Est (localisation masquée). Photo : Ron Knight (CC BY) — <a href="fiches/06_busard_saint_martin.html" style={{ color: '#15803d', fontWeight: 700, textDecoration: 'none' }}>Voir sa fiche &rarr;</a></p>
            </div>
          </div>
          <div className="sp-card">
            <div className="sp-img"><img src="assets/showcase/proserpinus_proserpina.jpg" alt="Le Sphinx de l'épilobe" /></div>
            <div className="sp-body">
              <span className="sp-tag">5e rang • Protégé FR &amp; Europe • Directive Habitats</span>
              <h4>Le Sphinx de l&apos;épilobe</h4>
              <div className="sp-sci">Proserpinus proserpina • 1 obs. Qualité recherche</div>
              <p>Papillon crépusculaire vert mousse aux ailes dentelées, protégé en France et en Europe (Annexe IV Directive Habitats), lié aux lisières humides à épilobes et salicaire. Photo : Lucarelli (CC BY-SA 3.0) — <a href="fiches/20_sphinx_epilobe.html" style={{ color: '#15803d', fontWeight: 700, textDecoration: 'none' }}>Voir sa fiche &rarr;</a></p>
            </div>
          </div>
          <div className="sp-card">
            <div className="sp-img"><img src="assets/showcase/stethophyma_grossum.jpg" alt="Le Criquet ensanglanté" /></div>
            <div className="sp-body">
              <span className="sp-tag">6e rang • ZNIEFF Lorraine • Zones humides</span>
              <h4>Le Criquet ensanglanté</h4>
              <div className="sp-sci">Stethophyma grossum • 1 obs. Qualité recherche</div>
              <p>Grand criquet coloré des prairies humides (déterminant ZNIEFF Lorraine, quasi menacé en Grand Est), véritable indicateur de la santé des zones humides. Photo : Andreas Eichler (CC BY-SA 4.0) — <a href="fiches/39_criquet_ensanglante.html" style={{ color: '#15803d', fontWeight: 700, textDecoration: 'none' }}>Voir sa fiche &rarr;</a></p>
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
              <h2 style={{ margin: '0 0 2px', color: '#14532d', fontSize: '20px' }}>Comment participer depuis votre jardin ou en balade ?</h2>
              <p style={{ margin: 0, fontSize: '13.5px', color: '#166534' }}>Pas besoin d&apos;être spécialiste : chaque photo compte pour mieux connaître le village.</p>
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
              <h3 style={{ margin: '4px 0', fontSize: '15px' }}>Base complète des 1 031 espèces</h3>
              <p style={{ margin: 0, fontSize: '12.5px', color: '#475569' }}>Catalogue filtrable avec statuts protégés, calendrier mensuel, file d&apos;identification et registre complet des 1 895 observations.</p>
            </div>
            <a className="btn-sm" href="04_Base_Biodiversite_Saint_Francois_Lacroix.xlsx">Ouvrir le classeur Excel &rarr;</a>
          </div>
          <div className="doc-box">
            <div>
              <span className="doc-tag">Cartographie QGIS / Google Earth</span>
              <h3 style={{ margin: '4px 0', fontSize: '15px' }}>Fichiers SIG (espèces protégées masquées)</h3>
              <p style={{ margin: 0, fontSize: '12.5px', color: '#475569' }}>Contours de la commune, grille 250 m des secteurs à explorer et 1 789 observations publiques prêtes pour logiciel cartographique.</p>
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
