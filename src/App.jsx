import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext.jsx';
import { Layout } from './components/Layout.jsx';
import { RouteErrorBoundary } from './components/RouteErrorBoundary.jsx';
import { RouteMetaManager } from './components/RouteMetaManager.jsx';
import { HomePage } from './pages/HomePage.jsx';

// Keep HomePage eager for instant frame-1 Kannada headline & linen backdrop;
// OverlandHeroScene inside HomePage and all secondary routes are lazy-loaded.
const RoadToLondonPage = lazy(() =>
  import('./pages/RoadToLondonPage.jsx').then((mod) => ({ default: mod.RoadToLondonPage }))
);
const StoriesPage = lazy(() =>
  import('./pages/StoriesPage.jsx').then((mod) => ({ default: mod.StoriesPage }))
);
const StoryDetailPage = lazy(() =>
  import('./pages/StoryDetailPage.jsx').then((mod) => ({ default: mod.StoryDetailPage }))
);
const BookDetailPage = lazy(() =>
  import('./pages/BookDetailPage.jsx').then((mod) => ({ default: mod.BookDetailPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage.jsx').then((mod) => ({ default: mod.AboutPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage.jsx').then((mod) => ({ default: mod.ContactPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage.jsx').then((mod) => ({ default: mod.NotFoundPage }))
);

function RouteLoadingFallback() {
  const { ui } = useApp();
  return (
    <div className="route-fallback" role="status" aria-live="polite">
      <span>{ui.common.loading}</span>
    </div>
  );
}

/**
 * Legacy static-site query URL adapter (`detail.html?type=story&id=Story-01`, etc.).
 */
function LegacyDetailRedirect() {
  const { search } = useLocation();
  const params = new URLSearchParams(search);
  const type = String(params.get('type') || '').toLowerCase();
  const rawId = String(params.get('id') || '').trim();

  if (type === 'story') {
    const idMap = {
      'story-01': 'Story-01',
      'story-02': 'Story-02',
      'story-03': 'Story-03',
      'rain-memories': 'Story-01',
    };
    const resolved = idMap[rawId.toLowerCase()] || rawId;
    return <Navigate to={resolved ? `/stories/${resolved}` : '/stories'} replace />;
  }
  if (type === 'book') {
    if (!rawId || rawId === 'first-travelogue' || rawId === 'road-to-london') {
      return <Navigate to="/road-to-london" replace />;
    }
    return <Navigate to={`/books/${rawId}`} replace />;
  }
  if (type === 'interview') {
    return <Navigate to="/stories?tab=watch-listen#interviews" replace />;
  }
  if (type === 'audio' || type === 'audiobook') {
    return <Navigate to="/stories?tab=watch-listen#audiobooks" replace />;
  }
  return <Navigate to="/stories" replace />;
}

function AppRoutes() {
  const { pathname } = useLocation();
  return (
    <>
      <RouteMetaManager />
      <Layout>
        <RouteErrorBoundary resetKey={pathname}>
          <Suspense fallback={<RouteLoadingFallback />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/index.html" element={<Navigate to="/" replace />} />
              <Route path="/road-to-london" element={<RoadToLondonPage />} />
              <Route path="/stories" element={<StoriesPage />} />
              <Route path="/stories.html" element={<Navigate to="/stories" replace />} />
              <Route path="/stories/rain-memories" element={<Navigate to="/stories/Story-01" replace />} />
              <Route path="/stories/:id" element={<StoryDetailPage />} />
              <Route path="/detail.html" element={<LegacyDetailRedirect />} />
              <Route path="/books" element={<Navigate to="/stories?tab=books" replace />} />
              <Route path="/library.html" element={<Navigate to="/stories?tab=books" replace />} />
              <Route path="/books/:id" element={<BookDetailPage />} />
              <Route path="/watch-listen" element={<Navigate to="/stories?tab=watch-listen" replace />} />
              <Route path="/interviews" element={<Navigate to="/stories?tab=watch-listen#interviews" replace />} />
              <Route path="/interviews.html" element={<Navigate to="/stories?tab=watch-listen#interviews" replace />} />
              <Route path="/audiobooks" element={<Navigate to="/stories?tab=watch-listen#audiobooks" replace />} />
              <Route path="/audiobooks.html" element={<Navigate to="/stories?tab=watch-listen#audiobooks" replace />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/about.html" element={<Navigate to="/about" replace />} />
              <Route path="/author" element={<Navigate to="/about" replace />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/contact.html" element={<Navigate to="/contact" replace />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </RouteErrorBoundary>
      </Layout>
    </>
  );
}

const rawBase = import.meta.env.BASE_URL || '/';
const routerBasename = rawBase === '/' ? '/' : rawBase.replace(/\/+$/, '');

export function App() {
  return (
    <AppProvider>
      <BrowserRouter basename={routerBasename}>
        <AppRoutes />
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
