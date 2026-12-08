import { HashRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LegacyPageFrame from './components/LegacyPageFrame';
import HomePage from './pages/HomePage';

export default function App() {
  return (
    <HashRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/carte"
          element={
            <LegacyPageFrame
              src="01_Carte_Interactive_Saint_Francois_Lacroix.html"
              title="Carte Interactive"
            />
          }
        />
        <Route
          path="/milieux"
          element={
            <LegacyPageFrame
              src="11_Milieux_Naturels.html"
              title="Les 13 milieux naturels"
            />
          }
        />
        <Route
          path="/fiches"
          element={
            <LegacyPageFrame
              src="08_Fiches_Especes.html"
              title="56 Fiches Espèces"
            />
          }
        />
        <Route
          path="/aller-plus-loin"
          element={
            <LegacyPageFrame
              src="12_Aller_Plus_Loin.html"
              title="Aller plus loin"
            />
          }
        />
        <Route
          path="/quiz"
          element={
            <LegacyPageFrame
              src="07_Quiz_Biodiversite_Saint_Francois_Lacroix.html"
              title="Quiz Biodiversité"
            />
          }
        />
        <Route
          path="/chiffres"
          element={
            <LegacyPageFrame
              src="03_Tableau_de_Bord_Analytique.html"
              title="Tableau de bord analytique"
            />
          }
        />
        <Route
          path="/participer"
          element={
            <LegacyPageFrame
              src="09_Participer_iNaturalist.html"
              title="Participer avec iNaturalist"
            />
          }
        />
        <Route
          path="/a-propos"
          element={
            <LegacyPageFrame
              src="10_A_Propos.html"
              title="À propos et mentions légales"
            />
          }
        />
      </Routes>
      <Footer />
    </HashRouter>
  );
}
