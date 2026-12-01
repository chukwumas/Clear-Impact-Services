/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  Target,
  Eye,
  Download,
  Building2,
  LockKeyhole,
  X,
  Flag,
  Users,
  Images,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { CONTACT_INFO, DOWNLOADS_CATALOG, EDITORIAL_MEDIA } from '../data';
import { DownloadItem, GalleryItem, TeamMember } from '../types';
import { getStoredPortfolio, getStoredTeamMembers } from '../utils/contentStore';
import { InteractivePartnerGrid } from '../components/PartnerLogos';

export type AboutTab = 'profile' | 'team' | 'partners' | 'gallery' | 'downloads';
type GalleryFilter = 'all' | 'hospitality' | 'training' | 'youth' | 'school';

interface AboutViewProps {
  initialTab?: AboutTab;
  galleryItems?: GalleryItem[];
  teamMembers?: TeamMember[];
}

export default function AboutView({
  initialTab = 'profile',
  galleryItems: propGalleryItems,
  teamMembers: propTeamMembers
}: AboutViewProps) {
  const [activeTab, setActiveTab] = useState<AboutTab>(initialTab);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  const [galleryFilter, setGalleryFilter] = useState<GalleryFilter>('all');
  const [activePhoto, setActivePhoto] = useState<GalleryItem | null>(null);
  const [activeAlbumIndex, setActiveAlbumIndex] = useState(0);
  const [localGalleryItems, setLocalGalleryItems] = useState<GalleryItem[]>(() => getStoredPortfolio());
  const [localTeamMembers, setLocalTeamMembers] = useState<TeamMember[]>(() => getStoredTeamMembers());

  useEffect(() => {
    const sync = () => {
      setLocalGalleryItems(getStoredPortfolio());
      setLocalTeamMembers(getStoredTeamMembers());
    };
    window.addEventListener('cisl-content-updated', sync);
    return () => window.removeEventListener('cisl-content-updated', sync);
  }, []);

  const galleryItems = propGalleryItems && propGalleryItems.length > 0 ? propGalleryItems : localGalleryItems;
  const teamMembers = propTeamMembers && propTeamMembers.length > 0 ? propTeamMembers : localTeamMembers;

  const directorate = teamMembers.filter((m) => m.tier === 'directorate');
  const staffMembers = teamMembers.filter((m) => m.tier === 'team');

  const [gateEmail, setGateEmail] = useState('');
  const [gateName, setGateName] = useState('');
  const [isGated, setIsGated] = useState(true);
  const [downloadsError, setDownloadsError] = useState('');
  const [downloadNotice, setDownloadNotice] = useState('');

  const coreValues = [
    { name: 'Excellence', desc: 'Setting high-quality standards in capacity building and technological setup.' },
    { name: 'Integrity', desc: 'Maintaining transparent and compliant corporate partnerships with national and international bodies.' },
    { name: 'Innovation', desc: 'Developing state-of-the-art answers like CBT tools and modern digital study platforms.' },
    { name: 'Professionalism', desc: 'Employing expert methodologies to handle critical consulting tasks.' },
    { name: 'Accountability', desc: 'Ensuring verifiable results and strict metrics reporting in public sector projects.' },
    { name: 'Impact', desc: 'Generating tangible growth, educational improvements, and youth empowerment.' },
    { name: 'Collaboration', desc: 'Working in robust cohesion with global allies like the British Council and Sidmach.' }
  ];

  const filteredGallery =
    galleryFilter === 'all' ? galleryItems : galleryItems.filter((item) => item.category === galleryFilter);

  const galleryTabs: { id: GalleryFilter; label: string }[] = [
    { id: 'all', label: 'All Engagements' },
    { id: 'school', label: 'EdTech & STEM' },
    { id: 'training', label: 'Executive Cohorts' },
    { id: 'youth', label: 'Youth & Innovation' },
    { id: 'hospitality', label: 'Hospitality & Smart Locks' }
  ];

  const handleUnlockDownloads = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gateName.trim() || !gateEmail.trim() || !/\S+@\S+\.\S+/.test(gateEmail)) {
      setDownloadsError('Please provide your name and a valid email address.');
      return;
    }

    const submission = {
      id: 'dwn_' + Math.random().toString(36).slice(2, 11),
      name: gateName,
      email: gateEmail,
      date: new Date().toLocaleDateString(),
      unlockedAt: new Date().toISOString()
    };
    try {
      const existing = JSON.parse(localStorage.getItem('clear_impact_downloads') || '[]');
      existing.push(submission);
      localStorage.setItem('clear_impact_downloads', JSON.stringify(existing));
    } catch {
      // Storage fallback
    }

    setIsGated(false);
    setDownloadsError('');
    setDownloadNotice('Access unlocked. You can now review and download the listed briefs.');
  };

  const handleDirectDownload = (doc: DownloadItem) => {
    setDownloadNotice(`Preparing ${doc.title}...`);
    setTimeout(() => {
      setDownloadNotice(`Notice: Contact our office on ${CONTACT_INFO.email} for the latest formal copy of "${doc.title}".`);
    }, 600);
  };

  const renderMemberCard = (member: TeamMember, compact = false) => {
    const initials = member.name
      .split(' ')
      .map((w) => w[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

    return (
      <article
        key={member.id}
        className="bg-white border border-[#E4DDD1] rounded-lg overflow-hidden flex flex-col"
      >
        <div
          className={`${
            compact ? 'aspect-square' : 'aspect-[4/3]'
          } bg-[#EFE9DD] relative overflow-hidden border-b border-[#E4DDD1] flex items-center justify-center`}
        >
          {member.imageUrl ? (
            <img
              src={member.imageUrl}
              alt={member.name}
              className="w-full h-full object-cover object-top"
            />
          ) : (
            <div className="flex flex-col items-center justify-center gap-2 p-6 text-center">
              <div className="w-16 h-16 rounded-full bg-[#0B2545] text-white flex items-center justify-center font-display font-bold text-xl">
                {initials}
              </div>
              <span className="font-mono text-[11px] text-[#4A5A70]">Portrait via Admin Portal</span>
            </div>
          )}
        </div>

        <div className={`${compact ? 'p-5' : 'p-6'} space-y-1.5 flex-grow text-left`}>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#EF5A3F] block">
            {member.department}
          </span>
          <h4 className={`font-display ${compact ? 'text-base' : 'text-lg'} font-bold text-[#0B2545]`}>
            {member.name}
          </h4>
          <p className="text-xs font-semibold text-[#087A55]">{member.role}</p>
          <p className="text-xs sm:text-sm text-[#4A5A70] leading-relaxed pt-1">{member.bio}</p>
        </div>
      </article>
    );
  };

  return (
    <div className="animate-fade-in font-sans text-[#0B2545]">
      {/* Purposeful Navy Banner */}
      <section className="bg-[#0B2545] text-white py-16 sm:py-20 border-b border-[#183862]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-5">
          <span className="font-mono text-xs uppercase tracking-widest text-[#EF5A3F] block">
            About Clear Impact Services Limited
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            About &amp; Alliances
          </h1>
          <p className="text-base text-slate-300 max-w-2xl leading-relaxed">
            Headquartered in Port Harcourt, Rivers State, Clear Impact Services Limited delivers educational assessment solutions, corporate advisory, youth development initiatives, and hospitality technology across Nigeria.
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            {[
              { id: 'profile', label: 'Company Profile & Values' },
              { id: 'team', label: 'Team Directory' },
              { id: 'partners', label: 'Strategic Alliances' },
              { id: 'gallery', label: 'Project Gallery' },
              { id: 'downloads', label: 'Resource Library' }
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as AboutTab)}
                className={`px-4 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-[#EF5A3F] text-white'
                    : 'bg-[#13335C] text-slate-200 hover:bg-[#1A4275]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="bg-[#FAF8F4] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
          {/* TAB 1: PROFILE, VISION, MISSION, CORE VALUES & DIRECTORATE */}
          {activeTab === 'profile' && (
            <div className="space-y-16 animate-fade-in">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                <div className="lg:col-span-7 space-y-5">
                  <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#087A55] uppercase tracking-wider">
                    <Building2 className="w-4 h-4" />
                    <span>Company Overview</span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#0B2545] tracking-tight">
                    Transforming organizations through training, technology, and innovation.
                  </h2>
                  <p className="text-sm sm:text-base text-[#334660] leading-relaxed">
                    Clear Impact Services Limited was built around a practical principle: sustainable organizational improvement requires pairing reliable technology with structured human capability development.
                  </p>
                  <p className="text-sm sm:text-base text-[#334660] leading-relaxed">
                    Across school WAEC E-Study and CBT systems alongside Sidmach Technologies, international examination preparation with the British Council affiliate channel, executive training cohorts, youth talent programmes, and hospitality smart-lock and PMS deployments, we stay accountable from initial scoping through staff handover.
                  </p>

                  <div className="p-5 rounded-md bg-white border border-[#E4DDD1] space-y-1">
                    <span className="font-mono text-[11px] font-semibold text-[#EF5A3F] uppercase tracking-wider block">
                      Registered Headquarters
                    </span>
                    <span className="text-sm text-[#0B2545] font-medium block">
                      {CONTACT_INFO.address}
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="rounded-lg overflow-hidden aspect-[4/3] bg-[#EFE9DD] border border-[#E4DDD1]">
                    <img
                      src={EDITORIAL_MEDIA.heroEnterprise}
                      alt="Clear Impact Services advisory session"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Vision & Mission */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-8 rounded-lg border border-[#E4DDD1] bg-white space-y-3">
                  <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#EF5A3F]">
                    <Target className="w-4 h-4" />
                    <span>Our Vision</span>
                  </div>
                  <p className="text-base text-[#0B2545] leading-relaxed font-medium">
                    To become Africa&apos;s leading impact-driven corporate, educational, and technology solutions provider, renowned for driving structural transformations across sectors.
                  </p>
                </div>

                <div className="p-8 rounded-lg border border-[#E4DDD1] bg-white space-y-3">
                  <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#087A55]">
                    <Flag className="w-4 h-4" />
                    <span>Our Mission</span>
                  </div>
                  <p className="text-base text-[#0B2545] leading-relaxed font-medium">
                    To deliver innovative, sustainable, and result-oriented solutions that transform organizations, schools, businesses, and communities through professionalism, state-of-the-art tech, and strategic global alliances.
                  </p>
                </div>
              </div>

              {/* Core Attributes & Values (01-07) */}
              <div className="space-y-6">
                <div className="space-y-1">
                  <span className="font-mono text-xs font-semibold text-[#EF5A3F] uppercase tracking-wider">
                    Core Attributes &amp; Values
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2545]">
                    Guiding how we design systems and deliver programs.
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {coreValues.map((val, idx) => (
                    <div
                      key={val.name}
                      className="p-6 rounded-lg border border-[#E4DDD1] bg-white space-y-2.5"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-xs font-bold text-[#EF5A3F]">
                          0{idx + 1}
                        </span>
                        <h4 className="font-display font-bold text-base text-[#0B2545]">
                          {val.name}
                        </h4>
                      </div>
                      <p className="text-xs sm:text-sm text-[#4A5A70] leading-relaxed">
                        {val.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Executive Directorate Preview */}
              <div className="space-y-6 pt-8 border-t border-[#E4DDD1]">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div className="space-y-1">
                    <span className="font-mono text-xs font-semibold text-[#EF5A3F] uppercase tracking-wider">
                      Leadership Registry
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2545]">
                      Executive Directorate &amp; Advisors
                    </h3>
                    <p className="text-sm text-[#4A5A70] max-w-2xl">
                      Highly qualified team coordinating public capacity, technology, and international testing tracks.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('team')}
                    className="self-start sm:self-auto text-sm font-semibold text-[#EF5A3F] hover:text-[#D9482E] cursor-pointer"
                  >
                    Open full team directory →
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {directorate.map((member) => renderMemberCard(member, false))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: TEAM DIRECTORY */}
          {activeTab === 'team' && (
            <div className="space-y-12 animate-fade-in">
              <div className="space-y-2 max-w-2xl">
                <span className="font-mono text-xs font-semibold text-[#EF5A3F] uppercase tracking-wider">
                  Governance &amp; Specialists
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2545]">
                  Executive Directorate &amp; Advisors
                </h2>
                <p className="text-sm text-[#4A5A70]">
                  Leadership and specialist directory synced with the Admin Portal. Add staff names, roles, bios, and portraits anytime via Team Directory management.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {directorate.map((member) => renderMemberCard(member, false))}
              </div>

              <div className="space-y-6 pt-8 border-t border-[#E4DDD1]">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#087A55] uppercase tracking-wider">
                    <Users className="w-4 h-4" />
                    <span>Operations &amp; Delivery Specialists</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#0B2545]">
                    Company Employees &amp; Team Members
                  </h3>
                </div>

                {staffMembers.length === 0 ? (
                  <div className="p-8 rounded-lg border border-dashed border-[#D7CFC2] bg-white text-center space-y-2">
                    <p className="text-sm text-[#4A5A70]">
                      Additional company employees and team members added through the Admin Portal appear here automatically with their portraits and roles.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {staffMembers.map((member) => renderMemberCard(member, true))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: STRATEGIC ALLIANCES */}
          {activeTab === 'partners' && (
            <div className="space-y-8 animate-fade-in">
              <div className="space-y-2 max-w-2xl">
                <span className="font-mono text-xs font-semibold text-[#EF5A3F] uppercase tracking-wider">
                  Ecosystem &amp; Institutional Relationships
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2545]">
                  Strategic Alliances &amp; Affiliates
                </h2>
                <p className="text-sm sm:text-base text-[#4A5A70]">
                  Verified partnerships across educational software, international exam support, cybersecurity awareness, and cross-border academic guidance.
                </p>
              </div>

              <InteractivePartnerGrid />
            </div>
          )}

          {/* TAB 4: EMBEDDED GALLERY */}
          {activeTab === 'gallery' && (
            <div className="space-y-8 animate-fade-in">
              <div className="flex flex-wrap gap-2">
                {galleryTabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setGalleryFilter(tab.id)}
                    className={`px-4 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer border ${
                      galleryFilter === tab.id
                        ? 'bg-[#0B2545] text-white border-[#0B2545]'
                        : 'bg-white text-[#334660] border-[#D7CFC2] hover:border-[#0B2545]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredGallery.map((item) => {
                  const extraCount = item.galleryImages?.length || 0;
                  return (
                    <div
                      key={item.id}
                      onClick={() => {
                        setActivePhoto(item);
                        setActiveAlbumIndex(0);
                      }}
                      className="bg-white border border-[#E4DDD1] hover:border-[#0B2545] rounded-lg overflow-hidden cursor-pointer group transition-colors"
                    >
                      <div className="aspect-[16/10] bg-[#EFE9DD] relative overflow-hidden border-b border-[#E4DDD1]">
                        {item.imageUrl ? (
                          <img
                            src={item.imageUrl}
                            alt={item.title}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-103"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-[#4A5A70]">
                            <Images className="w-6 h-6" />
                          </div>
                        )}
                        {extraCount > 0 && (
                          <div className="absolute top-3 right-3 px-2.5 py-1 rounded bg-[#0B2545]/90 text-[11px] font-semibold text-white flex items-center gap-1.5">
                            <Images className="w-3.5 h-3.5 text-[#EF5A3F]" />
                            <span>{extraCount + (item.imageUrl ? 1 : 0)} photos</span>
                          </div>
                        )}
                      </div>

                      <div className="p-5 space-y-1.5">
                        <div className="flex items-center justify-between text-xs text-[#4A5A70]">
                          <span>{item.location}</span>
                          <span className="font-mono text-[#EF5A3F] uppercase font-semibold text-[10px]">
                            {item.category}
                          </span>
                        </div>
                        <h4 className="font-display font-bold text-base text-[#0B2545] line-clamp-1">
                          {item.title}
                        </h4>
                        <p className="text-xs text-[#4A5A70] line-clamp-2 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {activePhoto && (() => {
                const albumPhotos = [
                  ...(activePhoto.imageUrl ? [activePhoto.imageUrl] : []),
                  ...(activePhoto.galleryImages || [])
                ];
                const currentSrc = albumPhotos[activeAlbumIndex] || activePhoto.imageUrl;
                return (
                  <div
                    className="fixed inset-0 z-50 bg-[#07111F]/80 flex items-center justify-center p-4 animate-fade-in"
                    onClick={() => setActivePhoto(null)}
                  >
                    <div
                      className="bg-white text-[#0B2545] rounded-lg max-w-3xl w-full overflow-hidden border border-[#E4DDD1] shadow-2xl"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="relative aspect-[16/9] bg-[#07111F]">
                        <img
                          src={currentSrc}
                          alt={activePhoto.title}
                          className="w-full h-full object-contain"
                        />
                        <button
                          type="button"
                          onClick={() => setActivePhoto(null)}
                          className="absolute top-3 right-3 p-2 rounded-full bg-black/70 hover:bg-black text-white cursor-pointer"
                          aria-label="Close lightbox"
                        >
                          <X className="w-5 h-5" />
                        </button>
                        {albumPhotos.length > 1 && (
                          <>
                            <button
                              type="button"
                              onClick={() =>
                                setActiveAlbumIndex((activeAlbumIndex - 1 + albumPhotos.length) % albumPhotos.length)
                              }
                              className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/70 hover:bg-[#EF5A3F] text-white cursor-pointer"
                            >
                              <ChevronLeft className="w-5 h-5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setActiveAlbumIndex((activeAlbumIndex + 1) % albumPhotos.length)}
                              className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/70 hover:bg-[#EF5A3F] text-white cursor-pointer"
                            >
                              <ChevronRight className="w-5 h-5" />
                            </button>
                          </>
                        )}
                      </div>
                      {albumPhotos.length > 1 && (
                        <div className="flex gap-2 px-6 pt-4 overflow-x-auto bg-[#FAF8F4]">
                          {albumPhotos.map((thumb, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => setActiveAlbumIndex(idx)}
                              className={`w-14 h-10 rounded overflow-hidden shrink-0 border-2 cursor-pointer ${
                                activeAlbumIndex === idx ? 'border-[#EF5A3F]' : 'border-[#E4DDD1] opacity-70 hover:opacity-100'
                              }`}
                            >
                              <img src={thumb} alt="" className="w-full h-full object-cover" />
                            </button>
                          ))}
                        </div>
                      )}
                      <div className="p-6 space-y-2 text-left bg-white">
                        <div className="flex items-center justify-between text-xs text-[#4A5A70]">
                          <span>{activePhoto.location}</span>
                          <span className="font-mono text-[#EF5A3F] font-semibold uppercase">
                            {activePhoto.category}
                            {albumPhotos.length > 1 ? ` · ${activeAlbumIndex + 1}/${albumPhotos.length}` : ''}
                          </span>
                        </div>
                        <h3 className="font-display text-xl font-bold text-[#0B2545]">
                          {activePhoto.title}
                        </h3>
                        <p className="text-sm text-[#4A5A70] leading-relaxed">
                          {activePhoto.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

          {/* TAB 5: RESOURCE LIBRARY */}
          {activeTab === 'downloads' && (
            <div className="space-y-8 animate-fade-in">
              <div className="space-y-2 max-w-2xl">
                <span className="font-mono text-xs font-semibold text-[#EF5A3F] uppercase tracking-wider">
                  Technical &amp; Corporate Documentation
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2545]">
                  Resource Library &amp; Briefs
                </h2>
                <p className="text-sm text-[#4A5A70]">
                  Access WAEC E-Study briefs, corporate profiles, executive training schedules, and smart hotel technical guides.
                </p>
              </div>

              {downloadNotice && (
                <div className="p-4 rounded-md bg-white border border-[#087A55]/40 text-xs text-[#087A55] font-semibold">
                  {downloadNotice}
                </div>
              )}

              {isGated ? (
                <div className="p-8 rounded-lg border border-[#E4DDD1] bg-white max-w-xl space-y-4">
                  <div className="w-11 h-11 rounded-md bg-[#0B2545] text-[#EF5A3F] flex items-center justify-center">
                    <LockKeyhole className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#0B2545]">
                    Unlock Resource Catalog
                  </h3>
                  <p className="text-sm text-[#4A5A70] leading-relaxed">
                    Enter your name and work email to view our programme briefs and technical profiles.
                  </p>

                  <form onSubmit={handleUnlockDownloads} className="space-y-3 pt-2">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A5A70] mb-1">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={gateName}
                        onChange={(e) => setGateName(e.target.value)}
                        placeholder="Your name"
                        className="w-full text-sm rounded-md px-3.5 py-2.5 border border-[#D7CFC2] bg-[#FAF8F4] text-[#0B2545]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A5A70] mb-1">
                        Work Email
                      </label>
                      <input
                        type="email"
                        value={gateEmail}
                        onChange={(e) => setGateEmail(e.target.value)}
                        placeholder="name@organization.com"
                        className="w-full text-sm rounded-md px-3.5 py-2.5 border border-[#D7CFC2] bg-[#FAF8F4] text-[#0B2545]"
                      />
                    </div>
                    {downloadsError && (
                      <p className="text-xs text-red-600 font-semibold">{downloadsError}</p>
                    )}
                    <button
                      type="submit"
                      className="w-full bg-[#EF5A3F] hover:bg-[#D9482E] text-white font-semibold text-sm py-3 rounded-md transition-colors cursor-pointer"
                    >
                      Unlock Resources
                    </button>
                  </form>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {DOWNLOADS_CATALOG.map((doc) => (
                    <div
                      key={doc.id}
                      className="p-6 rounded-lg border border-[#E4DDD1] bg-white flex flex-col justify-between space-y-5"
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between text-xs text-[#4A5A70]">
                          <span className="font-mono">{doc.fileSize}</span>
                          <span className="font-mono text-[#087A55] font-semibold uppercase text-[11px]">
                            {doc.category}
                          </span>
                        </div>
                        <h4 className="font-display font-bold text-lg text-[#0B2545]">
                          {doc.title}
                        </h4>
                        <p className="text-sm text-[#4A5A70] leading-relaxed">
                          {doc.description}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleDirectDownload(doc)}
                        className="flex items-center justify-center gap-2 bg-[#0B2545] hover:bg-[#07111F] text-white font-semibold text-xs py-2.5 rounded-md transition-colors cursor-pointer"
                      >
                        <Download className="w-4 h-4" />
                        <span>Request Document</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
