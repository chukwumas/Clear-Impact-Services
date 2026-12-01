/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronDown, ArrowRight, MessageSquare } from 'lucide-react';
import { PageId } from '../types';
import { CONTACT_INFO } from '../data';
import { CislLogo } from './PartnerLogos';

interface HeaderProps {
  activePage: PageId;
  setActivePage: (page: PageId) => void;
  onOpenInquiry: (service?: string) => void;
}

const SERVICE_MODULES: { id: PageId; label: string; summary: string }[] = [
  {
    id: 'education',
    label: 'Education & Assessment',
    summary: 'WAEC E-Study, CBT centres, STEM, IELTS & Cambridge TKT'
  },
  {
    id: 'advisory',
    label: 'Corporate Advisory',
    summary: 'Consulting, public sector training, cybersecurity & branding'
  },
  {
    id: 'projects',
    label: 'Youth Development & Initiatives',
    summary: 'Teen Talent Arena, student enterprise showcases & mentorship'
  },
  {
    id: 'hospitality',
    label: 'Hospitality Solutions',
    summary: 'Smart door locks, PMS software, setup & staff training'
  }
];

export default function Header({ activePage, setActivePage, onOpenInquiry }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const servicesMenuRef = useRef<HTMLDivElement>(null);

  const isServicesActive =
    activePage === 'services' ||
    activePage === 'hospitality' ||
    activePage === 'education' ||
    activePage === 'advisory' ||
    activePage === 'waec' ||
    activePage === 'training';

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (servicesMenuRef.current && !servicesMenuRef.current.contains(event.target as Node)) {
        setIsServicesOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsServicesOpen(false);
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const navigate = (page: PageId) => {
    setActivePage(page);
    setIsServicesOpen(false);
    setIsMobileMenuOpen(false);
  };

  const primaryLinks: { id: PageId; label: string; isActiveCheck?: (p: PageId) => boolean }[] = [
    {
      id: 'about',
      label: 'About & Alliances',
      isActiveCheck: (p) => p === 'about' || p === 'partners' || p === 'downloads'
    },
    { id: 'projects', label: 'Projects' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'blog', label: 'Insights' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAF8F4] border-b border-[#E4DDD1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Clickable Home Logo + Company Name */}
        <button
          type="button"
          onClick={() => navigate('home')}
          className="flex items-center gap-3 text-left cursor-pointer group py-1 pr-2 rounded-md"
          aria-label="Clear Impact Services Limited Home"
        >
          <CislLogo className="h-8 sm:h-9 shrink-0" />
          <div className="h-7 w-px bg-[#D7CFC2]" />
          <div className="flex flex-col">
            <span className="font-display font-bold text-sm tracking-tight text-[#0B2545] group-hover:text-[#EF5A3F] transition-colors leading-none">
              Clear Impact Services
            </span>
            <span className="font-mono text-[10px] tracking-widest uppercase text-[#4A5A70] mt-1 leading-none">
              CISL Africa
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary Navigation">
          {/* Services Accessible Dropdown */}
          <div
            ref={servicesMenuRef}
            className="relative"
            onMouseEnter={() => setIsServicesOpen(true)}
            onMouseLeave={() => setIsServicesOpen(false)}
          >
            <button
              type="button"
              id="nav-item-services"
              aria-expanded={isServicesOpen}
              aria-haspopup="menu"
              onClick={() => setIsServicesOpen((prev) => !prev)}
              className={`px-3.5 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-1 cursor-pointer ${
                isServicesActive
                  ? 'text-[#0B2545] font-semibold bg-[#EFE9DD]'
                  : 'text-[#334660] hover:text-[#0B2545] hover:bg-[#F2EDE4]'
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${isServicesOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {isServicesOpen && (
              <div
                role="menu"
                aria-label="Service Modules"
                className="absolute left-0 top-full pt-2 w-80 z-50"
              >
                <div className="bg-white border border-[#E4DDD1] rounded-lg shadow-lg p-2 space-y-1">
                  {SERVICE_MODULES.map((mod) => {
                    const active = activePage === mod.id;
                    return (
                      <button
                        key={mod.id}
                        type="button"
                        role="menuitem"
                        onClick={() => navigate(mod.id)}
                        className={`w-full text-left px-3.5 py-2.5 rounded-md transition-colors cursor-pointer block ${
                          active
                            ? 'bg-[#FAF8F4] text-[#EF5A3F]'
                            : 'hover:bg-[#FAF8F4] text-[#0B2545]'
                        }`}
                      >
                        <div className="text-sm font-semibold flex items-center justify-between">
                          <span>{mod.label}</span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#EF5A3F]" />
                        </div>
                        <p className="text-xs text-[#4A5A70] mt-0.5 leading-snug">
                          {mod.summary}
                        </p>
                      </button>
                    );
                  })}

                  <div className="pt-1.5 mt-1.5 border-t border-[#EEE8DE]">
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => navigate('services')}
                      className="w-full text-left px-3.5 py-2 rounded-md text-xs font-semibold uppercase tracking-wider text-[#4A5A70] hover:text-[#0B2545] hover:bg-[#FAF8F4] transition-colors cursor-pointer flex items-center justify-between"
                    >
                      <span>View Full Solutions Matrix</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {primaryLinks.map((link) => {
            const isActive = link.isActiveCheck ? link.isActiveCheck(activePage) : activePage === link.id;
            return (
              <button
                key={link.id}
                type="button"
                id={`nav-item-${link.id}`}
                onClick={() => navigate(link.id)}
                className={`px-3.5 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#0B2545] font-semibold bg-[#EFE9DD]'
                    : 'text-[#334660] hover:text-[#0B2545] hover:bg-[#F2EDE4]'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Primary Enquiry CTA + Mobile Trigger */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onOpenInquiry('')}
            className="hidden sm:inline-flex items-center gap-2 bg-[#EF5A3F] hover:bg-[#D9482E] text-white text-sm font-semibold px-4 py-2.5 rounded-md transition-colors cursor-pointer"
          >
            <span>Make an enquiry</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-md border border-[#D7CFC2] bg-white text-[#0B2545] cursor-pointer"
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[#FAF8F4] border-t border-[#E4DDD1] px-4 py-5 space-y-4">
          <div className="space-y-1">
            <div className="px-2 pb-1 text-[11px] font-mono uppercase tracking-wider text-[#4A5A70]">
              Services
            </div>
            {SERVICE_MODULES.map((mod) => (
              <button
                key={mod.id}
                type="button"
                onClick={() => navigate(mod.id)}
                className={`w-full text-left px-3 py-2.5 rounded-md text-sm font-medium transition-colors cursor-pointer flex items-center justify-between ${
                  activePage === mod.id
                    ? 'bg-[#0B2545] text-white'
                    : 'text-[#0B2545] hover:bg-[#EFE9DD]'
                }`}
              >
                <span>{mod.label}</span>
                <ArrowRight className="w-4 h-4 opacity-75" />
              </button>
            ))}
            <button
              type="button"
              onClick={() => navigate('services')}
              className={`w-full text-left px-3 py-2 rounded-md text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                activePage === 'services' ? 'bg-[#0B2545] text-white' : 'text-[#4A5A70] hover:bg-[#EFE9DD]'
              }`}
            >
              All Solutions Matrix
            </button>
          </div>

          <div className="border-t border-[#E4DDD1] pt-3 space-y-1">
            {primaryLinks.map((link) => {
              const isActive = link.isActiveCheck ? link.isActiveCheck(activePage) : activePage === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => navigate(link.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                    isActive ? 'bg-[#0B2545] text-white' : 'text-[#0B2545] hover:bg-[#EFE9DD]'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </div>

          <div className="border-t border-[#E4DDD1] pt-3 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenInquiry('');
              }}
              className="w-full bg-[#EF5A3F] hover:bg-[#D9482E] text-white text-sm font-semibold py-3 rounded-md transition-colors cursor-pointer"
            >
              Make an enquiry
            </button>
            <a
              href={CONTACT_INFO.socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full border border-[#0B2545] text-[#0B2545] text-sm font-semibold py-2.5 rounded-md transition-colors flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4 text-[#087A55]" />
              <span>WhatsApp Advisory Desk</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
