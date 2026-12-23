import { lazy, Suspense, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';

const CartePage = lazy(() => import('./pages/CartePage'));
const MilieuxPage = lazy(() => import('./pages/MilieuxPage'));
const FichesPage = lazy(() => import('./pages/FichesPage'));
const FicheDetailPage = lazy(() => import('./pages/FicheDetailPage'));
const AllerPlusLoinPage = lazy(() => import('./pages/AllerPlusLoinPage'));
const AgirPage = lazy(() => import('./pages/AgirPage'));
const QuizPage = lazy(() => import('./pages/QuizPage'));
const ChiffresPage = lazy(() => import('./pages/ChiffresPage'));
const ParticiperPage = lazy(() => import('./pages/ParticiperPage'));
const AProposPage = lazy(() => import('./pages/AProposPage'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function CarteRoute() {
  const location = useLocation();
  return <CartePage key={location.search} />;
}

function PageLoader() {
  return (
    <div style={{ padding: '48px 20px', textAlign: 'center', color: '#475569', fontSize: '14px' }}>
      Chargement de la page…
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <Navbar />
      <Suspense fallback={<PageLoader />}>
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
          <Route path="/participer" element={<ParticiperPage />} />
          <Route path="/a-propos" element={<AProposPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
      <Footer />
    </HashRouter>
  );
}
