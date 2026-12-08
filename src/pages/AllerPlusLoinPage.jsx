import { Link } from 'react-router-dom';
import './InnerPages.css';

const TECHNIQUES = [
  {
    img: 'assets/techniques/vue.jpg',
    pos: 'center 42%',
    cred: 'Caleb George, CC0',
    badge: "Accessible à tous • Toute l'année",
    title: 'La recherche à vue & aux jumelles',
    sub: 'Ralentir le pas, scanner les strates et regarder là où le vivant se cache',
    when: "Toute l'année — matinée (rosée, oiseaux, insectes engourdis) ou plein soleil (pollinisateurs, lézards).",
    where: 'Fleurs ensoleillées des prairies, lisières de haies, écorces fissurées des vieux arbres, berges de ruisseaux.',
    bullets: [
      { bold: 'Le regard rapproché :', text: "inspectez lentement les ombelles, les dessous de feuilles (œufs et chenilles) et les fentes d'écorce des saules ou chênes." },
      { bold: 'Sous les abris :', text: "si vous soulevez délicatement une pierre plate ou une vieille branche au sol pour chercher cloportes, carabes ou orvets, reposez l'abri exactement dans sa position d'origine." },
      { bold: 'Les jumelles :', text: 'indispensables pour observer Buse variable, Faucon crécerelle, Milan royal ou chevreuils sans jamais les approcher ni perturber leur calme.' },
    ],
  },
  {
    img: 'assets/techniques/piege_lumineux.jpg',
    pos: 'center center',
    cred: null,
    badge: 'Observation nocturne • Mai à septembre',
    title: 'Le piège lumineux (drap blanc & lampe)',
    sub: "Révéler l'incroyable diversité des papillons de nuit du village",
    when: 'Nuits douces (> 12 °C), sans vent fort ni pleine lune — particulièrement riche de mai à septembre.',
    where: "Jardin calme, verger, lisière de haie ou clairière forestière à l'abri des lampadaires du bourg.",
    bullets: [
      { bold: 'Installation simple :', text: "tendez un drap blanc propre verticalement ou en biais (à l'abri de la rosée) et éclairez-le avec une lampe adaptée (ampoule mixte, tube actinique ou LED riche en UV/bleu)." },
      { bold: 'Une foule insoupçonnée :', text: 'à Saint-François-Lacroix, la grande majorité des papillons recensés (Sphinx du pin, Petit Sphinx de la vigne, Écaille martre, Orthosies, Bombyx) vivent la nuit et viennent se poser calmement sur la toile !' },
      { bold: 'Zéro prélèvement :', text: "il s'agit uniquement d'un point de rendez-vous temporaire : une fois les photos réalisées et la lampe éteinte, chaque papillon reprend son vol librement." },
    ],
  },
  {
    img: 'assets/techniques/parapluie_japonais.jpg',
    pos: 'center center',
    cred: null,
    badge: 'Haies, saules & vergers • Avril à octobre',
    title: 'Le parapluie japonais (battage des branches)',
    sub: 'Faire apparaître charançons, punaises, chenilles et araignées du feuillage',
    when: "D'avril à octobre, plutôt le matin ou en journée sèche (éviter juste après une pluie qui colle les insectes).",
    where: "Branches basses d'aubépine, prunellier, saule marsault, noisetier, chêne et vieux pommiers des vergers.",
    bullets: [
      { bold: 'Le matériel :', text: 'une nappe carrée claire montée sur armature croisée (ou tout simplement un grand parapluie retourné à l’envers de couleur claire pour contraster avec les insectes).' },
      { bold: 'Le geste précis :', text: 'placez la toile juste sous une branche feuillue puis donnez 2 ou 3 secousses fermes mais brèves avec la main ou un bâton léger — sans jamais casser de rameaux.' },
      { bold: 'Observation éclair :', text: "Balanins, petites coccinelles à damier, araignées anyphènes et chenilles tombent sur la toile. Photographiez vite avant d'incliner doucement la toile contre le buisson pour tout relâcher." },
    ],
  },
  {
    img: 'assets/techniques/filet_fauchoir.jpg',
    pos: 'center 35%',
    cred: '(c) Leslie Seaton, CC BY 2.0',
    badge: 'Prairies & mégaphorbiaies • Mai à septembre',
    title: 'Le filet fauchoir & le filet à papillons',
    sub: 'Sonder les herbes hautes sans piétiner ni abîmer les fleurs des prés',
    when: "Printemps et été, par temps sec (l'herbe mouillée alourdit et abîme les ailes fragiles).",
    where: 'Ourlets enherbés le long des chemins, prairies fleuries, bordures à reines-des-prés et marguerites.',
    bullets: [
      { bold: 'Filet fauchoir (toile solide) :', text: 'balayez doucement en va-et-vient (« en 8 ») le sommet des herbes sur quelques pas ; vous récoltez punaises, criquets, cicadelles, symphytes et petits coléoptères floricoles.' },
      { bold: 'Filet à papillons (tulle léger) :', text: 'utile pour identifier puis relâcher aussitôt des espèces rapides à vérifier de près sans jamais serrer le thorax ni frotter les écailles des ailes.' },
      { bold: 'Transfert doux :', text: "guidez l'insecte vers une petite boîte-loupe transparente le temps d'une photo nette pour iNaturalist, puis libérez-le aussitôt sur une fleur." },
    ],
  },
  {
    img: 'assets/techniques/loupe.jpg',
    pos: 'center center',
    cred: '(c) Yuliya Krasylenko, CC BY-SA 4.0',
    badge: "Botanique & micro-faune • Toute l'année",
    title: 'La loupe de terrain (×10) & la boîte-loupe',
    sub: "Changer d'échelle pour découvrir mousses, lichens et détails minuscules",
    when: "Toute l'année — idéal même en plein hiver pour observer mousses, bourgeons et lichens sur les troncs !",
    where: 'Écorces des vieux arbres, vieux murets du village, fleurs complexes, champignons et bois mort.',
    bullets: [
      { bold: 'La loupe de botaniste ×10 :', text: "collée près de l'œil puis en approchant l'objet net à quelques centimètres, elle révèle un monde entier (syrphes microscopiques, poils glanduleux des orties, apothécies des lichens)." },
      { bold: 'La boîte-loupe transparente :', text: "indispensable avec les enfants ! Elle permet d'observer une coccinelle, un syrphe ceinturé ou un charançon sous tous les angles pendant 30 secondes sans aucun contact avec les doigts." },
      { bold: 'Astuce photo smartphone :', text: "beaucoup de smartphones disposent d'un mode « Macro » ou acceptent qu'on plaque la loupe contre l'objectif pour photographier des espèces de 3 mm." },
    ],
  },
  {
    img: 'assets/techniques/indices.jpg',
    pos: 'center center',
    cred: '(c) DidierFy, CC BY-SA 4.0',
    badge: 'Faune secrète • Automne à printemps',
    title: 'Écoute, chants & indices de présence',
    sub: 'Suivre renards, blaireaux, chouettes, chevreuils et criquets sans même les déranger',
    when: "Aube pour les chants d'oiseaux ; crépuscule et après la pluie ou en hiver pour les empreintes dans la boue ou la neige.",
    where: 'Chemins argileux humides, coulées traversant les haies, berges de ruisseaux et sous les perchoirs en grange.',
    bullets: [
      { bold: 'Empreintes & coulées :', text: 'dans la vase des ornières ou au bord des ruisseaux, les sabots pointus du Chevreuil, les cinq griffes du Blaireau ou la ligne droite du Renard racontent leurs passages nocturnes.' },
      { bold: 'Pelotes & restes de repas :', text: 'sous un arbre ou dans une vieille grange, les pelotes noires vernissées de la Chouette effraie, les noisettes ouvertes au sommet par le Muscardin ou le mulot confirment leur présence.' },
      { bold: 'Écoute active :', text: "apprendre 5 chants simples (Merle, Mésange bleue, Grive musicienne, Pic vert, Criquet ensanglanté en août) multiplie vos découvertes lors des promenades sans avoir besoin d'une seule photo." },
    ],
  },
];

