import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import CityPage from './pages/CityPage';
import ServicePage from './pages/ServicePage';
import GuidePage from './pages/GuidePage';
import GuidesIndex from './pages/GuidesIndex';
import StaticPage from './pages/StaticPage';
import Seo from './components/Seo';
import { guides } from './data/guides';
import { staticPages } from './data/staticPages';
import { servicePages } from './data/servicePages';
import Navbar from './components/Navbar';
import ScrollToTop from './components/ScrollToTop';
import ProtectedRoute from './components/admin/ProtectedRoute';

// Kept out of the main bundle: irrelevant to public/SEO traffic and only needed behind login.
const AdminLogin = lazy(() => import('./pages/admin/AdminLogin'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));

function PublicSite() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-50 text-slate-900 antialiased">
      <Navbar />
      <Home />
      <ScrollToTop />
    </div>
  );
}

function AdminFallback() {
  return <div className="flex min-h-screen items-center justify-center bg-slate-50 text-sm text-slate-400">Loading&hellip;</div>;
}

export default function App() {
  return (
    <>
    <Seo />
    <Routes>
      <Route path="/" element={<PublicSite />} />
      <Route path="/cash-for-cars/:city" element={<CityPage />} />
      <Route path="/guides" element={<GuidesIndex />} />
      {guides.map((g) => (
        <Route key={g.slug} path={`/guides/${g.slug}`} element={<GuidePage slug={g.slug} />} />
      ))}
      {staticPages.map((p) => (
        <Route key={p.slug} path={`/${p.slug}`} element={<StaticPage slug={p.slug} />} />
      ))}
      {servicePages.map((service) => (
        <Route key={service.slug} path={`/${service.slug}`} element={<ServicePage slug={service.slug} />} />
      ))}
      <Route
        path="/admin/login"
        element={
          <Suspense fallback={<AdminFallback />}>
            <AdminLogin />
          </Suspense>
        }
      />
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <Suspense fallback={<AdminFallback />}>
              <AdminDashboard />
            </Suspense>
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
    </>
  );
}
