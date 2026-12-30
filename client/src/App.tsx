import { lazy, Suspense, useMemo, useState, type ComponentType } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useTheme } from './hooks/useTheme';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { RouteErrorBoundary } from './components/common/RouteErrorBoundary';
import { Home } from './pages/Home';

export type RouteModuleLoader = () => Promise<{ default: ComponentType }>;

export interface RouteLoaderMap {
  ServicesDirectory: RouteModuleLoader;
  ServiceWorkspace: RouteModuleLoader;
  PrepStudio: RouteModuleLoader;
  ApplicationRescue: RouteModuleLoader;
  NotFound: RouteModuleLoader;
}

const DEFAULT_LOADERS: RouteLoaderMap = {
  ServicesDirectory: () =>
    import('./pages/ServicesDirectory').then((m) => ({ default: m.ServicesDirectory })),
  ServiceWorkspace: () =>
    import('./pages/ServiceWorkspace').then((m) => ({ default: m.ServiceWorkspace })),
  PrepStudio: () => import('./pages/PrepStudio').then((m) => ({ default: m.PrepStudio })),
  ApplicationRescue: () =>
    import('./pages/ApplicationRescue').then((m) => ({ default: m.ApplicationRescue })),
  NotFound: () => import('./pages/NotFound').then((m) => ({ default: m.NotFound })),
};

function createLazyRoutes(overrides?: Partial<RouteLoaderMap>) {
  return {
    ServicesDirectory: lazy(overrides?.ServicesDirectory ?? DEFAULT_LOADERS.ServicesDirectory),
    ServiceWorkspace: lazy(overrides?.ServiceWorkspace ?? DEFAULT_LOADERS.ServiceWorkspace),
    PrepStudio: lazy(overrides?.PrepStudio ?? DEFAULT_LOADERS.PrepStudio),
    ApplicationRescue: lazy(overrides?.ApplicationRescue ?? DEFAULT_LOADERS.ApplicationRescue),
    NotFound: lazy(overrides?.NotFound ?? DEFAULT_LOADERS.NotFound),
  };
}

export interface RouteImporters {
  ServicesDirectory?: ComponentType;
  ServiceWorkspace?: ComponentType;
  PrepStudio?: ComponentType;
  ApplicationRescue?: ComponentType;
  NotFound?: ComponentType;
}

function RouteFallback() {
  const { t } = useTranslation();
  return (
    <div
      className="max-w-[1180px] mx-auto px-4 sm:px-6 py-14"
      role="status"
      aria-busy="true"
      aria-live="polite"
    >
      <span className="sr-only">{t('routeError.loadingPage')}</span>
      <div className="h-44 rounded-[16px] bg-[var(--bg-surface)] tactile-border animate-pulse" />
    </div>
  );
}

export function AppShell({
  customRoutes,
  lazyLoaders,
}: {
  customRoutes?: RouteImporters;
  lazyLoaders?: Partial<RouteLoaderMap>;
}) {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const [retryNonce, setRetryNonce] = useState(0);

  // Recreate React.lazy wrappers on retryNonce change so rejected import promises genuinely re-attempt
  const lazyRoutes = useMemo(() => {
    void retryNonce;
    return createLazyRoutes(lazyLoaders);
  }, [retryNonce, lazyLoaders]);

  const ServicesDirectoryPage = customRoutes?.ServicesDirectory ?? lazyRoutes.ServicesDirectory;
  const ServiceWorkspacePage = customRoutes?.ServiceWorkspace ?? lazyRoutes.ServiceWorkspace;
  const PrepStudioPage = customRoutes?.PrepStudio ?? lazyRoutes.PrepStudio;
  const ApplicationRescuePage = customRoutes?.ApplicationRescue ?? lazyRoutes.ApplicationRescue;
  const NotFoundPage = customRoutes?.NotFound ?? lazyRoutes.NotFound;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <RouteErrorBoundary
          resetKey={`${location.pathname}${location.search}`}
          onRetry={() => setRetryNonce((n) => n + 1)}
        >
          <Suspense fallback={<RouteFallback />}>
            <Routes key={retryNonce}>
              <Route path="/" element={<Home />} />
              <Route path="/services" element={<ServicesDirectoryPage />} />
              <Route path="/service/:slug" element={<ServiceWorkspacePage />} />
              <Route path="/prep-studio" element={<PrepStudioPage />} />
              <Route path="/rescue" element={<ApplicationRescuePage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </RouteErrorBoundary>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
