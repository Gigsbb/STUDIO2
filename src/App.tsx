import React, { useState, useEffect, Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { CmsProvider } from './cms/CmsContext';
import { LanguageProvider } from './i18n/LanguageContext';
import { BookingProvider } from './context/BookingContext';
import { MenuOverlay } from './components/MenuOverlay';
import { BookingModal } from './components/BookingModal';
import { FloatingContactDock } from './components/FloatingContactDock';
import { HomePage } from './pages/HomePage';

const PhotographyPage = lazy(() =>
  import('./pages/PhotographyPage').then((m) => ({ default: m.PhotographyPage }))
);
const ProductCampaignPage = lazy(() =>
  import('./pages/ProductCampaignPage').then((m) => ({ default: m.ProductCampaignPage }))
);
const VideoCreatorPage = lazy(() =>
  import('./pages/VideoCreatorPage').then((m) => ({ default: m.VideoCreatorPage }))
);
const IrisProjectPage = lazy(() =>
  import('./pages/IrisProjectPage').then((m) => ({ default: m.IrisProjectPage }))
);
const IllustratorPage = lazy(() =>
  import('./pages/IllustratorPage').then((m) => ({ default: m.IllustratorPage }))
);
const GraphicDesignerPage = lazy(() =>
  import('./pages/GraphicDesignerPage').then((m) => ({ default: m.GraphicDesignerPage }))
);
const PostsPage = lazy(() =>
  import('./pages/PostsPage').then((m) => ({ default: m.PostsPage }))
);
const AdminPage = lazy(() =>
  import('./pages/AdminPage').then((m) => ({ default: m.AdminPage }))
);

const ScrollToTopOnRoute: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
};

const AppRoutes: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <ScrollToTopOnRoute />
      <Suspense fallback={<div className="min-h-screen bg-black" />}>
        <Routes>
          <Route path="/" element={<HomePage onOpenMenu={() => setMenuOpen(true)} />} />
          <Route path="/fotograf" element={<Navigate to="/fotograf/portret" replace />} />
          <Route
            path="/fotograf/produkt/:slug"
            element={<ProductCampaignPage onOpenMenu={() => setMenuOpen(true)} />}
          />
          <Route
            path="/fotograf/:category"
            element={<PhotographyPage onOpenMenu={() => setMenuOpen(true)} />}
          />
          <Route
            path="/tworca-wideo"
            element={<VideoCreatorPage onOpenMenu={() => setMenuOpen(true)} />}
          />
          <Route
            path="/projekt-zdjecie-oka"
            element={<IrisProjectPage onOpenMenu={() => setMenuOpen(true)} />}
          />
          <Route
            path="/ilustrator"
            element={<IllustratorPage onOpenMenu={() => setMenuOpen(true)} />}
          />
          <Route
            path="/projektant-graficzny"
            element={<GraphicDesignerPage onOpenMenu={() => setMenuOpen(true)} />}
          />
          <Route path="/posts" element={<PostsPage onOpenMenu={() => setMenuOpen(true)} />} />
          <Route path="/p/:slug" element={<PostsPage onOpenMenu={() => setMenuOpen(true)} />} />
          <Route path="/admin" element={<AdminPage />} />
          {/* Legacy .html compatibility redirects */}
          <Route path="/index.html" element={<Navigate to="/" replace />} />
          <Route path="/fotograf-portret.html" element={<Navigate to="/fotograf/portret" replace />} />
          <Route path="/fotograf-reportaz.html" element={<Navigate to="/fotograf/reportaz" replace />} />
          <Route path="/fotograf-lifestyle.html" element={<Navigate to="/fotograf/lifestyle" replace />} />
          <Route path="/fotograf-produkt.html" element={<Navigate to="/fotograf/produkt" replace />} />
          <Route path="/fotograf-wnetrze.html" element={<Navigate to="/fotograf/wnetrza" replace />} />
          <Route path="/fotograf-podroze.html" element={<Navigate to="/fotograf/podroze" replace />} />
          <Route path="/tworca-wideo.html" element={<Navigate to="/tworca-wideo" replace />} />
          <Route path="/projekt-zdjecie-oka.html" element={<Navigate to="/projekt-zdjecie-oka" replace />} />
          <Route path="/ilustrator.html" element={<Navigate to="/ilustrator" replace />} />
          <Route path="/projektant-graficzny.html" element={<Navigate to="/projektant-graficzny" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>

      <MenuOverlay isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
      <BookingModal />
      <FloatingContactDock />
    </>
  );
};

export function App() {
  return (
    <CmsProvider>
      <LanguageProvider>
        <BookingProvider>
          <BrowserRouter>
            <AppRoutes />
          </BrowserRouter>
        </BookingProvider>
      </LanguageProvider>
    </CmsProvider>
  );
}

export default App;
