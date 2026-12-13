import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import './InnerPages.css';

const SITUATIONS = [
  { id: 'ALL', label: 'Toutes les méthodes (6)' },
  { id: 'BALADE', label: '🌿 En balade (haies & prairies)' },
  { id: 'JARDIN', label: '🏡 Dans mon jardin (jour & nuit)' },
  { id: 'FAMILLE', label: '👨‍👩‍👧‍👦 En famille / avec des enfants' },
  { id: 'HIVER', label: '❄️ En automne & hiver' },
];

const TECHNIQUES = [
  {
    id: 'vue',
    img: 'assets/techniques/vue.jpg',
    pos: 'center center',
    cred: null,
    situations: ['BALADE', 'JARDIN', 'FAMILLE', 'HIVER'],
    badge: "Pour débuter • Toute l'année",
    title: 'La recherche à vue & aux jumelles',
    sub: 'Ralentir le pas pour voir ce qui se fond dans le décor',
    why: "90 % des animaux et plantes du village passent inaperçus simplement parce qu'on marche trop vite. Cette approche apprend où poser les yeux sans aucun équipement coûteux.",
    material: 'Vos yeux (et une paire de jumelles si vous en avez pour les oiseaux et rapaces).',
    when: "Toute l'année : tôt le matin quand les insectes sont encore engourdis par la rosée, ou au soleil pour les papillons et lézards.",
    where: 'Haies entre Saint-François et Lacroix, fleurs ensoleillées des talus, écorces fissurées des vieux arbres.',
    bullets: [
      {
        bold: '1. Regardez sous les feuilles et sur les fleurs :',
        text: "les ombelles de carotte sauvage, les ronces et les orties abritent chenilles, punaises et syrphes immobiles.",
      },
      {
        bold: '2. Soulevez — puis reposez ! :',
        text: "sous une pierre plate ou une vieille branche au sol vivent carabes, cloportes et orvets. Reposez toujours l'abri exactement comme il était.",
      },
      {
        bold: '3. Gardez vos distances aux jumelles :',
        text: 'vous observez ainsi le Milan royal, la Buse variable ou un chevreuil à la lisière sans jamais les faire fuir.',
      },
    ],
    speciesLinks: [
      { label: 'Faucon crécerelle', to: '/fiches/10_faucon_crecerelle' },
      { label: 'Orvet fragile', to: '/fiches/60_orvet_fragile' },
      { label: 'Mante religieuse', to: '/fiches/96_mante_religieuse' },
    ],
  },
  {
    id: 'parapluie',
    img: 'assets/techniques/parapluie_japonais.jpg',
    pos: 'center center',
    cred: null,
    situations: ['BALADE', 'JARDIN', 'FAMILLE'],
    badge: 'Haies & vergers • Avril à octobre',
    title: 'Le « parapluie japonais » (secouer une branche)',
    sub: 'Faire apparaître les insectes cachés dans les feuilles en 5 secondes',
    why: "Les haies d'aubépine, de prunellier et les vieux pommiers hébergent des dizaines de charançons, chenilles et araignées impossibles à voir depuis le chemin.",
    material: 'Un grand parapluie clair retourné à l’envers (ou une nappe blanche tenue à deux) — inutile d’acheter du matériel spécialisé !',
    when: "D'avril à octobre, par temps sec (évitez juste après la pluie, sinon tout colle aux feuilles).",
    where: 'Branches basses des haies bocagères, noisetiers, saules et vieux vergers du village.',
    bullets: [
      {
        bold: '1. Placez le parapluie ouvert sous une branche :',
        text: 'la toile claire permet de repérer immédiatement la moindre petite bête qui y tombe.',
      },
      {
        bold: '2. Donnez 2 ou 3 petites secousses :',
        text: 'tapotez doucement le rameau avec la main ou un bâton léger, sans jamais casser de branche.',
      },
      {
        bold: '3. Observez vite et relâchez :',
        text: 'coccinelles, punaises, araignées et balanins apparaissent sur la toile. Prenez votre photo puis inclinez le parapluie contre le buisson pour tout rendre au feuillage.',
      },
    ],
    speciesLinks: [
      { label: 'Balanin des glands', to: '/fiches/27_balanin_des_glands' },
      { label: 'Anyphène à chevrons', to: '/fiches/40_anyphene_chevrons' },
      { label: 'Carpocore pourpré', to: '/fiches/37_carpocore_pourpre' },
    ],
  },
  {
    id: 'filet',
    img: 'assets/techniques/filet_fauchoir.jpg',
    pos: 'center center',
    cred: null,
    situations: ['BALADE'],
    badge: 'Prairies & talus • Mai à septembre',
    title: 'Le filet fauchoir & le filet à papillons',
    sub: 'Découvrir la vie des herbes hautes sans piétiner les fleurs',
    why: "Les prairies fleuries et talus herbeux sont pleins de criquets, punaises et papillons difficiles à photographier en vol. Le filet permet de les regarder 20 secondes puis de les relâcher indemnes.",
    material: 'Un filet en tulle léger (papillons) ou en toile solide (herbes hautes), plus une petite boîte transparente pour la photo.',
    when: "De mai à septembre, sur herbe sèche (l'herbe mouillée alourdit et abîme les ailes).",
    where: 'Bordures de chemins ruraux, ourlets fleuris à marguerites et reines-des-prés (sans entrer dans les prairies de fauche).',
    bullets: [
      {
        bold: '1. Balayez doucement le haut des herbes :',
        text: "avec un filet fauchoir, faites des allers-retours souples en marchant sur le chemin : vous récoltez punaises, cicadelles et coléoptères des fleurs.",
      },
      {
        bold: '2. Ne touchez jamais les ailes avec les doigts :',
        text: 'si vous attrapez un papillon au filet en tulle, laissez-le entrer doucement dans une boîte transparente le temps d’une photo.',
      },
      {
        bold: '3. Libérez aussitôt sur une fleur :',
        text: 'dès que la photo est prise pour iNaturalist, ouvrez la boîte sur une fleur au soleil.',
      },
    ],
    speciesLinks: [
      { label: 'Criquet ensanglanté', to: '/fiches/39_criquet_ensanglante' },
      { label: 'Belle-Dame', to: '/fiches/66_belle_dame' },
      { label: "Graphosome d'Europe", to: '/fiches/100_graphosome_italique' },
    ],
  },
  {
    id: 'loupe',
    img: 'assets/techniques/loupe.jpg',
    pos: 'center center',
    cred: null,
    situations: ['BALADE', 'JARDIN', 'FAMILLE', 'HIVER'],
    badge: "Micro-monde • Toute l'année",
    title: 'La loupe de terrain (×10) & la boîte-loupe',
    sub: "Changer d'échelle pour voir mousses, lichens et insectes de 3 mm",
    why: "Une grande partie de la biodiversité du village mesure moins d'un centimètre ! La loupe transforme un vieux tronc de pommier ou un muret en véritable paysage miniature.",
    material: 'Une petite loupe ×10 de poche (environ 10 €) ou une boîte-loupe transparente pour les enfants.',
    when: "Toute l'année — c'est même l'outil idéal en hiver pour observer lichens, mousses et bourgeons.",
    where: 'Écorces des vieux vergers, vieux murets du village, bois mort, fleurs et champignons.',
    bullets: [
      {
        bold: '1. Collez la loupe près de votre œil :',
        text: "au lieu d'éloigner la loupe, gardez-la tout près de l'œil et approchez doucement l'objet (ou votre main) jusqu'à ce que l'image soit nette.",
      },
      {
        bold: '2. Parfait avec les enfants :',
        text: 'la boîte-loupe permet à toute la famille d’observer une coccinelle ou un syrphe sous tous les angles sans l’écraser.',
      },
      {
        bold: '3. Astuce smartphone :',
        text: 'plaquez la lentille de la loupe directement contre l’objectif de votre téléphone pour réussir des photos macro bluffantes.',
      },
    ],
    speciesLinks: [
      { label: 'Syrphe ceinturé', to: '/fiches/31_syrphe_ceinture' },
      { label: 'Marpisse des écorces', to: '/fiches/95_marpisse_ecorces' },
      { label: 'Pézize écarlate', to: '/fiches/79_pezize_ecarlate' },
    ],
  },
  {
    id: 'piege',
    img: 'assets/techniques/piege_lumineux.jpg',
    pos: 'center center',
    cred: null,
    situations: ['JARDIN'],
    badge: 'Soirée d’été • Mai à septembre',
    title: 'La soirée drap blanc (observer les papillons de nuit)',
    sub: 'Découvrir dans son jardin un monde nocturne coloré et méconnu',
    why: "Il existe environ dix fois plus d'espèces de papillons de nuit que de papillons de jour ! Beaucoup portent des couleurs superbes et vivent juste derrière nos maisons.",
    material: 'Un drap blanc propre, deux piquets (ou une corde entre deux arbres) et une lampe riche en lumière bleue/UV (ou un projecteur LED blanc froid).',
    when: 'Nuits douces (> 12 °C) de mai à septembre, sans grand vent ni pleine lune.',
    where: 'Votre jardin ou verger calme, à l’abri des lampadaires de rue.',
    bullets: [
      {
        bold: '1. Tendez le drap avant la tombée du jour :',
        text: 'installez-le verticalement ou légèrement incliné pour offrir une grande surface calme où les papillons peuvent se poser.',
      },
      {
        bold: '2. Accueillez les visiteurs sans les toucher :',
        text: 'Sphinx, Écailles et Noctuelles viennent se poser tranquillement sur le tissu : vous avez tout le temps de les photographier.',
      },
      {
        bold: '3. Éteignez la lampe avant de dormir :',
        text: "dès que la lumière s'éteint, chacun repart librement vers la végétation avant le lever du jour et le passage des oiseaux.",
      },
    ],
    speciesLinks: [
      { label: "Sphinx de l'épilobe", to: '/fiches/20_sphinx_epilobe' },
      { label: 'Écaille martre', to: '/fiches/17_ecaille_martre' },
      { label: 'Petit Sphinx de la vigne', to: '/fiches/19_petit_sphinx_vigne' },
    ],
  },
  {
    id: 'indices',
    img: 'assets/techniques/indices.jpg',
    pos: 'center center',
    cred: '(c) DidierFy, CC BY-SA 4.0',
    situations: ['BALADE', 'FAMILLE', 'HIVER'],
    badge: 'Faune discrète • Automne à printemps',
    title: 'Pister les empreintes, chants & indices de présence',
    sub: 'Deviner qui est passé la nuit sans même avoir à le croiser',
    why: "Renards, blaireaux, chevreuils et chouettes sortent surtout la nuit. Apprendre à lire leurs traces dans la boue ou sous les noisetiers révèle leur vie secrète toute l'année.",
    material: 'Aucun matériel ! Juste vos oreilles et, après la pluie ou la neige, un regard attentif sur les chemins boueux.',
    when: 'Tôt le matin pour les chants d’oiseaux ; après la pluie, le givre ou la neige pour les empreintes fraîches.',
    where: 'Chemins argileux humides, ornières, passages sous les haies et vieux noisetiers.',
    bullets: [
      {
        bold: '1. Lisez les chemins après la pluie :',
        text: 'dans la boue, les deux petits sabots pointus du Chevreuil, les 5 griffes longues du Blaireau ou la trace en ligne droite du Renard racontent leur trajet nocturne.',
      },
      {
        bold: '2. Observez les restes de repas :',
        text: 'une noisette percée d’un petit trou bien rond trahit le Mulot ou le Muscardin ; sous une grange, une pelote noire vernissée signale la Chouette effraie.',
      },
      {
        bold: '3. Écoutez 5 chants faciles :',
        text: 'reconnaître le Pic vert qui « rit », le Merle noir ou le Criquet ensanglanté en août double le plaisir de chaque promenade.',
      },
    ],
    speciesLinks: [
      { label: 'Blaireau européen', to: '/fiches/03_blaireau_europeen' },
      { label: 'Renard roux', to: '/fiches/04_renard_roux' },
      { label: 'Chouette effraie', to: '/fiches/11_chouette_effraie' },
    ],
  },
];

