import React, { Suspense, lazy, useEffect, useState } from 'react';
import { SiteDataProvider } from './context/SiteDataContext.jsx';
import SitePage from './components/site/SitePage.jsx';
import { Loader } from './components/ui/Loader.jsx';

// Panel admin dimuat terpisah, jadi pengunjung biasa tidak mengunduh kodenya.
const AdminApp = lazy(() => import('./components/admin/AdminApp.jsx'));

function usePathname() {
  const [path, setPath] = useState(window.location.pathname);
  useEffect(() => {
    const onChange = () => setPath(window.location.pathname);
    window.addEventListener('popstate', onChange);
    return () => window.removeEventListener('popstate', onChange);
  }, []);
  return path;
}

export default function App() {
  const path = usePathname();
  const isAdminRoute = path.replace(/\/+$/, '') === '/admin';

  return (
    <SiteDataProvider>
      {isAdminRoute ? (
        <Suspense fallback={<Loader />}>
          <AdminApp />
        </Suspense>
      ) : (
        <SitePage />
      )}
    </SiteDataProvider>
  );
}
