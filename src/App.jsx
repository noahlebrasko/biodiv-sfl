import { useEffect, useRef } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LegacyPageFrame from './components/LegacyPageFrame';
import HomePage from './pages/HomePage';

function AppShell() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const lenisRef = useRef(null);

  useEffect(() => {
    if (isHome) {
      window.scrollTo(0, 0);
      return;
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      window.scrollTo(0, 0);
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;
    lenis.scrollTo(0, { immediate: true });

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [isHome, pathname]);

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/carte"
          element={
            <div className="legacy-wrap">
              <LegacyPageFrame
                src="01_Carte_Interactive_Saint_Francois_Lacroix.html"
                title="Carte Interactive"
              />
            </div>
          }
        />
        <Route
          path="/milieux"
          element={
            <div className="legacy-wrap">
              <LegacyPageFrame
                src="11_Milieux_Naturels.html"
                title="Les 13 milieux naturels"
              />
            </div>
          }
        />
        <Route
          path="/fiches"
          element={
            <div className="legacy-wrap">
              <LegacyPageFrame
                src="08_Fiches_Especes.html"
                title="56 Fiches Espèces"
              />
            </div>
          }
        />
        <Route
          path="/aller-plus-loin"
          element={
            <div className="legacy-wrap">
              <LegacyPageFrame
                src="12_Aller_Plus_Loin.html"
                title="Aller plus loin"
              />
            </div>
          }
        />
        <Route
          path="/quiz"
          element={
            <div className="legacy-wrap">
              <LegacyPageFrame
                src="07_Quiz_Biodiversite_Saint_Francois_Lacroix.html"
                title="Quiz Biodiversité"
              />
            </div>
          }
        />
        <Route
          path="/chiffres"
          element={
            <div className="legacy-wrap">
              <LegacyPageFrame
                src="03_Tableau_de_Bord_Analytique.html"
                title="Tableau de bord analytique"
              />
            </div>
          }
        />
        <Route
          path="/participer"
          element={
            <div className="legacy-wrap">
              <LegacyPageFrame
                src="09_Participer_iNaturalist.html"
                title="Participer avec iNaturalist"
              />
            </div>
          }
        />
        <Route
          path="/a-propos"
          element={
            <div className="legacy-wrap">
              <LegacyPageFrame
                src="10_A_Propos.html"
                title="À propos et mentions légales"
              />
            </div>
          }
        />
      </Routes>
      {!isHome && <Footer />}
    </>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <HashRouter>
        <AppShell />
      </HashRouter>
    </MotionConfig>
  );
}
