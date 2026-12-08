import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import './HomePage.css';

const SCENES = [
  { id: 0, label: 'Ouverture' },
  { id: 1, label: 'Territoire' },
  { id: 2, label: 'Milieux' },
  { id: 3, label: 'Trésors' },
  { id: 4, label: 'Accès direct' },
];

const MILIEUX = [
  {
    num: '01',
    title: 'Bâti & jardins du village',
    species: 'Chouette effraie, Moineau domestique, Épeire des fenêtres',
    img: 'assets/commune/milieu_village.jpg',
    alt: 'Bâti et jardins de Saint-François-Lacroix',
  },
  {
    num: '02',
    title: 'Vergers & haies d’aubépine',
    species: 'Pie-grièche écorcheur, Thécla du prunellier, Citron',
    img: 'assets/commune/milieu_verger.jpg',
    alt: 'Vergers traditionnels et haies bocagères',
  },
  {
    num: '03',
    title: 'Mares & prairies humides',
    species: 'Sonneur à ventre jaune, Cuivré des marais, Criquet ensanglanté',
    img: 'assets/commune/milieu_mares.jpg',
    alt: 'Mares et prairies humides communales',
  },
  {
    num: '04',
    title: 'Boisements & bois mort',
    species: 'Pic vert, Lucane petite biche, Amadouvier, Chevreuil',
    img: 'assets/commune/milieu_foret.jpg',
    alt: 'Boisements de feuillus et lisières',
  },
];

const TREASURES = [
  {
    name: 'Sonneur à ventre jaune',
    sci: 'Bombina variegata',
    badge: 'Protégé FR & Europe • Directive Habitats',
    desc: 'Petit amphibien discret des mares et ornières préservées autour du village (localisation volontairement masquée). Photo : Christian Fischer (CC BY-SA 3.0).',
    img: 'assets/showcase/bombina_variegata.jpg',
    fiche: 'fiches/13_sonneur_ventre_jaune.html',
  },
  {
    name: 'Milan royal',
    sci: 'Milvus milvus',
    badge: 'Plan national d’actions • Vulnérable FR',
    desc: 'Grand rapace planeur des campagnes ouvertes et prairies bocagères. Photo : Dr. Sven Gippner (CC BY).',
    img: 'assets/showcase/milvus_milvus.jpg',
  },
  {
    name: 'Cuivré des marais',
    sci: 'Lycaena dispar',
    badge: 'PNA • ZNIEFF Lorraine',
    desc: 'Papillon flamboyant inféodé aux prairies humides à oseilles sauvages. Photo : SteveM4560 (CC BY).',
    img: 'assets/showcase/lycaena_dispar.jpg',
  },
  {
    name: 'Busard Saint-Martin',
    sci: 'Circus cyaneus',
    badge: 'Oiseaux Annexe I • En danger Grand Est',
    desc: 'Rapace élégant rasant les plaines agricoles (mâle gris pâle à pointes noires). Photo : Ron Knight (CC BY).',
    img: 'assets/showcase/circus_cyaneus.jpg',
    fiche: 'fiches/06_busard_saint_martin.html',
  },
  {
    name: "Sphinx de l'épilobe",
    sci: 'Proserpinus proserpina',
    badge: 'Protégé FR & Europe • Nocturne',
    desc: 'Papillon crépusculaire vert mousse aux ailes dentelées, lié aux lisières humides. Photo : Lucarelli (CC BY-SA 3.0).',
    img: 'assets/showcase/proserpinus_proserpina.jpg',
    fiche: 'fiches/20_sphinx_epilobe.html',
  },
  {
    name: 'Criquet ensanglanté',
    sci: 'Stethophyma grossum',
    badge: 'ZNIEFF Lorraine • Prairies humides',
    desc: 'Témoin précieux de la qualité des zones humides communales. Photo : Andreas Eichler (CC BY-SA 4.0).',
    img: 'assets/showcase/stethophyma_grossum.jpg',
    fiche: 'fiches/39_criquet_ensanglante.html',
  },
];

