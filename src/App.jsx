import { HashRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LegacyPageFrame from './components/LegacyPageFrame';
import HomePage from './pages/HomePage';
import MilieuxPage from './pages/MilieuxPage';
import FichesPage from './pages/FichesPage';
import FicheDetailPage from './pages/FicheDetailPage';
import AllerPlusLoinPage from './pages/AllerPlusLoinPage';
import AgirPage from './pages/AgirPage';
import QuizPage from './pages/QuizPage';
import ParticiperPage from './pages/ParticiperPage';
import AProposPage from './pages/AProposPage';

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
        <Route path="/milieux" element={<MilieuxPage />} />
        <Route path="/fiches" element={<FichesPage />} />
        <Route path="/fiches/:slug" element={<FicheDetailPage />} />
        <Route path="/aller-plus-loin" element={<AllerPlusLoinPage />} />
        <Route path="/agir" element={<AgirPage />} />
        <Route path="/quiz" element={<QuizPage />} />
        <Route
          path="/chiffres"
          element={
            <LegacyPageFrame
              src="03_Tableau_de_Bord_Analytique.html"
              title="Tableau de bord analytique"
            />
          }
        />
        <Route path="/participer" element={<ParticiperPage />} />
        <Route path="/a-propos" element={<AProposPage />} />
      </Routes>
      <Footer />
    </HashRouter>
  );
}
