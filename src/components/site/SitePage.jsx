import React, { useCallback } from 'react';
import { useSiteData } from '../../context/SiteDataContext.jsx';
import { useDocumentMeta } from '../../hooks/useDocumentMeta.js';
import { useAdminKeyword } from '../../hooks/useHiddenAdminTrigger.js';
import { navigate } from '../../lib/nav.js';
import { Loader } from '../ui/Loader.jsx';
import { SmoothScroll } from './SmoothScroll.jsx';
import { ScrollProgress } from './ScrollProgress.jsx';
import { Navbar } from './Navbar.jsx';
import { Hero } from './Hero.jsx';
import { About } from './About.jsx';
import { Skills } from './Skills.jsx';
import { Projects } from './Projects.jsx';
import { Education } from './Education.jsx';
import { Experience } from './Experience.jsx';
import { Contact } from './Contact.jsx';
import { Footer } from './Footer.jsx';

export default function SitePage() {
  const { data, status } = useSiteData();
  useDocumentMeta(data.meta);
  useAdminKeyword(useCallback(() => navigate('/admin'), []));

  if (status === 'loading') return <Loader />;

  return (
    <SmoothScroll>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Education />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
