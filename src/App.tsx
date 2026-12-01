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
import { PageId } from './types';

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
import { getStoredArticles, getStoredPortfolio, getStoredTeamMembers } from './utils/contentStore';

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
  admin: '/admin'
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
    default:
      return 'home';
  }
};

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() =>
    typeof window !== 'undefined' ? getPageFromPathname(window.location.pathname) : 'home'
  );
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState('');
  const [galleryItems, setGalleryItems] = useState(() => getStoredPortfolio());
  const [teamMembers, setTeamMembers] = useState(() => getStoredTeamMembers());
  const [articles, setArticles] = useState(() => getStoredArticles());

  // Ensure light editorial root class state
  useEffect(() => {
    document.documentElement.classList.remove('dark');
    localStorage.removeItem('clear_impact_theme');
  }, []);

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

  // Keep Gallery, Team Directory, and News state synchronized across views
  useEffect(() => {
    const syncContent = () => {
      setGalleryItems(getStoredPortfolio());
      setTeamMembers(getStoredTeamMembers());
      setArticles(getStoredArticles());
    };
    window.addEventListener('cisl-content-updated', syncContent);
    return () => window.removeEventListener('cisl-content-updated', syncContent);
  }, []);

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
          />
        );
      case 'partners':
        return (
          <AboutView
            initialTab="partners"
            galleryItems={galleryItems}
            teamMembers={teamMembers}
          />
        );
      case 'downloads':
        return (
          <AboutView
            initialTab="downloads"
            galleryItems={galleryItems}
            teamMembers={teamMembers}
          />
        );
      case 'gallery':
        return <GalleryView galleryItems={galleryItems} />;
      case 'blog':
        return <BlogView articles={articles} />;
      case 'contact':
        return <ContactView />;
      case 'admin':
        return <AdminView setActivePage={navigateToPage} />;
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
    <div className="min-h-screen bg-[#FAF8F4] text-[#0B2545] flex flex-col justify-between font-sans selection:bg-[#EF5A3F]/20 selection:text-[#0B2545]">
      {/* Sticky Header Navigation Component */}
      <Header
        activePage={activePage}
        setActivePage={navigateToPage}
        onOpenInquiry={openInquiryPortal}
      />

      {/* Main Stage Area */}
      <main id="app-main-stage" className="flex-grow overflow-x-hidden">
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
      />

      {/* Global Interactive Live Support Advisor Desk */}
      <LiveChat />
    </div>
  );
}
