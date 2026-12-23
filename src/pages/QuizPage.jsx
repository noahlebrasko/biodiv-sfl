import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import quizItems from '../data/quiz_items.json';
import fichesData from '../data/fiches.json';
import './QuizPage.css';

const LEVELS = [
  {
    id: '1',
    title: '1. Débutant',
    desc: 'Stars familières du village (zéro piège)',
  },
  {
    id: '2',
    title: '2. Facile',
    desc: 'Faune & flore bien typées des jardins',
  },
  {
    id: '3',
    title: '3. Intermédiaire',
    desc: 'Espèces courantes des haies & prairies',
  },
  {
    id: '4',
    title: '4. Difficile',
    desc: 'Papillons de nuit, punaises, araignées…',
  },
  {
    id: '5',
    title: '5. Expert',
    desc: 'Raretés, lichens & micro-faune',
  },
  {
    id: 'ALL',
    title: 'Tous niveaux',
    desc: 'Toutes les espèces Qualité recherche',
  },
];

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function cleanAttribution(at) {
  return String(at || '')
    .replace(/,?\s*some rights reserved/gi, '')
    .replace(/,?\s*uploaded by.*/gi, '')
    .replace(/\s+,/g, ',')
    .trim();
}

function pickDistractors(target, levelId, allItems) {
  const numLv = levelId === 'ALL' ? Number(target.level) || 3 : Number(levelId) || 5;
  let candidates = [];

  if (numLv === 1) {
    // En Niveau 1 Débutant : mêmes niveaux faciles et familles différentes pour éviter les sosies !
    const diffFamSameLv = allItems.filter(
      (x) => x.tid !== target.tid && x.level === 1 && x.fam !== target.fam
    );
    const sameLv = allItems.filter((x) => x.tid !== target.tid && x.level === 1);
    candidates = diffFamSameLv.length >= 3 ? diffFamSameLv : sameLv;
  } else if (numLv === 2) {
    const sameCatEasy = allItems.filter(
      (x) => x.tid !== target.tid && x.level <= 2 && x.cat === target.cat && x.fam !== target.fam
    );
    const sameLvDiffFam = allItems.filter(
      (x) => x.tid !== target.tid && x.level <= 2 && x.fam !== target.fam
    );
    candidates = sameCatEasy.length >= 3 ? sameCatEasy : sameLvDiffFam;
  } else if (numLv >= 4) {
    // Aux niveaux Difficile / Expert : privilégier la même famille ou même groupe
    const sameFam = allItems.filter((x) => x.tid !== target.tid && x.fam && x.fam === target.fam);
    const sameCat = allItems.filter(
      (x) => x.tid !== target.tid && x.cat === target.cat && x.level >= 3
    );
    const pool = [...sameFam, ...sameCat.filter((c) => !sameFam.some((f) => f.tid === c.tid))];
    candidates = pool.length >= 3 ? pool : allItems.filter((x) => x.tid !== target.tid && x.cat === target.cat);
  } else {
    candidates = allItems.filter(
      (x) => x.tid !== target.tid && x.cat === target.cat && x.level >= 2 && x.level <= 3
    );
    if (candidates.length < 3) {
      candidates = allItems.filter((x) => x.tid !== target.tid && x.cat === target.cat);
    }
  }

  if (candidates.length < 3) {
    candidates = allItems.filter((x) => x.tid !== target.tid);
  }

  const unique = [];
  const seen = new Set();
  for (const c of shuffle(candidates)) {
    if (!seen.has(c.tid) && c.tid !== target.tid) {
      seen.add(c.tid);
      unique.push(c);
      if (unique.length === 3) break;
    }
  }
  return unique;
}

