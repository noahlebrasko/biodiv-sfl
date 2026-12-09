import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import CartePage from './pages/CartePage';
import MilieuxPage from './pages/MilieuxPage';
import FichesPage from './pages/FichesPage';
import FicheDetailPage from './pages/FicheDetailPage';
import AllerPlusLoinPage from './pages/AllerPlusLoinPage';
import AgirPage from './pages/AgirPage';
import QuizPage from './pages/QuizPage';
import ChiffresPage from './pages/ChiffresPage';
import TerrainPage from './pages/TerrainPage';
import ParticiperPage from './pages/ParticiperPage';
import AProposPage from './pages/AProposPage';

function CarteRoute() {
  const location = useLocation();
  return <CartePage key={location.search} />;
}

export default function App() {
  return (
    <HashRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/carte" element={<CarteRoute />} />
        <Route path="/milieux" element={<MilieuxPage />} />
        <Route path="/fiches" element={<FichesPage />} />
        <Route path="/fiches/:slug" element={<FicheDetailPage />} />
        <Route path="/aller-plus-loin" element={<AllerPlusLoinPage />} />
        <Route path="/agir" element={<AgirPage />} />
        <Route path="/quiz" element={<QuizPage />} />
        <Route path="/chiffres" element={<ChiffresPage />} />
        <Route path="/terrain" element={<TerrainPage />} />
        <Route path="/participer" element={<ParticiperPage />} />
        <Route path="/a-propos" element={<AProposPage />} />
      </Routes>
      <Footer />
    </HashRouter>
  );
}