export default function AllerPlusLoinPage() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-in">
          <span className="hero-pill">6 méthodes illustrées pour le terrain &amp; le jardin</span>
          <h1>Aller plus loin : observer la nature autrement</h1>
          <p className="lead">
            Envie de pousser la curiosité un peu plus loin lors de vos balades autour de Saint-François-Lacroix ou simplement dans votre jardin ? Découvrez six techniques simples, concrètes et non destructrices pour rencontrer papillons nocturnes, coléoptères cachés, araignées, plantes et mammifères discrets.
          </p>
        </div>
      </section>

      <main className="wrap">
        <div className="tech-grid">
          {TECHNIQUES.map((t) => (
            <article className="tech-card" key={t.title}>
              <div className="tech-photo">
                <img src={t.img} alt={t.title} style={{ objectPosition: t.pos }} />
                {t.cred && <span className="tech-cred">{t.cred}</span>}
              </div>
              <div className="tech-body">
                <span className="tech-badge">{t.badge}</span>
                <h2>{t.title}</h2>
                <p className="tech-sub">{t.sub}</p>
                <div className="tech-meta">
                  <div><b>Quand :</b> {t.when}</div>
                  <div><b>Où autour du village :</b> {t.where}</div>
                </div>
                <ul className="tech-list">
                  {t.bullets.map((b) => (
                    <li key={b.bold}><b>{b.bold}</b> {b.text}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <section className="kit-box">
          <h2 style={{ margin: '0 0 6px', color: '#14532d', fontSize: '21px' }}>La trousse légère du promeneur naturaliste</h2>
          <p style={{ margin: 0, fontSize: '14px', color: '#475569' }}>Pas besoin d&apos;équipement coûteux pour débuter sérieusement sur la commune : quatre petits compagnons de poche suffisent largement.</p>
          <div className="kit-grid">
            <div className="kit-item">
              <b>1. Une loupe de botaniste ×10</b>
              <p>Tient dans la poche pour observer mousses sur vieux murets, lichens sur pommiers, nervures d&apos;ailes et petits charançons.</p>
            </div>
            <div className="kit-item">
              <b>2. Une boîte-loupe transparente</b>
              <p>Idéale en famille pour photographier calmement un insecte ou une araignée durant quelques secondes avant de la reposer sur sa fleur.</p>
            </div>
            <div className="kit-item">
              <b>3. Un vieux parapluie clair ou filet souple</b>
              <p>Un simple parapluie clair retourné sous les branches d&apos;aubépine ou de saule fait un parfait parapluie japonais maison !</p>
            </div>
            <div className="kit-item">
              <b>4. Votre smartphone avec iNaturalist</b>
              <p>Pour conserver date, lieu et recevoir l&apos;aide bienveillante de naturalistes sur vos identifications.</p>
            </div>
          </div>
        </section>

        <section className="ethics-box">
          <h2 style={{ margin: '0 0 8px', color: '#14532d', fontSize: '19px' }}>Éthique d&apos;observation : priorité au respect du vivant</h2>
          <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '14px', color: '#1e293b' }}>
            <li style={{ marginBottom: '6px' }}><b>Toujours relâcher sur place :</b> chaque insecte ou araignée observé temporairement en boîte-loupe doit être reposé immédiatement à l&apos;endroit exact où il a été trouvé.</li>
            <li style={{ marginBottom: '6px' }}><b>Aucun prélèvement d&apos;espèce protégée :</b> amphibiens (Sonneur, grenouilles, tritons), reptiles (Orvet) et oiseaux protégés ne doivent jamais être capturés ni dérangés dans leurs mares ou nids.</li>
            <li><b>Respecter cultures et prairies de fauche :</b> restez sur les chemins ruraux, ourlets et haies communales sans piétiner l&apos;herbe destinée au foin.</li>
          </ul>
          <div style={{ marginTop: '14px', display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            <Link className="btn" to="/participer">Partager ses trouvailles sur iNaturalist &rarr;</Link>
            <Link className="btn-outline" to="/fiches">Consulter les Fiches Espèces</Link>
            <Link className="btn-outline" to="/milieux">Explorer les 13 milieux</Link>
          </div>
        </section>
      </main>
    </>
  );
}
