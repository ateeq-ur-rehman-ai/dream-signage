import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { getNavMetadata, VALID_ROUTES } from './data/navigation';
import { AboutPage } from './pages/AboutPage';
import { ClientsPage } from './pages/ClientsPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { OrderPage } from './pages/OrderPage';
import { ServicesPage } from './pages/ServicesPage';
import { WorkPage } from './pages/WorkPage';
import type { PageRoute, WorkCategoryId } from './types';

function resolvePath(pathname: string): PageRoute {
  const normalized = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  if (VALID_ROUTES.includes(normalized as PageRoute)) {
    return normalized as PageRoute;
  }
  return '/';
}

function getQueryParam(search: string, key: string): string | null {
  return new URLSearchParams(search).get(key);
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<PageRoute>(() =>
    resolvePath(window.location.pathname)
  );
  const [currentSearch, setCurrentSearch] = useState<string>(
    () => window.location.search
  );

  const navigate = useCallback((path: PageRoute, query = '') => {
    const targetUrl = query ? `${path}${query}` : path;
    if (
      window.location.pathname !== path ||
      window.location.search !== query
    ) {
      window.history.pushState({}, '', targetUrl);
    }
    setCurrentPath(path);
    setCurrentSearch(query);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(resolvePath(window.location.pathname));
      setCurrentSearch(window.location.search);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const meta = getNavMetadata(currentPath);
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
    const ogTitleTag = document.querySelector('meta[property="og:title"]');
    if (ogTitleTag) {
      ogTitleTag.setAttribute('content', meta.title);
    }
    const ogDescTag = document.querySelector('meta[property="og:description"]');
    if (ogDescTag) {
      ogDescTag.setAttribute('content', meta.description);
    }
  }, [currentPath]);

  const initialWorkCategory = (getQueryParam(currentSearch, 'category') ||
    'all') as WorkCategoryId;
  const initialOrderType = getQueryParam(currentSearch, 'type');

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#202124] text-[#F5F3EF]">
        <Navbar currentPath={currentPath} onNavigate={(path) => navigate(path)} />

        <main className="flex-1">
          {currentPath === '/' && (
            <HomePage onNavigate={(path, query) => navigate(path, query)} />
          )}
          {currentPath === '/about' && (
            <AboutPage onNavigate={(path) => navigate(path)} />
          )}
          {currentPath === '/services' && (
            <ServicesPage onNavigate={(path, query) => navigate(path, query)} />
          )}
          {currentPath === '/work' && (
            <WorkPage
              initialCategory={initialWorkCategory}
              onNavigate={(path, query) => navigate(path, query)}
            />
          )}
          {currentPath === '/clients' && (
            <ClientsPage onNavigate={(path) => navigate(path)} />
          )}
          {currentPath === '/order' && (
            <OrderPage
              initialType={initialOrderType}
              onNavigate={(path) => navigate(path)}
            />
          )}
          {currentPath === '/contact' && (
            <ContactPage onNavigate={(path) => navigate(path)} />
          )}
        </main>

        <Footer currentPath={currentPath} onNavigate={(path) => navigate(path)} />
      </div>
    </MotionConfig>
  );
}
