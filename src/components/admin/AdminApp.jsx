import React, { useEffect } from 'react';
import { useSiteData } from '../../context/SiteDataContext.jsx';
import { Loader } from '../ui/Loader.jsx';
import { ToastProvider } from './toast.jsx';
import { AdminLogin } from './AdminLogin.jsx';
import { AdminPanel } from './AdminPanel.jsx';

export default function AdminApp() {
  const { authReady, isAdmin } = useSiteData();

  // Halaman admin tidak perlu muncul di mesin pencari.
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Admin';
    const robots = document.createElement('meta');
    robots.name = 'robots';
    robots.content = 'noindex, nofollow';
    document.head.appendChild(robots);
    return () => {
      document.title = previousTitle;
      robots.remove();
    };
  }, []);

  if (!authReady) return <Loader />;

  return <ToastProvider>{isAdmin ? <AdminPanel /> : <AdminLogin />}</ToastProvider>;
}