const DIRECTORY = [
  {
    to: '/carte',
    title: '01 · Carte interactive IGN',
    note: '1 789 points publics et 80 secteurs encore vierges à explorer',
  },
  {
    to: '/milieux',
    title: '02 · 13 milieux naturels',
    note: 'Haies, prairies, vergers, mares et cortèges faune-flore',
  },
  {
    to: '/fiches',
    title: '03 · 56 fiches espèces',
    note: 'Planches illustrées et critères d’identification terrain',
  },
  {
    to: '/quiz',
    title: '04 · Quiz naturaliste',
    note: '376 espèces confirmées en 4 niveaux progressifs',
  },
  {
    to: '/aller-plus-loin',
    title: '05 · Techniques de terrain',
    note: 'Piège lumineux, parapluie japonais, filet fauchoir et indices',
  },
  {
    to: '/participer',
    title: '06 · Participer avec iNaturalist',
    note: 'Photographier une observation depuis son jardin ou en balade',
  },
];

const EASE = [0.22, 1, 0.36, 1];

const sceneVariants = {
  enter: (dir) => ({
    y: dir >= 0 ? '100%' : '-100%',
    opacity: 0.4,
  }),
  center: {
    y: '0%',
    opacity: 1,
    transition: { duration: 0.85, ease: EASE },
  },
  exit: (dir) => ({
    y: dir >= 0 ? '-32%' : '32%',
    opacity: 0,
    scale: 0.96,
    transition: { duration: 0.72, ease: EASE },
  }),
};

function CountUp({ value }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    let raf = 0;
    const t0 = performance.now();
    const dur = 900;
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      setN(Math.round((1 - Math.pow(1 - p, 3)) * value));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return <>{n.toLocaleString('fr-FR')}</>;
}

