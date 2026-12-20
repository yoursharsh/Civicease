import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { useTheme } from './hooks/useTheme';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Home } from './pages/Home';

const ServicesDirectory = lazy(() =>
  import('./pages/ServicesDirectory').then((m) => ({ default: m.ServicesDirectory })),
);
const ServiceWorkspace = lazy(() =>
  import('./pages/ServiceWorkspace').then((m) => ({ default: m.ServiceWorkspace })),
);
const PrepStudio = lazy(() =>
  import('./pages/PrepStudio').then((m) => ({ default: m.PrepStudio })),
);
const ApplicationRescue = lazy(() =>
  import('./pages/ApplicationRescue').then((m) => ({ default: m.ApplicationRescue })),
);
const NotFound = lazy(() =>
  import('./pages/NotFound').then((m) => ({ default: m.NotFound })),
);

function RouteFallback() {
  return (
    <div className="max-w-[1180px] mx-auto px-4 sm:px-6 py-14" aria-busy="true">
      <div className="h-44 rounded-[20px] bg-[var(--bg-surface)] tactile-border animate-pulse" />
    </div>
  );
}

function AppShell() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main className="flex-1">
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<ServicesDirectory />} />
            <Route path="/service/:slug" element={<ServiceWorkspace />} />
            <Route path="/prep-studio" element={<PrepStudio />} />
            <Route path="/rescue" element={<ApplicationRescue />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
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
