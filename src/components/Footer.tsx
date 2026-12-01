/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Mail, Phone, MapPin, MessageSquare, ArrowRight, Lock } from 'lucide-react';
import { PageId } from '../types';
import { CONTACT_INFO } from '../data';
import { CislLogo } from './PartnerLogos';

interface FooterProps {
  setActivePage: (page: PageId) => void;
  onOpenInquiry: (service?: string) => void;
}

export default function Footer({ setActivePage, onOpenInquiry }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const navigate = (page: PageId) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="app-footer" className="bg-[#0B2545] text-slate-200 border-t border-[#183862] pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Editorial Contact Strip */}
        <div className="pb-12 mb-12 border-b border-[#1E4373] flex flex-col lg:flex-row lg:items-center justify-between gap-6 text-left">
          <div className="space-y-2 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-widest text-[#EF5A3F] block">
              Start a conversation
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Need support across education systems, corporate training, youth initiatives, or hospitality technology?
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Speak directly with our advisory desk in Port Harcourt for practical scoping, demonstrations, or training schedules.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenInquiry('')}
              className="bg-[#EF5A3F] hover:bg-[#D9482E] text-white text-sm font-semibold px-5 py-3 rounded-md transition-colors cursor-pointer inline-flex items-center gap-2"
            >
              <span>Make an enquiry</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href={CONTACT_INFO.socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-slate-400/50 hover:border-white text-white text-sm font-medium px-5 py-3 rounded-md transition-colors inline-flex items-center gap-2"
            >
              <MessageSquare className="w-4 h-4 text-emerald-400" />
              <span>WhatsApp Desk</span>
            </a>
          </div>
        </div>

        {/* 4-Column Directory */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12 text-left">
          {/* Column 1: Identity */}
          <div className="space-y-4">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="flex items-center gap-3 text-left cursor-pointer group"
              aria-label="Clear Impact Services Limited Home"
            >
              <CislLogo className="h-9 shrink-0" darkForce={true} />
              <div className="h-6 w-px bg-slate-700" />
              <div className="flex flex-col">
                <span className="font-display font-bold text-sm text-white group-hover:text-[#EF5A3F] transition-colors leading-none">
                  Clear Impact Services
                </span>
                <span className="font-mono text-[9px] tracking-widest text-slate-400 uppercase mt-1 leading-none">
                  Limited · Nigeria
                </span>
              </div>
            </button>
            <p className="text-sm text-slate-300 leading-relaxed">
              Practical solutions across educational assessment systems, corporate advisory, youth development, and hospitality technology.
            </p>
            <p className="text-xs italic text-slate-400">
              “Professional Solutions With Lasting Impact”
            </p>
          </div>

          {/* Column 2: Service Modules */}
          <div className="space-y-3">
            <h3 className="font-display font-semibold text-xs uppercase tracking-wider text-slate-300 border-b border-[#1E4373] pb-2">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('education')}
                  className="text-slate-300 hover:text-white transition-colors cursor-pointer text-left"
                >
                  Education &amp; Assessment
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('advisory')}
                  className="text-slate-300 hover:text-white transition-colors cursor-pointer text-left"
                >
                  Corporate Advisory
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('projects')}
                  className="text-slate-300 hover:text-white transition-colors cursor-pointer text-left"
                >
                  Youth Development &amp; Initiatives
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('hospitality')}
                  className="text-slate-300 hover:text-white transition-colors cursor-pointer text-left"
                >
                  Hospitality Solutions
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('services')}
                  className="text-slate-300 hover:text-white transition-colors cursor-pointer text-left"
                >
                  Full Solutions Matrix
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('downloads')}
                  className="text-slate-300 hover:text-white transition-colors cursor-pointer text-left"
                >
                  Resource Library &amp; Guides
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Company & Content */}
          <div className="space-y-3">
            <h3 className="font-display font-semibold text-xs uppercase tracking-wider text-slate-300 border-b border-[#1E4373] pb-2">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('about')}
                  className="text-slate-300 hover:text-white transition-colors cursor-pointer text-left"
                >
                  About & Team Directory
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('partners')}
                  className="text-slate-300 hover:text-white transition-colors cursor-pointer text-left"
                >
                  Alliances & Affiliates
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('projects')}
                  className="text-slate-300 hover:text-white transition-colors cursor-pointer text-left"
                >
                  Selected Projects
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('gallery')}
                  className="text-slate-300 hover:text-white transition-colors cursor-pointer text-left"
                >
                  Project Gallery
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('blog')}
                  className="text-slate-300 hover:text-white transition-colors cursor-pointer text-left"
                >
                  Insights & Articles
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('contact')}
                  className="text-slate-300 hover:text-white transition-colors cursor-pointer text-left"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Verified Office Contact */}
          <div className="space-y-3">
            <h3 className="font-display font-semibold text-xs uppercase tracking-wider text-slate-300 border-b border-[#1E4373] pb-2">
              Headquarters
            </h3>
            <div className="space-y-3 text-sm text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#EF5A3F] shrink-0 mt-1" />
                <span>{CONTACT_INFO.address}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#EF5A3F] shrink-0 mt-1" />
                <div className="flex flex-col space-y-0.5">
                  <a href={`tel:${CONTACT_INFO.phones[0]}`} className="hover:text-white transition-colors">
                    {CONTACT_INFO.phones[0]}
                  </a>
                  <a href={`tel:${CONTACT_INFO.phones[1]}`} className="hover:text-white transition-colors">
                    {CONTACT_INFO.phones[1]}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#EF5A3F] shrink-0" />
                <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-white transition-colors break-all">
                  {CONTACT_INFO.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Admin Access Bar */}
        <div className="pt-6 border-t border-[#1E4373] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <span>
            © {currentYear} Clear Impact Services Limited (CISL Africa). All rights reserved.
          </span>

          <button
            type="button"
            onClick={() => navigate('admin')}
            className="text-slate-400 hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Admin Portal</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