export default function HomePage() {
  const [scene, setScene] = useState(0);
  const [dir, setDir] = useState(1);
  const [activeSp, setActiveSp] = useState(0);
  const [portalAlt, setPortalAlt] = useState(false);

  const lockRef = useRef(false);
  const sceneContainerRef = useRef(null);
  const touchYRef = useRef(null);

  const goTo = useCallback(
    (next) => {
      const clamped = Math.max(0, Math.min(SCENES.length - 1, next));
      if (clamped === scene || lockRef.current) return;
      lockRef.current = true;
      setDir(clamped > scene ? 1 : -1);
      setScene(clamped);
      window.setTimeout(() => {
        lockRef.current = false;
      }, 880);
    },
    [scene]
  );

  // Wheel & Keyboard triggers: ONE scroll immediately triggers transition to next/prev scene
  useEffect(() => {
    const onWheel = (e) => {
      if (Math.abs(e.deltaY) < 8) return;
      const el = sceneContainerRef.current;
      if (el) {
        const atTop = el.scrollTop <= 2;
        const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 2;
        if (e.deltaY > 0 && !atBottom) return;
        if (e.deltaY < 0 && !atTop) return;
      }
      e.preventDefault();
      if (e.deltaY > 0) goTo(scene + 1);
      else goTo(scene - 1);
    };

    const onKeyDown = (e) => {
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        goTo(scene + 1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        goTo(scene - 1);
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [scene, goTo]);

  // Subtle ambient alternate visual in Scene 2
  useEffect(() => {
    if (scene !== 1) return;
    setPortalAlt(false);
    const id = window.setInterval(() => setPortalAlt((v) => !v), 4200);
    return () => window.clearInterval(id);
  }, [scene]);

  const onTouchStart = (e) => {
    touchYRef.current = e.touches[0].clientY;
  };

  const onTouchEnd = (e) => {
    if (touchYRef.current === null) return;
    const dy = touchYRef.current - e.changedTouches[0].clientY;
    touchYRef.current = null;
    if (Math.abs(dy) < 42) return;
    const el = sceneContainerRef.current;
    if (el) {
      const atTop = el.scrollTop <= 2;
      const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 2;
      if (dy > 0 && !atBottom) return;
      if (dy < 0 && !atTop) return;
    }
    if (dy > 0) goTo(scene + 1);
    else goTo(scene - 1);
  };

  const currentSp = TREASURES[activeSp];

  return (
    <div
      className="deck-root"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <motion.div
        className="deck-progress-bar"
        animate={{ scaleX: (scene + 1) / SCENES.length }}
        transition={{ duration: 0.65, ease: EASE }}
      />

      {/* Right-edge Stepper */}
      <div className="deck-stepper" aria-label="Chapitres">
        {SCENES.map((s) => (
          <button
            key={s.id}
            type="button"
            className={`deck-dot-btn${scene === s.id ? ' active' : ''}`}
            onClick={() => goTo(s.id)}
            aria-label={s.label}
          >
            <span className="deck-dot-label">{s.label}</span>
            <span className="deck-dot-pill" />
          </button>
        ))}
      </div>

      <AnimatePresence initial={false} custom={dir} mode="sync">
        <motion.div
          key={scene}
          ref={sceneContainerRef}
          className="deck-scene"
          custom={dir}
          variants={sceneVariants}
          initial="enter"
          animate="center"
          exit="exit"
        >
          {/* SCENE 0: AERIAL OPENING */}
          {scene === 0 && (
            <section className="sc1">
              <motion.div
                className="sc1-bg"
                style={{ backgroundImage: 'url(assets/commune/vue_aerienne_large_sfl.jpg)' }}
                initial={{ scale: 1.12, opacity: 0.5 }}
                animate={{ scale: 1.02, opacity: 1 }}
                transition={{ duration: 1.4, ease: EASE }}
              />
              <div className="sc1-scrim" />

              <motion.svg
                className="sc1-compass"
                viewBox="0 0 200 200"
                initial={{ rotate: -24, scale: 0.88, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 0.22 }}
                transition={{ duration: 1.3, ease: EASE }}
                aria-hidden="true"
              >
                <circle cx="100" cy="100" r="94" fill="none" stroke="#e6d3a3" strokeWidth="0.6" strokeDasharray="3 5" />
                <circle cx="100" cy="100" r="68" fill="none" stroke="#f2f1ec" strokeWidth="0.4" />
                <line x1="100" y1="2" x2="100" y2="18" stroke="#e6d3a3" strokeWidth="0.8" />
                <line x1="100" y1="182" x2="100" y2="198" stroke="#e6d3a3" strokeWidth="0.8" />
                <line x1="2" y1="100" x2="18" y2="100" stroke="#e6d3a3" strokeWidth="0.8" />
                <line x1="182" y1="100" x2="198" y2="100" stroke="#e6d3a3" strokeWidth="0.8" />
              </motion.svg>

              <div className="sc1-center">
                <h1 className="sc1-title">
                  <motion.span
                    style={{ display: 'block' }}
                    initial={{ y: 36, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.12, ease: EASE }}
                  >
                    Saint-François
                  </motion.span>
                  <motion.span
                    className="sc1-serif"
                    initial={{ y: 42, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.9, delay: 0.24, ease: EASE }}
                  >
                    Lacroix
                  </motion.span>
                </h1>

                <motion.p
                  className="sc1-coords"
                  initial={{ y: 18, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.4, ease: EASE }}
                >
                  Atlas vivant · 49° 20′ N · 733 hectares de bocage mosellan
                </motion.p>
              </div>

              <div className="sc1-bottom">
                <span>317 habitants · 1 031 espèces recensées</span>
                <button
                  type="button"
                  className="sc1-next-btn"
                  onClick={() => goTo(1)}
                >
                  <div className="sc1-stem">
                    <motion.div
                      className="sc1-drop"
                      animate={{ y: [-14, 38] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                    />
                  </div>
                  <span>défiler</span>
                </button>
                <div className="sc1-links">
                  <Link to="/carte">Carte IGN</Link>
                  <Link to="/milieux">Milieux</Link>
                  <Link to="/fiches">Fiches</Link>
                </div>
              </div>
            </section>
          )}

          {/* SCENE 1: TERRITORY REVEAL */}
          {scene === 1 && (
            <section className="sc2">
              <div className="sc2-marquee" aria-hidden="true">
                <motion.div
                  className="sc2-marquee-line"
                  initial={{ x: '8%' }}
                  animate={{ x: '-14%' }}
                  transition={{ duration: 1.4, ease: EASE }}
                >
                  HAIE VIVE · VERGER · MARE · PRAIRIE · RUISSEAU · BOIS MORT
                </motion.div>
                <motion.div
                  className="sc2-marquee-line"
                  initial={{ x: '-16%' }}
                  animate={{ x: '4%' }}
                  transition={{ duration: 1.4, ease: EASE }}
                >
                  MOSELLE · BOCAGE · FORÊT · VILLAGE · SAINT-FRANÇOIS · LACROIX
                </motion.div>
              </div>

              <div className="sc2-stage">
                <motion.div
                  className="sc2-col"
                  initial={{ y: 36, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.18, ease: EASE }}
                >
                  <span className="sc2-label">Territoire communal · 57320</span>
                  <p className="sc2-lead">
                    Ici, la faune rare vit à la lisière même de nos jardins.
                  </p>
                  <p className="sc2-note">
                    Entre Saint-François et Lacroix, chaque haie d’aubépine, chaque vieux mirabellier et chaque mare relient la campagne lorraine aux boisements.
                  </p>
                </motion.div>

                <motion.div
                  className="sc2-portal"
                  initial={{ clipPath: 'inset(18% 44% 18% 44% round 999px)', scale: 0.94 }}
                  animate={{ clipPath: 'inset(0% 0% 0% 0% round 24px)', scale: 1 }}
                  transition={{ duration: 1.05, delay: 0.15, ease: EASE }}
                >
                  <motion.img
                    src="assets/commune/bocage.jpg"
                    alt="Bocage et haies de Saint-François-Lacroix"
                    initial={{ scale: 1.18 }}
                    animate={{ scale: 1.02 }}
                    transition={{ duration: 1.3, ease: EASE }}
                  />
                  <motion.img
                    src="assets/commune/verger_prairie.jpg"
                    alt="Vergers et prairies fleuries"
                    animate={{ opacity: portalAlt ? 1 : 0, scale: portalAlt ? 1 : 1.06 }}
                    transition={{ duration: 1.1, ease: EASE }}
                  />
                </motion.div>

                <motion.div
                  className="sc2-col"
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
                >
                  <div className="sc2-thumbs">
                    <div className="sc2-thumb">
                      <img src="assets/commune/chapelle_sfl.jpg" alt="Chapelle de Saint-François" />
                      <span>Saint-François</span>
                    </div>
                    <div className="sc2-thumb">
                      <img src="assets/commune/monument_sfl.jpg" alt="Entrée de Lacroix" />
                      <span>Lacroix</span>
                    </div>
                  </div>
                  <p className="sc2-note">
                    Treize milieux étudiés avec leur cortège d’espèces et les gestes simples pour les préserver.
                  </p>
                  <Link className="pill-dark" to="/milieux">
                    Explorer les 13 milieux
                  </Link>
                </motion.div>
              </div>
            </section>
          )}

          {/* SCENE 2: FOUR MILIEUX */}
          {scene === 2 && (
            <section className="sc3">
              <div className="sc3-in">
                <motion.div
                  className="sc3-head"
                  initial={{ y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
                >
                  <h2 className="sc3-title">Quatre paysages, mille refuges</h2>
                  <p className="sc3-sub">
                    Chaque haie relie les vieux vergers aux boisements et préserve une biodiversité de proximité exceptionnelle.
                  </p>
                </motion.div>

                <div className="sc3-grid">
                  {MILIEUX.map((m, idx) => (
                    <motion.div
                      key={m.num}
                      initial={{ y: 48, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.75, delay: 0.2 + idx * 0.09, ease: EASE }}
                    >
                      <Link className="sc3-card" to="/milieux">
                        <div className="sc3-media">
                          <img src={m.img} alt={m.alt} />
                          <span className="sc3-num">{m.num}</span>
                        </div>
                        <h3>{m.title}</h3>
                        <p>{m.species}</p>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* SCENE 3: NUMBERS & TREASURES */}
          {scene === 3 && (
            <section className="sc4">
              <div className="sc4-in">
                <div className="sc4-metrics">
                  {[
                    { val: 1031, lbl: 'Espèces & groupes recensés' },
                    { val: 1895, lbl: 'Observations iNaturalist' },
                    { val: 51, lbl: 'Espèces protégées masquées' },
                    { val: 80, lbl: 'Carrés de 250 m à explorer' },
                  ].map((m, i) => (
                    <motion.div
                      key={m.lbl}
                      initial={{ y: 22, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.65, delay: 0.15 + i * 0.08, ease: EASE }}
                    >
                      <div className="sc4-num"><CountUp value={m.val} /></div>
                      <motion.div
                        className="sc4-bar"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.85, delay: 0.25 + i * 0.08, ease: EASE }}
                      />
                      <div className="sc4-lbl">{m.lbl}</div>
                    </motion.div>
                  ))}
                </div>

                <motion.div
                  className="sc4-cab"
                  initial={{ y: 28, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.75, delay: 0.35, ease: EASE }}
                >
                  <div>
                    <h2 className="sc4-title">Six trésors protégés ou rares</h2>
                    <p className="sc4-sub">
                      Sélectionnez une espèce patrimoniale observée sur la commune.
                    </p>
                    <div className="sc4-list">
                      {TREASURES.map((sp, idx) => (
                        <button
                          key={sp.name}
                          type="button"
                          className={`sc4-btn${idx === activeSp ? ' active' : ''}`}
                          onClick={() => setActiveSp(idx)}
                        >
                          <span className="sc4-fr">{sp.name}</span>
                          <span className="sc4-lat">{sp.sci}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="sc4-frame">
                      <AnimatePresence mode="wait">
                        <motion.img
                          key={currentSp.img}
                          src={currentSp.img}
                          alt={currentSp.name}
                          initial={{ opacity: 0, scale: 1.05 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.97 }}
                          transition={{ duration: 0.38, ease: EASE }}
                        />
                      </AnimatePresence>
                    </div>
                    <div className="sc4-cap">
                      <div>
                        <div className="sc4-badge">{currentSp.badge}</div>
                        <p className="sc4-desc">{currentSp.desc}</p>
                      </div>
                      {currentSp.fiche && (
                        <a className="sc4-link" href={currentSp.fiche}>
                          Voir sa fiche
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              </div>
            </section>
          )}

          {/* SCENE 4: DIRECTORY & RESOURCES */}
          {scene === 4 && (
            <section className="sc5">
              <div className="sc5-in">
                <motion.div
                  className="sc5-head"
                  initial={{ y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
                >
                  <h2 className="sc5-title">Explorer l’observatoire</h2>
                  <p className="sc5-sub">
                    Accès direct aux outils, guides et données communales.
                  </p>
                </motion.div>

                <div className="sc5-dir">
                  {DIRECTORY.map((item, i) => (
                    <motion.div
                      key={item.to}
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.6, delay: 0.2 + i * 0.05, ease: EASE }}
                    >
                      <Link className="sc5-link" to={item.to}>
                        <div>
                          <div className="sc5-link-t">{item.title}</div>
                          <div className="sc5-link-n">{item.note}</div>
                        </div>
                        <span aria-hidden="true">&rarr;</span>
                      </Link>
                    </motion.div>
                  ))}
                </div>

                <motion.div
                  className="sc5-docs"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.65, delay: 0.42, ease: EASE }}
                >
                  <div className="sc5-doc">
                    <h4>Guide photo PDF</h4>
                    <p>10 planches taxon par taxon regroupant 60 espèces communes (9,3 Mo).</p>
                    <a
                      href="06_Planches_Comparatives_Saint_Francois_Lacroix.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Ouvrir le PDF
                    </a>
                  </div>
                  <div className="sc5-doc">
                    <h4>Dossier Mairie (ABC)</h4>
                    <p>51 espèces patrimoniales, diagnostic écologique et plantes-hôtes.</p>
                    <a
                      href="05_Dossier_ABC_Reseau_Ecologique_Saint_Francois_Lacroix.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Lire le dossier
                    </a>
                  </div>
                  <div className="sc5-doc">
                    <h4>Base Excel (6 onglets)</h4>
                    <p>Catalogue filtrable complet des 1 031 taxons et 1 895 observations.</p>
                    <a href="04_Base_Biodiversite_Saint_Francois_Lacroix.xlsx">
                      Télécharger (.xlsx)
                    </a>
                  </div>
                  <div className="sc5-doc">
                    <h4>Exports SIG publics</h4>
                    <p>1 789 observations publiques (sensibles masquées) et grille 250 m.</p>
                    <a href="02_Observations_Saint_Francois_Lacroix.kml">KML</a>
                    <a href="02_Observations_Saint_Francois_Lacroix.geojson">GeoJSON</a>
                  </div>
                </motion.div>
              </div>

              <div className="sc5-foot">
                <span>Observatoire Citoyen de la Biodiversité — Saint-François-Lacroix (57320) • iNaturalist, INPN/TAXREF, IGN</span>
                <span>
                  <Link to="/a-propos">Mentions légales, droits &amp; confidentialité</Link> ·{' '}
                  <a href="mailto:gomesnoah57@gmail.com">gomesnoah57@gmail.com</a>
                </span>
              </div>
            </section>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