export default function QuizPage() {
  const [mode, setMode] = useState('defi'); // 'defi' | 'quiz' | 'flash'
  const [level, setLevel] = useState('1');
  const [onlyPat, setOnlyPat] = useState(false);
  const [catFilter, setCatFilter] = useState('ALL');

  const [deck, setDeck] = useState([]);
  const [current, setCurrent] = useState(null);
  const [choices, setChoices] = useState([]);
  const [chosenTid, setChosenTid] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [flashOpen, setFlashOpen] = useState(false);
  const [usingLocalFallback, setUsingLocalFallback] = useState(false);

  const [okCount, setOkCount] = useState(0);
  const [totCount, setTotCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [mistakes, setMistakes] = useState([]);

  const [defiIdx, setDefiIdx] = useState(0);
  const [defiOk, setDefiOk] = useState(0);
  const [defiLog, setDefiLog] = useState([]);
  const [defiDone, setDefiDone] = useState(false);

  const [albumOpen, setAlbumOpen] = useState(false);
  const [mastered, setMastered] = useState(() => {
    try {
      return new Set(JSON.parse(localStorage.getItem('sfl_mastered_v1') || '[]'));
    } catch {
      return new Set();
    }
  });

  const ficheBySci = useMemo(() => {
    const map = new Map();
    for (const f of fichesData) {
      map.set(String(f.sci || '').toLowerCase().trim(), f.slug);
    }
    return map;
  }, []);

  const levelCounts = useMemo(() => {
    const map = { '1': 0, '2': 0, '3': 0, '4': 0, '5': 0, ALL: quizItems.length, PAT: 0 };
    for (const it of quizItems) {
      const k = String(it.level);
      if (map[k] !== undefined) map[k]++;
      if (it.pat === 1) map.PAT++;
    }
    return map;
  }, []);

  const baseForLevel = useMemo(() => {
    if (onlyPat) return quizItems.filter((x) => x.pat === 1);
    if (level === 'ALL') return quizItems;
    const lv = Number(level);
    return quizItems.filter((x) => x.level === lv);
  }, [level, onlyPat]);

  const availableCats = useMemo(() => {
    const counts = new Map();
    for (const it of baseForLevel) {
      counts.set(it.cat, (counts.get(it.cat) || 0) + 1);
    }
    return Array.from(counts.entries()).sort((a, b) => a[0].localeCompare(b[0]));
  }, [baseForLevel]);

  const activePool = useMemo(() => {
    if (catFilter === 'ALL') return baseForLevel;
    const sub = baseForLevel.filter((x) => x.cat === catFilter);
    return sub.length ? sub : baseForLevel;
  }, [baseForLevel, catFilter]);

  const drawQuestion = (poolList, nextStepIndex) => {
    let working = poolList.length ? [...poolList] : shuffle(activePool);
    if (!working.length) return;
    const picked = working.pop();
    const opts = shuffle([picked, ...pickDistractors(picked, level, quizItems)]);

    setDeck(working);
    setCurrent(picked);
    setChoices(opts);
    setChosenTid(null);
    setShowHint(false);
    setFlashOpen(false);
    setUsingLocalFallback(false);
    if (nextStepIndex !== undefined) {
      setDefiIdx(nextStepIndex);
    }
  };

  const startNewRound = (customPool) => {
    const fresh = shuffle(customPool || activePool);
    setDefiDone(false);
    setDefiOk(0);
    setDefiLog([]);
    drawQuestion(fresh, mode === 'defi' ? 1 : 0);
  };

  useEffect(() => {
    startNewRound();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [level, catFilter, mode, onlyPat]);

  const markMastered = (tid) => {
    setMastered((prev) => {
      if (prev.has(String(tid))) return prev;
      const next = new Set(prev);
      next.add(String(tid));
      try {
        localStorage.setItem('sfl_mastered_v1', JSON.stringify([...next]));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
  };

  const handleChoose = (opt) => {
    if (chosenTid !== null || !current) return;
    setChosenTid(opt.tid);
    const isOk = opt.tid === current.tid;
    setTotCount((n) => n + 1);

    if (isOk) {
      setOkCount((n) => n + 1);
      setStreak((s) => s + 1);
      if (mode === 'defi') setDefiOk((d) => d + 1);
      markMastered(current.tid);
    } else {
      setStreak(0);
      setMistakes((prev) => (prev.some((m) => m.tid === current.tid) ? prev : [...prev, current]));
    }

    if (mode === 'defi') {
      setDefiLog((prev) => [...prev, { item: current, ok: isOk }]);
    }
  };

  const defiTarget = Math.min(10, Math.max(1, activePool.length));

  const handleNext = () => {
    if (mode === 'defi' && defiIdx >= defiTarget) {
      setDefiDone(true);
      return;
    }
    const nextIdx = mode === 'defi' ? defiIdx + 1 : 0;
    drawQuestion(deck, nextIdx);
  };

  const handleReviewMistakes = () => {
    if (!mistakes.length) return;
    const toReview = [...mistakes];
    setMistakes([]);
    setMode('quiz');
    startNewRound(toReview);
  };

  const nextLevelId = level === '1' ? '2' : level === '2' ? '3' : level === '3' ? '4' : '5';
  const linkedSlug = current ? ficheBySci.get(String(current.s || '').toLowerCase().trim()) : null;

  const unlockedList = useMemo(
    () => quizItems.filter((x) => mastered.has(String(x.tid))),
    [mastered]
  );

  const medal =
    defiOk >= 9
      ? '🏆 Gardien de la Biodiversité'
      : defiOk >= 7
      ? '🌿 Naturaliste de Saint-François'
      : defiOk >= 5
      ? '🥾 Promeneur Attentif'
      : '🔍 Explorateur Curieux';

  return (
    <>
      <section className="quiz-hero">
        <div className="quiz-hero-in">
          <div>
            <h1>Quiz Biodiversité de Saint-François-Lacroix</h1>
            <p>
              Progressez à votre rythme sur <b>5 niveaux gradués</b> — des animaux et plantes les
              plus familiers du village jusqu&apos;aux trésors naturalistes confirmés ({quizItems.length.toLocaleString('fr-FR')} espèces).
            </p>
          </div>
          <div className="quiz-mode-tabs">
            <button
              type="button"
              className={`quiz-tab-btn${mode === 'defi' ? ' active' : ''}`}
              onClick={() => setMode('defi')}
            >
              Défi Express (10 questions)
            </button>
            <button
              type="button"
              className={`quiz-tab-btn${mode === 'quiz' ? ' active' : ''}`}
              onClick={() => setMode('quiz')}
            >
              Quiz Libre
            </button>
            <button
              type="button"
              className={`quiz-tab-btn${mode === 'flash' ? ' active' : ''}`}
              onClick={() => setMode('flash')}
            >
              Fiches Mémo
            </button>
          </div>
        </div>
      </section>

      <main className="quiz-main">
        <div className="quiz-level-bar">
          {LEVELS.map((lv) => (
            <button
              key={lv.id}
              type="button"
              className={`qlvl-btn${!onlyPat && level === lv.id ? ' active' : ''}`}
              onClick={() => {
                setOnlyPat(false);
                setLevel(lv.id);
                setCatFilter('ALL');
              }}
            >
              <div className="qlvl-top">
                <span className="qlvl-title">{lv.title}</span>
                <span className="qlvl-badge">{levelCounts[lv.id]} esp.</span>
              </div>
              <div className="qlvl-desc">{lv.desc}</div>
            </button>
          ))}
        </div>

        <div className="quiz-quiz-group-wrap">
          <div className="quiz-cat-pills" role="group" aria-label="Filtrer par groupe d'espèces">
            <button
              type="button"
              className={`qcat-pill${catFilter === 'ALL' ? ' active' : ''}`}
              onClick={() => setCatFilter('ALL')}
            >
              Tous les groupes ({baseForLevel.length})
            </button>
            {availableCats.map(([c, cnt]) => (
              <button
                key={c}
                type="button"
                className={`qcat-pill${catFilter === c ? ' active' : ''}`}
                onClick={() => setCatFilter(c)}
              >
                {c.split(' (')[0]} ({cnt})
              </button>
            ))}
          </div>
        </div>

        <div className="quiz-controls">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <button
              type="button"
              className={`pat-toggle-btn${onlyPat ? ' active' : ''}`}
              onClick={() => {
                setOnlyPat((p) => !p);
                setCatFilter('ALL');
              }}
            >
              ⭐ Trésors protégés ({levelCounts.PAT})
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span className="quiz-score-pill">
              Score : {okCount} / {totCount} • Série : {streak}
            </span>
            <button
              type="button"
              className="quiz-album-pill"
              onClick={() => setAlbumOpen(true)}
            >
              Mon Carnet : {mastered.size} / {quizItems.length}
            </button>
            {mistakes.length > 0 && (
              <button type="button" className="q-btn-sec" onClick={handleReviewMistakes}>
                Réviser erreurs ({mistakes.length})
              </button>
            )}
          </div>
        </div>

        <div className="quiz-card">
          {defiDone ? (
            <div className="q-summary-box">
              <div style={{ fontSize: '42px', marginBottom: '4px' }}>{medal.split(' ')[0]}</div>
              <h2 style={{ margin: '4px 0', color: '#14532d' }}>{medal}</h2>
              <p style={{ fontSize: '15px', color: '#334155' }}>
                Votre score sur ce palier : <b>{defiOk} / {defiTarget}</b> espèces reconnues !
              </p>
              <div
                style={{
                  margin: '14px 0',
                  display: 'flex',
                  justifyContent: 'center',
                  gap: '10px',
                  flexWrap: 'wrap',
                }}
              >
                <button type="button" className="q-btn-prim" onClick={() => startNewRound()}>
                  Rejouer 10 questions sur ce niveau
                </button>
                <button
                  type="button"
                  className="q-btn-sec"
                  onClick={() => {
                    setOnlyPat(false);
                    setLevel(nextLevelId);
                    setCatFilter('ALL');
                  }}
                >
                  Passer au niveau {nextLevelId} &rarr;
                </button>
              </div>
              <div className="q-recap-grid">
                {defiLog.map((e, i) => (
                  <div key={i} className={`q-recap-item ${e.ok ? 'ok' : 'ko'}`}>
                    <img
                      src={e.item.u || `assets/thumbs/${e.item.tid}.jpg`}
                      alt={e.item.fr}
                      onError={(ev) => {
                        const fallback = `assets/thumbs/${e.item.tid}.jpg`;
                        if (!ev.currentTarget.src.endsWith(fallback)) {
                          ev.currentTarget.src = fallback;
                        }
                      }}
                    />
                    <div className="rn">
                      {e.ok ? '✅' : '❌'} {e.item.fr}
                    </div>
                    <div className="rs">{e.item.s}</div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            current && (
              <>
                {mode === 'defi' && (
                  <div className="quiz-challenge-bar">
                    <span style={{ fontSize: '13px', fontWeight: 800, color: '#14532d' }}>
                      Question {defiIdx} / {defiTarget}
                    </span>
                    <div className="quiz-prog-track">
                      <div
                        className="quiz-prog-fill"
                        style={{
                          width: `${((chosenTid ? defiIdx : defiIdx - 1) / defiTarget) * 100}%`,
                        }}
                      />
                    </div>
                    <span style={{ fontSize: '12.5px', fontWeight: 700, color: '#475569' }}>
                      {defiOk} bonne(s) réponse(s)
                    </span>
                  </div>
                )}

                <div className="quiz-photo-box">
                  <img
                    src={current.u || `assets/thumbs/${current.tid}.jpg`}
                    alt="Espèce de Saint-François-Lacroix"
                    onError={(e) => {
                      const fallback = `assets/thumbs/${current.tid}.jpg`;
                      if (!e.currentTarget.src.endsWith(fallback)) {
                        e.currentTarget.src = fallback;
                        setUsingLocalFallback(true);
                      }
                    }}
                  />
                </div>
                <div className="quiz-attr">
                  {!usingLocalFallback && current.u && cleanAttribution(current.at)
                    ? `Photo : ${cleanAttribution(current.at)}`
                    : ''}
                </div>

                <div className="quiz-clues">
                  <span className="q-tag">{current.cat}</span>
                  {current.hab && <span className="q-tag">Milieu : {current.hab}</span>}
                  {current.mos && <span className="q-tag">Visible : {current.mos}</span>}
                  <span className="q-tag rg">Niveau {current.level} / 5</span>
                  {current.pat === 1 && (
                    <span className="q-tag pat">{current.stat || 'Espèce patrimoniale'}</span>
                  )}
                  {(mode === 'quiz' || mode === 'defi') && chosenTid === null && current.eco && (
                    <button
                      type="button"
                      className="q-hint-btn"
                      onClick={() => setShowHint((h) => !h)}
                    >
                      💡 {showHint ? 'Masquer l’indice' : 'Besoin d’un indice ?'}
                    </button>
                  )}
                </div>

                {showHint && chosenTid === null && current.eco && (
                  <div className="q-hint-box">
                    <b>Indice naturaliste :</b> {current.eco}
                  </div>
                )}

                {(mode === 'quiz' || mode === 'defi') && (
                  <>
                    <div className="quiz-opts">
                      {choices.map((ch) => {
                        let cls = 'q-opt';
                        if (chosenTid !== null) {
                          if (ch.tid === current.tid) cls += ' ok';
                          else if (ch.tid === chosenTid) cls += ' ko';
                        }
                        return (
                          <button
                            key={ch.tid}
                            type="button"
                            className={cls}
                            disabled={chosenTid !== null}
                            onClick={() => handleChoose(ch)}
                          >
                            <span className="fr">{ch.fr}</span>
                            {(level !== '1' || chosenTid !== null) &&
                              String(ch.fr || '').toLowerCase() !== String(ch.s || '').toLowerCase() && (
                                <span className="sc">{ch.s}</span>
                              )}
                          </button>
                        );
                      })}
                    </div>

                    <div className="q-actions" style={{ marginTop: '12px', marginBottom: chosenTid !== null ? '12px' : '0' }}>
                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
                        {chosenTid !== null && (
                          <>
                            {linkedSlug ? (
                              <Link className="q-btn-sec" to={`/fiches/${linkedSlug}`}>
                                📖 Lire sa Fiche Espèce &rarr;
                              </Link>
                            ) : (
                              <a
                                className="q-btn-sec"
                                href={`https://www.inaturalist.org/taxa/${current.tid}`}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                En savoir plus sur iNaturalist &rarr;
                              </a>
                            )}
                          </>
                        )}
                      </div>

                      <button type="button" className="q-btn-prim" onClick={handleNext}>
                        {mode === 'defi' && defiIdx >= defiTarget
                          ? 'Voir mon bilan →'
                          : mode === 'defi'
                          ? 'Question suivante →'
                          : 'Espèce suivante →'}
                      </button>
                    </div>

                    {chosenTid !== null && (
                      <div className={`q-feedback ${chosenTid === current.tid ? 'ok' : 'ko'}`}>
                        {chosenTid === current.tid ? (
                          <>
                            <b>Bravo !</b> Il s&apos;agit bien de <b>{current.fr}</b>
                            {String(current.fr || '').toLowerCase() !== String(current.s || '').toLowerCase() && (
                              <> (<i>{current.s}</i>)</>
                            )}
                            , observée {current.cnt} fois à Saint-François-Lacroix.
                          </>
                        ) : (
                          <>
                            <b>Pas tout à fait :</b> c&apos;était <b>{current.fr}</b>
                            {String(current.fr || '').toLowerCase() !== String(current.s || '').toLowerCase() && (
                              <> (<i>{current.s}</i>)</>
                            )}
                            .
                          </>
                        )}
                        {current.eco && (
                          <>
                            <br />
                            <b>À savoir :</b> {current.eco}
                          </>
                        )}
                        {current.stat && (
                          <>
                            <br />
                            <b>Statut :</b> {current.stat}
                          </>
                        )}
                      </div>
                    )}
                  </>
                )}

                {mode === 'flash' && (
                  <>
                    <div className="q-actions" style={{ marginTop: '8px', marginBottom: flashOpen ? '12px' : '0' }}>
                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
                        <button
                          type="button"
                          className="q-btn-sec"
                          onClick={() => {
                            const next = !flashOpen;
                            setFlashOpen(next);
                            if (next) markMastered(current.tid);
                          }}
                        >
                          {flashOpen ? 'Masquer la réponse' : "Voir le nom & l'histoire"}
                        </button>
                        {flashOpen && (
                          <>
                            {linkedSlug ? (
                              <Link className="q-btn-sec" to={`/fiches/${linkedSlug}`}>
                                📖 Lire sa Fiche Espèce &rarr;
                              </Link>
                            ) : (
                              <a
                                className="q-btn-sec"
                                href={`https://www.inaturalist.org/taxa/${current.tid}`}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                En savoir plus sur iNaturalist &rarr;
                              </a>
                            )}
                          </>
                        )}
                      </div>

                      <button type="button" className="q-btn-prim" onClick={handleNext}>
                        Espèce suivante →
                      </button>
                    </div>

                    {flashOpen && (
                      <div className="fc-reveal">
                        <div style={{ fontSize: '18px', fontWeight: 800, color: '#14532d' }}>
                          {current.fr}
                        </div>
                        <div style={{ fontSize: '14px', fontStyle: 'italic', color: '#475569', marginBottom: '8px' }}>
                          {String(current.fr || '').toLowerCase() !== String(current.s || '').toLowerCase()
                            ? current.s
                            : ''}
                          {current.fam
                            ? `${
                                String(current.fr || '').toLowerCase() !== String(current.s || '').toLowerCase()
                                  ? ' '
                                  : ''
                              }(Famille : ${current.fam})`
                            : ''}
                        </div>
                        <div style={{ fontSize: '13.5px', color: '#334155' }}>
                          <b>Où la voir chez nous :</b> {current.hab}
                          <br />
                          {current.stat && (
                            <>
                              <b>Statut :</b> {current.stat}
                              <br />
                            </>
                          )}
                          {current.eco && (
                            <>
                              <b>À savoir :</b> {current.eco}
                            </>
                          )}
                        </div>
                      </div>
                    )}
                  </>
                )}
              </>
            )
          )}
        </div>
      </main>

      {albumOpen && (
        <div
          className="quiz-album-ov"
          onClick={() => setAlbumOpen(false)}
        >
          <div
            className="quiz-album-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="quiz-album-head">
              <b>Mon Carnet des Espèces Apprises — Saint-François-Lacroix</b>
              <button type="button" className="q-btn-sec" onClick={() => setAlbumOpen(false)}>
                Fermer
              </button>
            </div>
            <div className="quiz-album-body">
              {unlockedList.length === 0 ? (
                <p style={{ color: '#475569', margin: 0 }}>
                  Répondez juste à des questions ou retournez des fiches mémo pour collectionner ici
                  les espèces de Saint-François-Lacroix que vous maîtrisez !
                </p>
              ) : (
                <>
                  <p style={{ marginTop: 0 }}>
                    Vous avez déjà identifié <b>{unlockedList.length}</b> sur les{' '}
                    <b>{quizItems.length}</b> espèces confirmées de la commune :
                  </p>
                  <div className="q-recap-grid">
                    {unlockedList.slice(0, 120).map((x) => (
                      <div key={x.tid} className="q-recap-item ok">
                        <img
                          src={x.u || `assets/thumbs/${x.tid}.jpg`}
                          loading="lazy"
                          alt={x.fr}
                          onError={(ev) => {
                            const fallback = `assets/thumbs/${x.tid}.jpg`;
                            if (!ev.currentTarget.src.endsWith(fallback)) {
                              ev.currentTarget.src = fallback;
                            }
                          }}
                        />
                        <div className="rn">{x.fr}</div>
                        <div className="rs">{x.s}</div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