export default function AllerPlusLoinPage() {
  const [situation, setSituation] = useState('ALL');

  const visibleTechniques = useMemo(() => {
    if (situation === 'ALL') return TECHNIQUES;
    return TECHNIQUES.filter((t) => t.situations.includes(situation));
  }, [situation]);

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-in">
          <span className="hero-pill">Guide pratique d&apos;observation • Pour curieux, familles et naturalistes</span>
          <h1>Aller plus loin : comment voir la nature cachée ?</h1>
          <p className="lead">
            Cette rubrique est un <b>mode d&apos;emploi de terrain</b> : elle vous montre 6 façons simples, douces et accessibles de repérer les animaux discrets de Saint-François-Lacroix — dans votre jardin ou en promenade — sans jamais les blesser ni déranger leurs milieux.
          </p>
        </div>
      </section>

      <main className="wrap">
        <section className="apl-purpose-box" aria-label="À quoi sert cette rubrique">
          <h2>À quoi sert cette rubrique et comment l&apos;utiliser ?</h2>
          <p>
            Lorsqu&apos;on se promène normalement, on voit surtout les grands oiseaux et quelques fleurs. Pourtant, l&apos;essentiel de la biodiversité du village se cache sous les feuilles, dans l&apos;herbe haute, dans l&apos;écorce ou ne sort qu&apos;à la nuit tombée. Choisissez une méthode ci-dessous selon votre sortie du jour :
          </p>
          <div className="apl-steps-3">
            <div className="apl-step-mini">
              <strong>1. Choisissez votre situation</strong>
              Balade, jardin, sortie avec des enfants ou promenade d&apos;hiver : filtrez les méthodes adaptées ci-dessous.
            </div>
            <div className="apl-step-mini">
              <strong>2. Suivez les 3 gestes simples</strong>
              Chaque méthode indique le matériel du quotidien utile (un vieux parapluie, une loupe…) et le bon moment.
            </div>
            <div className="apl-step-mini">
              <strong>3. Partagez ou identifiez</strong>
              Prenez une photo nette pour <Link to="/participer" style={{ color: '#15803d', fontWeight: 700 }}>l&apos;envoyer sur iNaturalist</Link> ou retrouvez l&apos;espèce dans les <Link to="/fiches" style={{ color: '#15803d', fontWeight: 700 }}>Fiches Espèces</Link>.
            </div>
          </div>
        </section>

        <div className="apl-filter-bar" role="group" aria-label="Filtrer les méthodes selon votre sortie">
          <span className="apl-filter-label">Selon votre envie :</span>
          {SITUATIONS.map((s) => (
            <button
              key={s.id}
              type="button"
              className={`apl-chip${situation === s.id ? ' active' : ''}`}
              onClick={() => setSituation(s.id)}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="tech-grid">
          {visibleTechniques.map((t) => (
            <article className="tech-card" key={t.id}>
              <div className="tech-photo">
                <img src={t.img} alt={t.title} style={{ objectPosition: t.pos }} loading="lazy" />
                {t.cred && <span className="tech-cred">{t.cred}</span>}
              </div>
              <div className="tech-body">
                <span className="tech-badge">{t.badge}</span>
                <h2>{t.title}</h2>
                <p className="tech-sub">{t.sub}</p>

                <div className="apl-why">
                  <b>À quoi ça sert ?</b> {t.why}
                </div>

                <div className="tech-meta">
                  <div><b>Matériel :</b> {t.material}</div>
                  <div><b>Quand :</b> {t.when}</div>
                  <div><b>Où autour du village :</b> {t.where}</div>
                </div>

                <ul className="tech-list">
                  {t.bullets.map((b) => (
                    <li key={b.bold}>
                      <b>{b.bold}</b> {b.text}
                    </li>
                  ))}
                </ul>

                {t.speciesLinks && t.speciesLinks.length > 0 && (
                  <div className="apl-species-row">
                    <span>À observer ainsi :</span>
                    {t.speciesLinks.map((sp) => (
                      <Link key={sp.to} className="apl-sp-link" to={sp.to}>
                        {sp.label} →
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>

        <section className="kit-box">
          <h2 style={{ margin: '0 0 6px', color: '#14532d', fontSize: '21px' }}>
            La petite trousse du promeneur curieux (sans se ruiner)
          </h2>
          <p style={{ margin: 0, fontSize: '14px', color: '#475569' }}>
            Inutile d&apos;acheter du matériel de laboratoire pour explorer Saint-François-Lacroix : quatre petits objets suffisent pour 95 % des sorties.
          </p>
          <div className="kit-grid">
            <div className="kit-item">
              <b>1. Une loupe de poche ×10</b>
              <p>Tient dans la poche pour admirer lichens dorés sur pommiers, mousses des murets et petits coléoptères.</p>
            </div>
            <div className="kit-item">
              <b>2. Une boîte-loupe transparente</b>
              <p>Parfaite en famille pour photographier une coccinelle ou un criquet 20 secondes avant de le reposer sur sa plante.</p>
            </div>
            <div className="kit-item">
              <b>3. Un vieux parapluie clair</b>
              <p>Retourné sous une branche d&apos;aubépine ou de saule, il remplace sans frais un vrai parapluie japonais d&apos;entomologiste.</p>
            </div>
            <div className="kit-item">
              <b>4. Votre téléphone avec iNaturalist</b>
              <p>Pour garder la date et le lieu de chaque trouvaille et recevoir l&apos;aide gratuite des naturalistes sur le nom de l&apos;espèce.</p>
            </div>
          </div>
        </section>

        <section className="ethics-box">
          <h2 style={{ margin: '0 0 8px', color: '#14532d', fontSize: '19px' }}>
            Trois règles d&apos;or pour respecter la nature
          </h2>
          <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '14px', color: '#1e293b' }}>
            <li style={{ marginBottom: '6px' }}>
              <b>Toujours relâcher sur place :</b> chaque insecte ou araignée observé quelques secondes en boîte-loupe retrouve immédiatement la plante exacte où il vivait.
            </li>
            <li style={{ marginBottom: '6px' }}>
              <b>Ne jamais capturer les espèces protégées :</b> amphibiens (Sonneur à ventre jaune, tritons, grenouilles), reptiles (Orvet) et oiseaux se regardent à distance sans les toucher.
            </li>
            <li>
              <b>Rester sur les chemins et ourlets :</b> respectez les cultures, les vergers privés et les prairies de fauche destinées au foin.
            </li>
          </ul>
          <div style={{ marginTop: '14px', display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            <Link className="btn" to="/participer">Apprendre à poster sur iNaturalist &rarr;</Link>
            <Link className="btn-outline" to="/carte">Repérer les secteurs à explorer sur la Carte</Link>
            <Link className="btn-outline" to="/fiches">Parcourir les Fiches Espèces</Link>
          </div>
        </section>
      </main>
    </>
  );
}
