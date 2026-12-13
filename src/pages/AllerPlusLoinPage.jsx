import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import './InnerPages.css';

const SITUATIONS = [
  { id: 'ALL', label: 'Toutes les méthodes (6)' },
  { id: 'BALADE', label: '🌿 En balade' },
  { id: 'JARDIN', label: '🏡 Dans mon jardin' },
  { id: 'FAMILLE', label: '👨‍👩‍👧‍👦 Avec des enfants' },
  { id: 'HIVER', label: '❄️ En automne & hiver' },
];

const TECHNIQUES = [
  {
    id: 'vue',
    img: 'assets/techniques/vue.jpg',
    pos: 'center center',
    cred: 'CC0 — Domaine public',
    situations: ['BALADE', 'JARDIN', 'FAMILLE', 'HIVER'],
    badge: "Toute l'année",
    title: 'La recherche à vue & aux jumelles',
    sub: 'Ralentir le pas pour voir ce qui se fond dans le décor',
    why: "La plupart des animaux du village passent inaperçus simplement parce qu'on marche trop vite. En prenant quelques secondes pour observer calmement, on voit tout un monde apparaître.",
    material: 'Vos yeux, et une paire de jumelles si vous en avez pour les oiseaux et rapaces.',
    bullets: [
      {
        bold: '1. Regardez sous les feuilles et sur les fleurs :',
        text: 'les ombelles de carotte sauvage, les ronces et les orties cachent souvent chenilles, punaises et syrphes immobiles.',
      },
      {
        bold: '2. Soulevez — puis reposez : ',
        text: "sous une pierre plate ou une vieille branche au sol vivent carabes, cloportes et orvets. Pensez simplement à reposer l'abri tel qu'il était.",
      },
      {
        bold: '3. Gardez vos distances aux jumelles :',
        text: 'vous observez ainsi le Milan royal, la Buse variable ou un chevreuil à la lisière sans jamais les déranger.',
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
    pos: 'center 38%',
    cred: 'US Forest Service — Domaine public',
    situations: ['BALADE', 'JARDIN', 'FAMILLE'],
    badge: 'Feuillages & branches',
    title: 'Le « parapluie japonais » (secouer une branche)',
    sub: 'Faire apparaître les insectes cachés dans les feuilles en quelques secondes',
    why: "Les haies d'aubépine, de prunellier et les vieux pommiers abritent plein de charançons, chenilles et araignées qu'on ne voit jamais depuis le chemin.",
    material: 'Un grand parapluie clair retourné à l’envers ou un simple drap blanc tenu sous la branche.',
    bullets: [
      {
        bold: '1. Glissez la toile sous une branche :',
        text: 'le fond clair permet de repérer tout de suite la moindre petite bête qui y tombe.',
      },
      {
        bold: '2. Donnez 2 ou 3 petites secousses :',
        text: 'tapotez doucement le rameau avec la main ou un bâton léger, sans casser de branche.',
      },
      {
        bold: '3. Observez vite et relâchez :',
        text: 'coccinelles, punaises, araignées et balanins tombent sur la toile. Prenez votre photo puis inclinez le parapluie contre le buisson pour tout rendre aux feuilles.',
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
    cred: 'Kieren, CC BY 3.0',
    situations: ['BALADE'],
    badge: 'Herbes hautes',
    title: 'Le filet fauchoir & le filet à papillons',
    sub: 'Découvrir la vie des herbes hautes sans abîmer les fleurs',
    why: 'Dans les herbes hautes vivent foule de criquets, punaises et papillons difficiles à photographier en vol. Le filet permet de les regarder de près quelques instants puis de les relâcher.',
    material: 'Un filet en tulle léger (papillons) ou en toile solide (herbes), avec une petite boîte transparente pour la photo.',
    bullets: [
      {
        bold: '1. Balayez doucement le haut des herbes :',
        text: 'avec un filet fauchoir, faites des allers-retours souples en longeant un chemin : vous récoltez punaises, cicadelles et coléoptères floricoles.',
      },
      {
        bold: '2. Évitez de toucher les ailes :',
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
    cred: 'Yuliya Krasylenko, CC BY-SA 4.0',
    situations: ['BALADE', 'JARDIN', 'FAMILLE', 'HIVER'],
    badge: "Toute l'année",
    title: 'La loupe de terrain (×10) & la boîte-loupe',
    sub: "Changer d'échelle pour voir mousses, lichens et insectes minuscules",
    why: "Une grande part de la biodiversité du village mesure moins d'un centimètre ! La loupe transforme un vieux tronc de pommier ou un muret en paysage miniature.",
    material: 'Une petite loupe de poche ×10 ou une boîte-loupe transparente pour les enfants.',
    bullets: [
      {
        bold: '1. Collez la loupe près de votre œil :',
        text: "au lieu d'éloigner la loupe, gardez-la tout près de l'œil et approchez doucement l'objet jusqu'à ce que l'image soit nette.",
      },
      {
        bold: '2. Parfait avec les enfants :',
        text: 'la boîte-loupe permet à toute la famille d’observer une coccinelle ou un syrphe sous tous les angles sans le blesser.',
      },
      {
        bold: '3. Astuce smartphone :',
        text: 'plaquez la lentille de la loupe directement devant l’objectif de votre téléphone pour réussir des photos macro surprenantes.',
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
    cred: 'Ben Sale, CC BY 2.0',
    situations: ['JARDIN'],
    badge: 'Observation nocturne',
    title: 'Le piège lumineux (observer les papillons de nuit)',
    sub: 'Découvrir dans son jardin un monde nocturne coloré et méconnu',
    why: "Il existe environ dix fois plus d'espèces de papillons de nuit que de papillons de jour ! Beaucoup portent des couleurs étonnantes et vivent juste derrière nos maisons.",
    material: 'Un drap blanc propre et une lampe riche en lumière bleue/UV (ou un projecteur LED blanc froid).',
    bullets: [
      {
        bold: '1. Installez la lumière loin des lampadaires :',
        text: 'tendez un drap blanc dans votre jardin ou votre verger au calme, à la tombée de la nuit.',
      },
      {
        bold: '2. Accueillez les visiteurs sans les toucher :',
        text: 'Sphinx, Écailles et Noctuelles viennent se poser tranquillement sur le tissu : vous avez tout le temps de les photographier.',
      },
      {
        bold: '3. Éteignez la lampe avant de dormir :',
        text: "dès que la lumière s'éteint, chaque papillon repart librement vers les haies avant le lever du jour.",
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
    cred: 'DidierFy, CC BY-SA 4.0',
    situations: ['BALADE', 'FAMILLE', 'HIVER'],
    badge: 'Sol & berges',
    title: 'Empreintes, chants & indices de présence',
    sub: 'Deviner qui est passé la nuit sans même avoir à le croiser',
    why: 'Renards, blaireaux, chevreuils et chouettes sortent surtout la nuit. Lire leurs traces dans la boue ou sous les noisetiers raconte leur vie discrète toute l’année.',
    material: 'Aucun matériel ! Juste vos oreilles et un regard attentif sur les chemins humides.',
    bullets: [
      {
        bold: '1. Lisez les chemins après la pluie :',
        text: 'dans la boue des ornières ou au bord des ruisseaux, les sabots pointus du Chevreuil, les 5 griffes du Blaireau ou la trace en ligne droite du Renard racontent leur passage.',
      },
      {
        bold: '2. Observez les restes de repas :',
        text: 'une noisette percée d’un petit trou bien rond trahit le Mulot ou le Muscardin ; sous une grange, une pelote noire vernissée signale la Chouette effraie.',
      },
      {
        bold: '3. Écoutez quelques chants faciles :',
        text: 'reconnaître le Pic vert qui « rit », le Merle noir ou le Criquet ensanglanté en été double le plaisir de chaque balade.',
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
            Cette rubrique est un petit <b>mode d&apos;emploi de terrain</b> : elle vous montre 6 façons simples de repérer les animaux et plantes discrets de Saint-François-Lacroix — dans votre jardin ou en promenade — sans matériel compliqué.
          </p>
        </div>
      </section>

      <main className="wrap">
        <section className="apl-purpose-box" aria-label="À quoi sert cette rubrique">
          <h2>À quoi sert cette page ?</h2>
          <p>
            Lorsqu&apos;on se promène normalement, on voit surtout les grands oiseaux et quelques fleurs. Pourtant, l&apos;essentiel de la vie sauvage du village se cache sous les feuilles, dans l&apos;herbe haute, sur les écorces ou ne sort qu&apos;à la nuit tombée. Choisissez une méthode ci-dessous selon votre sortie :
          </p>
          <div className="apl-steps-3">
            <div className="apl-step-mini">
              <strong>1. Choisissez votre envie</strong>
              Balade, jardin, sortie avec des enfants ou promenade d&apos;hiver : filtrez les méthodes adaptées ci-dessous.
            </div>
            <div className="apl-step-mini">
              <strong>2. Essayez avec les moyens du bord</strong>
              Un simple parapluie clair, une loupe de poche ou juste vos oreilles suffisent largement pour commencer.
            </div>
            <div className="apl-step-mini">
              <strong>3. Gardez une trace de vos découvertes</strong>
              Prenez une photo nette pour <Link to="/participer" style={{ color: '#15803d', fontWeight: 700 }}>la partager sur iNaturalist</Link> ou retrouvez l&apos;espèce dans nos <Link to="/fiches" style={{ color: '#15803d', fontWeight: 700 }}>Fiches Espèces</Link>.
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
            La petite trousse du promeneur curieux
          </h2>
          <p style={{ margin: 0, fontSize: '14px', color: '#475569' }}>
            Pas besoin d&apos;équipement coûteux pour débuter autour de Saint-François-Lacroix : quatre petits objets suffisent pour presque toutes les sorties.
          </p>
          <div className="kit-grid">
            <div className="kit-item">
              <b>1. Une loupe de poche ×10</b>
              <p>Tient dans la poche pour admirer lichens sur les pommiers, mousses des murets et petits coléoptères.</p>
            </div>
            <div className="kit-item">
              <b>2. Une boîte-loupe transparente</b>
              <p>Parfaite en famille pour photographier une coccinelle ou un criquet quelques secondes avant de le reposer sur sa plante.</p>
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
          <div style={{ marginTop: '18px', display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            <Link className="btn" to="/participer">Apprendre à poster sur iNaturalist &rarr;</Link>
            <Link className="btn-outline" to="/carte">Repérer les secteurs à explorer sur la Carte</Link>
            <Link className="btn-outline" to="/fiches">Parcourir les Fiches Espèces</Link>
          </div>
        </section>
      </main>
    </>
  );
}
