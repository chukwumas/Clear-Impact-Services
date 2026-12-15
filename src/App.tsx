/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Header from './components/Header';
import Footer from './components/Footer';
import InquiryForm from './components/InquiryForm';
import LiveChat from './components/LiveChat';
import ErrorBoundary from './components/ErrorBoundary';
import PrivacyPreferencesBanner from './components/PrivacyPreferencesBanner';
import { SiteMediaProvider } from './components/SiteMediaContext';
import { PageId, BlogArticle, GalleryItem, TeamMember } from './types';
import { BLOG_ARTICLES, GALLERY_ITEMS, TEAM_MEMBERS } from './data';
import {
  fetchPublicArticles,
  fetchPublicGallery,
  fetchPublicTeam
} from './lib/firestoreStore';

// Modular Views
import HomeView from './views/HomeView';
import AboutView from './views/AboutView';
import ServicesView from './views/ServicesView';
import HospitalityView from './views/HospitalityView';
import EducationView from './views/EducationView';
import AdvisoryView from './views/AdvisoryView';
import ProjectsView from './views/ProjectsView';
import GalleryView from './views/GalleryView';
import BlogView from './views/BlogView';
import ContactView from './views/ContactView';
import AdminView from './views/AdminView';
import LegalView from './views/LegalView';

const PAGE_TO_PATH: Record<PageId, string> = {
  home: '/',
  services: '/services',
  hospitality: '/hospitality',
  education: '/education',
  advisory: '/advisory',
  about: '/about',
  partners: '/partners',
  downloads: '/downloads',
  projects: '/projects',
  gallery: '/gallery',
  blog: '/insights',
  waec: '/waec',
  training: '/training',
  contact: '/contact',
  admin: '/admin',
  privacy: '/privacy',
  terms: '/terms',
  cookies: '/cookies',
  refunds: '/refunds',
  accessibility: '/accessibility'
};

const PAGE_TITLES: Record<PageId, string> = {
  home: 'Clear Impact Services Limited | Education, Corporate Advisory, Youth & Hospitality Tech',
  services: 'Solutions Matrix | Clear Impact Services Limited',
  education: 'Education & Assessment Solutions | Clear Impact Services Limited',
  waec: 'WAEC E-Study & CBT Assessment | Clear Impact Services Limited',
  advisory: 'Corporate Advisory & Training | Clear Impact Services Limited',
  training: 'Executive Training & Capacity Building | Clear Impact Services Limited',
  projects: 'Projects & Youth Development Initiatives | Clear Impact Services Limited',
  hospitality: 'Hospitality Solutions & Smart Locks | Clear Impact Services Limited',
  about: 'About & Team Directory | Clear Impact Services Limited',
  partners: 'Strategic Alliances & Affiliates | Clear Impact Services Limited',
  downloads: 'Resource Library & Programme Briefs | Clear Impact Services Limited',
  gallery: 'Project Gallery | Clear Impact Services Limited',
  blog: 'Insights & Articles | Clear Impact Services Limited',
  contact: 'Contact & Enquiries | Clear Impact Services Limited',
  admin: 'Staff Administration | Clear Impact Services Limited',
  privacy: 'Privacy Policy | Clear Impact Services Limited',
  terms: 'Terms of Use | Clear Impact Services Limited',
  cookies: 'Cookie & Local Storage Policy | Clear Impact Services Limited',
  refunds: 'Engagement, Cancellation & Refund Policy | Clear Impact Services Limited',
  accessibility: 'Accessibility, Security & Copyright | Clear Impact Services Limited'
};

const getPageFromPathname = (pathname: string): PageId => {
  const clean = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  switch (clean) {
    case '/':
      return 'home';
    case '/services':
      return 'services';
    case '/hospitality':
      return 'hospitality';
    case '/education':
      return 'education';
    case '/advisory':
      return 'advisory';
    case '/about':
      return 'about';
    case '/partners':
      return 'partners';
    case '/downloads':
      return 'downloads';
    case '/projects':
      return 'projects';
    case '/gallery':
      return 'gallery';
    case '/insights':
    case '/blog':
      return 'blog';
    case '/waec':
      return 'waec';
    case '/training':
      return 'training';
    case '/contact':
      return 'contact';
    case '/admin':
      return 'admin';
    case '/privacy':
    case '/privacy-policy':
      return 'privacy';
    case '/terms':
    case '/terms-of-use':
      return 'terms';
    case '/cookies':
    case '/cookie-policy':
      return 'cookies';
    case '/refunds':
    case '/refund-policy':
      return 'refunds';
    case '/accessibility':
    case '/security':
      return 'accessibility';
    default:
      return 'home';
  }
};

function resolveInitialPage(): PageId {
  if (typeof window === 'undefined') return 'home';

  // Restore deep links redirected via public/404.html on GitHub Pages (/?p=/admin)
  const params = new URLSearchParams(window.location.search);
  const redirectedPath = params.get('p');
  if (redirectedPath && redirectedPath.startsWith('/')) {
    const cleanTarget = redirectedPath.split('?')[0];
    window.history.replaceState(null, '', cleanTarget + window.location.hash);
    return getPageFromPathname(cleanTarget);
  }

  return getPageFromPathname(window.location.pathname);
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(resolveInitialPage);
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState('');
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>(GALLERY_ITEMS);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(TEAM_MEMBERS);
  const [articles, setArticles] = useState<BlogArticle[]>(BLOG_ARTICLES);

  // Ensure light editorial root class state
  useEffect(() => {
    document.documentElement.classList.remove('dark');
    localStorage.removeItem('clear_impact_theme');
  }, []);

  // Dynamically update page title (WCAG 2.4.2) and apply noindex,nofollow on /admin
  useEffect(() => {
    document.title = PAGE_TITLES[activePage] || PAGE_TITLES.home;

    const metaId = 'cisl-dynamic-robots';
    const existing = document.getElementById(metaId);
    if (activePage === 'admin') {
      if (!existing) {
        const meta = document.createElement('meta');
        meta.id = metaId;
        meta.name = 'robots';
        meta.content = 'noindex, nofollow';
        document.head.appendChild(meta);
      }
    } else if (existing) {
      existing.remove();
    }
  }, [activePage]);

  // Synchronize URL pathname on browser Back/Forward
  useEffect(() => {
    const handlePopState = () => {
      setActivePage(getPageFromPathname(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateToPage = useCallback((page: PageId) => {
    setActivePage(page);
    const targetPath = PAGE_TO_PATH[page] || '/';
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ page }, '', targetPath);
    }
  }, []);

  // Load shared public CMS content from Firebase Firestore (graceful fallback to baseline data)
  const loadCloudContent = useCallback(async () => {
    const [teamRes, galleryRes, articlesRes] = await Promise.all([
      fetchPublicTeam(),
      fetchPublicGallery(),
      fetchPublicArticles()
    ]);
    setTeamMembers(teamRes.items);
    setGalleryItems(galleryRes.items);
    setArticles(articlesRes.items);
  }, []);

  useEffect(() => {
    loadCloudContent();
    const handleUpdated = () => {
      loadCloudContent();
    };
    window.addEventListener('cisl-content-updated', handleUpdated);
    return () => window.removeEventListener('cisl-content-updated', handleUpdated);
  }, [loadCloudContent]);

  // Scroll to top on page switches
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [activePage]);

  const openInquiryPortal = (service: string = '') => {
    setPreselectedService(service);
    setIsInquiryOpen(true);
  };

  const renderActiveView = () => {
    switch (activePage) {
      case 'home':
        return (
          <HomeView
            setActivePage={navigateToPage}
            onOpenInquiry={openInquiryPortal}
            galleryItems={galleryItems}
            articles={articles}
          />
        );
      case 'hospitality':
        return (
          <HospitalityView
            onOpenInquiry={openInquiryPortal}
            setActivePage={navigateToPage}
          />
        );
      case 'education':
      case 'waec':
        return (
          <EducationView
            onOpenInquiry={openInquiryPortal}
            setActivePage={navigateToPage}
          />
        );
      case 'advisory':
      case 'training':
        return (
          <AdvisoryView
            onOpenInquiry={openInquiryPortal}
            setActivePage={navigateToPage}
          />
        );
      case 'services':
        return (
          <ServicesView
            onOpenInquiry={openInquiryPortal}
            setActivePage={navigateToPage}
          />
        );
      case 'projects':
        return (
          <ProjectsView
            onOpenInquiry={openInquiryPortal}
            setActivePage={navigateToPage}
          />
        );
      case 'about':
        return (
          <AboutView
            initialTab="profile"
            galleryItems={galleryItems}
            teamMembers={teamMembers}
            setActivePage={navigateToPage}
            onOpenInquiry={openInquiryPortal}
          />
        );
      case 'partners':
        return (
          <AboutView
            initialTab="partners"
            galleryItems={galleryItems}
            teamMembers={teamMembers}
            setActivePage={navigateToPage}
            onOpenInquiry={openInquiryPortal}
          />
        );
      case 'downloads':
        return (
          <AboutView
            initialTab="downloads"
            galleryItems={galleryItems}
            teamMembers={teamMembers}
            setActivePage={navigateToPage}
            onOpenInquiry={openInquiryPortal}
          />
        );
      case 'gallery':
        return <GalleryView galleryItems={galleryItems} />;
      case 'blog':
        return <BlogView articles={articles} />;
      case 'contact':
        return <ContactView setActivePage={navigateToPage} />;
      case 'admin':
        return <AdminView setActivePage={navigateToPage} />;
      case 'privacy':
      case 'terms':
      case 'cookies':
      case 'refunds':
      case 'accessibility':
        return <LegalView activeTab={activePage} setActivePage={navigateToPage} />;
      default:
        return (
          <HomeView
            setActivePage={navigateToPage}
            onOpenInquiry={openInquiryPortal}
            galleryItems={galleryItems}
            articles={articles}
          />
        );
    }
  };

  return (
    <ErrorBoundary>
      <SiteMediaProvider activePage={activePage} setActivePage={navigateToPage}>
        <div className="min-h-screen bg-[#FAF8F4] text-[#0B2545] flex flex-col justify-between font-sans selection:bg-[#C23B22]/20 selection:text-[#0B2545]">
        {/* WCAG 2.4.1 Skip to Main Content Link */}
        <a
          href="#app-main-stage"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-[#0B2545] focus:text-white focus:px-4 focus:py-2.5 focus:rounded-md focus:text-sm focus:font-semibold focus:shadow-lg"
        >
          Skip to main content
        </a>

        {/* Sticky Header Navigation Component */}
        <Header
          activePage={activePage}
          setActivePage={navigateToPage}
          onOpenInquiry={openInquiryPortal}
        />

        {/* Main Stage Area */}
        <main id="app-main-stage" tabIndex={-1} className="flex-grow overflow-x-hidden focus:outline-none">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePage}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
            >
              {renderActiveView()}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Corporate Footer */}
        <Footer
          setActivePage={navigateToPage}
          onOpenInquiry={openInquiryPortal}
        />

        {/* Modal Intake Component */}
        <InquiryForm
          isOpen={isInquiryOpen}
          onClose={() => setIsInquiryOpen(false)}
          initialService={preselectedService}
          setActivePage={navigateToPage}
        />

        {/* Global Interactive AI Advisory Desk (respects Privacy Preferences) */}
        <LiveChat setActivePage={navigateToPage} />

        {/* Non-blocking Privacy Preferences Notice & Drawer */}
        <PrivacyPreferencesBanner setActivePage={navigateToPage} />
        </div>
      </SiteMediaProvider>
    </ErrorBoundary>
  );
}
