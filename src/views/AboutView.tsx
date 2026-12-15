/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  Target,
  Mail,
  Building2,
  X,
  Flag,
  Users,
  Images,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  FileText,
  ArrowRight
} from 'lucide-react';
import {
  CONTACT_INFO,
  DOWNLOADS_CATALOG,
  EDITORIAL_MEDIA,
  GALLERY_ITEMS,
  SCHOOL_TRANSFORMATION_SERVICES,
  TEAM_MEMBERS
} from '../data';
import { DownloadItem, GalleryItem, PageId, TeamMember } from '../types';
import { fetchAlbumPhotos, submitDownloadRequestToCloud } from '../lib/firestoreStore';
import { MARKETING_OPT_IN_LABEL } from '../lib/privacy';
import { InteractivePartnerGrid } from '../components/PartnerLogos';
import ScrollReveal from '../components/ScrollReveal';
import EditableImage from '../components/EditableImage';
import { useAccessibleModal } from '../utils/useAccessibleModal';

export type AboutTab = 'profile' | 'team' | 'partners' | 'gallery' | 'downloads';
type GalleryFilter = 'all' | 'hospitality' | 'training' | 'youth' | 'school';

interface AboutViewProps {
  initialTab?: AboutTab;
  galleryItems?: GalleryItem[];
  teamMembers?: TeamMember[];
  setActivePage?: (page: PageId) => void;
  onOpenInquiry?: (service?: string) => void;
}

export default function AboutView({
  initialTab = 'profile',
  galleryItems: propGalleryItems,
  teamMembers: propTeamMembers,
  setActivePage,
  onOpenInquiry
}: AboutViewProps) {
  const [activeTab, setActiveTab] = useState<AboutTab>(initialTab);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  const [galleryFilter, setGalleryFilter] = useState<GalleryFilter>('all');
  const [activePhoto, setActivePhoto] = useState<GalleryItem | null>(null);
  const [activeAlbumPhotos, setActiveAlbumPhotos] = useState<string[]>([]);
  const [activeAlbumIndex, setActiveAlbumIndex] = useState(0);
  const lightboxRef = useRef<HTMLDivElement>(null);

  useAccessibleModal(Boolean(activePhoto), () => setActivePhoto(null), lightboxRef);

  const galleryItems = propGalleryItems && propGalleryItems.length > 0 ? propGalleryItems : GALLERY_ITEMS;
  const teamMembers = propTeamMembers && propTeamMembers.length > 0 ? propTeamMembers : TEAM_MEMBERS;

  useEffect(() => {
    let cancelled = false;
    if (!activePhoto) {
      setActiveAlbumPhotos([]);
      return;
    }
    const basePhotos = [
      ...(activePhoto.imageUrl ? [activePhoto.imageUrl] : []),
      ...(activePhoto.galleryImages || [])
    ];
    setActiveAlbumPhotos(basePhotos);

    if (activePhoto.isCloudSynced && (activePhoto.photoCount || 0) > 0) {
      fetchAlbumPhotos(activePhoto.id).then((extra) => {
        if (!cancelled && extra.length > 0) {
          setActiveAlbumPhotos([
            ...(activePhoto.imageUrl ? [activePhoto.imageUrl] : []),
            ...extra
          ]);
        }
      });
    }
    return () => {
      cancelled = true;
    };
  }, [activePhoto]);

  const directorate = teamMembers.filter((m) => m.tier === 'directorate');
  const staffMembers = teamMembers.filter((m) => m.tier === 'team');

  // Honest "Request Official Brief by Email" state (no misleading fake PDF gate)
  const [selectedBrief, setSelectedBrief] = useState<DownloadItem | null>(null);
  const [briefName, setBriefName] = useState('');
  const [briefEmail, setBriefEmail] = useState('');
  const [briefPrivacyAccepted, setBriefPrivacyAccepted] = useState(false);
  const [briefMarketingOptIn, setBriefMarketingOptIn] = useState(false);
  const [isSubmittingBrief, setIsSubmittingBrief] = useState(false);
  const [briefError, setBriefError] = useState('');
  const [briefNotice, setBriefNotice] = useState('');

  const coreValues = [
    { name: 'Excellence', desc: 'Setting high-quality standards in capacity building and technological setup.' },
    { name: 'Integrity', desc: 'Maintaining transparent and compliant corporate relationships with national and international bodies.' },
    { name: 'Innovation', desc: 'Developing practical solutions like CBT tools and modern digital study platforms.' },
    { name: 'Professionalism', desc: 'Employing structured methodologies to handle critical consulting engagements.' },
    { name: 'Accountability', desc: 'Ensuring clear deliverables and transparent reporting across institutional projects.' },
    { name: 'Impact', desc: 'Generating tangible growth, educational improvements, and youth empowerment.' },
    { name: 'Collaboration', desc: 'Working constructively alongside educational and technology affiliates.' }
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

  const handleRequestBriefSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBrief) return;

    if (!briefName.trim() || !briefEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(briefEmail.trim())) {
      setBriefError('Please provide your name and a valid work email address.');
      return;
    }
    if (!briefPrivacyAccepted) {
      setBriefError('Please confirm the Privacy Policy notice before submitting your brief request.');
      return;
    }

    setIsSubmittingBrief(true);
    setBriefError('');

    try {
      const refId = await submitDownloadRequestToCloud({
        name: briefName,
        email: briefEmail,
        requestedDocument: selectedBrief.title,
        privacyAccepted: true,
        marketingOptIn: briefMarketingOptIn
      });
      setBriefNotice(
        `Request logged (${refId}). Our Port Harcourt office will email the latest formal copy of "${selectedBrief.title}" to ${briefEmail.trim()} during business hours (Mon–Fri, 8:00 AM–5:00 PM WAT).`
      );
      setSelectedBrief(null);
      setBriefName('');
      setBriefEmail('');
      setBriefPrivacyAccepted(false);
      setBriefMarketingOptIn(false);
    } catch (err: any) {
      setBriefError(
        err?.message && !String(err.message).startsWith('{')
          ? err.message
          : `Unable to log your request right now. Please email ${CONTACT_INFO.email} directly.`
      );
    } finally {
      setIsSubmittingBrief(false);
    }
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
        <div className="aspect-[4/5] bg-[#EFE9DD] relative overflow-hidden border-b border-[#E4DDD1] flex items-center justify-center">
          {member.imageUrl ? (
            <img
              src={member.imageUrl}
              alt={`${member.name} — ${member.role}`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
          ) : (
            <div className="flex flex-col items-center justify-center gap-2 p-6 text-center">
              <div className="w-16 h-16 rounded-full bg-[#0B2545] text-white flex items-center justify-center font-display font-bold text-xl">
                {initials}
              </div>
              <span className="text-[11px] font-medium text-[#4A5A70]">{member.department}</span>
            </div>
          )}
        </div>

        {compact ? (
          <div className="px-5 py-4 space-y-1 text-left">
            <h4 className="font-display text-lg font-semibold text-[#0B2545] leading-snug">
              {member.name}
            </h4>
            <p className="text-xs font-semibold text-[#087A55]">{member.role}</p>
          </div>
        ) : (
          <div className="p-6 space-y-1.5 flex-grow text-left">
            <span className="text-xs font-semibold text-[#C23B22] block">
              {member.department}
            </span>
            <h4 className="font-display text-xl font-semibold text-[#0B2545]">
              {member.name}
            </h4>
            <p className="text-xs font-semibold text-[#087A55]">{member.role}</p>
            {member.bio && (
              <p className="text-xs sm:text-sm text-[#4A5A70] leading-relaxed pt-1.5">{member.bio}</p>
            )}
          </div>
        )}
      </article>
    );
  };

  return (
    <div className="animate-fade-in font-sans text-[#0B2545]">
      {/* Purposeful Navy Banner */}
      <section className="bg-[#0B2545] text-white py-16 sm:py-20 border-b border-[#183862]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-5">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#EF5A3F] block">
            About Clear Impact Services Limited
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white">
            About &amp; Alliances
          </h1>
          <p className="text-base text-slate-300 max-w-2xl leading-relaxed">
            Headquartered in Port Harcourt, Rivers State, Clear Impact Services Limited delivers educational assessment solutions, corporate advisory, youth development initiatives, and hospitality technology across Nigeria.
          </p>

          <div className="flex flex-wrap gap-2 pt-2" role="tablist" aria-label="About sections">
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
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id as AboutTab)}
                className={`px-4 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-[#C23B22] text-white'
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
              <ScrollReveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                <div className="lg:col-span-7 space-y-5">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#087A55] uppercase tracking-[0.12em]">
                    <Building2 className="w-4 h-4" aria-hidden="true" />
                    <span>Company Overview</span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-4xl font-semibold text-[#0B2545] tracking-tight">
                    Transforming organizations through training, technology, and innovation.
                  </h2>
                  <p className="text-sm sm:text-base text-[#334660] leading-relaxed">
                    Clear Impact Services Limited was built around a practical principle: sustainable organizational improvement requires pairing reliable technology with structured human capability development.
                  </p>
                  <p className="text-sm sm:text-base text-[#334660] leading-relaxed">
                    Across school WAEC E-Study and CBT systems alongside Sidmach Technologies, international examination preparation support, executive training cohorts, youth talent programmes, and hospitality smart-lock and PMS deployments, we stay accountable from initial scoping through staff handover.
                  </p>

                  <div className="p-5 rounded-md bg-white border border-[#E4DDD1] space-y-1.5">
                    <span className="text-[11px] font-semibold text-[#C23B22] uppercase tracking-[0.1em] block">
                      Headquarters
                    </span>
                    <span className="text-sm text-[#0B2545] font-medium block">
                      {CONTACT_INFO.address}
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <EditableImage
                    slotId="about-overview"
                    fallbackSrc={EDITORIAL_MEDIA.aboutPartnershipHands}
                    alt="Interlocked hands symbolizing Clear Impact Services institutional partnerships and collaboration"
                    defaultAspectClass="aspect-[4/3]"
                    className="rounded-lg bg-white border border-[#E4DDD1]"
                  />
                </div>
              </ScrollReveal>

              {/* Vision & Mission */}
              <ScrollReveal className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-8 rounded-lg border border-[#E4DDD1] bg-white space-y-3">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#C23B22]">
                    <Target className="w-4 h-4" aria-hidden="true" />
                    <span>Our Vision</span>
                  </div>
                  <p className="text-base text-[#0B2545] leading-relaxed font-medium">
                    To become Africa&apos;s leading impact-driven corporate, educational, and technology solutions provider, renowned for driving structural transformations across sectors.
                  </p>
                </div>

                <div className="p-8 rounded-lg border border-[#E4DDD1] bg-white space-y-3">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#087A55]">
                    <Flag className="w-4 h-4" aria-hidden="true" />
                    <span>Our Mission</span>
                  </div>
                  <p className="text-base text-[#0B2545] leading-relaxed font-medium">
                    To deliver innovative, sustainable, and result-oriented solutions that transform organizations, schools, businesses, and communities through professionalism, modern technology, and collaborative institutional channels.
                  </p>
                </div>
              </ScrollReveal>

              {/* Core Attributes & Values (01-07) */}
              <ScrollReveal className="space-y-6">
                <div className="space-y-1">
                  <span className="text-xs font-semibold text-[#C23B22] uppercase tracking-[0.12em]">
                    Core Attributes &amp; Values
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B2545]">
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
                        <span className="text-xs font-bold text-[#C23B22] tabular-nums">
                          0{idx + 1}
                        </span>
                        <h4 className="font-display font-semibold text-base text-[#0B2545]">
                          {val.name}
                        </h4>
                      </div>
                      <p className="text-xs sm:text-sm text-[#4A5A70] leading-relaxed">
                        {val.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </ScrollReveal>

              {/* Executive Management Preview */}
              <ScrollReveal className="space-y-6 pt-8 border-t border-[#E4DDD1]">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div className="space-y-1">
                    <span className="text-xs font-semibold tracking-wide text-[#C23B22] block">
                      CISL
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B2545]">
                      Executive Management
                    </h3>
                    <p className="text-sm text-[#4A5A70] max-w-2xl">
                      Leadership steering institutional strategy, business development, and multi-state operational execution across Clear Impact Services Limited.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('team')}
                    className="self-start sm:self-auto text-sm font-semibold text-[#C23B22] hover:text-[#A32F1A] cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Open full team directory →
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {directorate.map((member) => renderMemberCard(member, false))}
                </div>
              </ScrollReveal>
            </div>
          )}

          {/* TAB 2: TEAM DIRECTORY */}
          {activeTab === 'team' && (
            <ScrollReveal className="space-y-12 animate-fade-in">
              <div className="space-y-2 max-w-2xl">
                <span className="text-xs font-semibold tracking-wide text-[#C23B22] block">
                  CISL
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B2545]">
                  Executive Management
                </h2>
                <p className="text-sm text-[#4A5A70]">
                  Executive leadership guiding Clear Impact Services Limited across education, corporate advisory, youth development, and hospitality programmes.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {directorate.map((member) => renderMemberCard(member, false))}
              </div>

              <div className="space-y-6 pt-8 border-t border-[#E4DDD1]">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[#087A55]">
                    <Users className="w-4 h-4" aria-hidden="true" />
                    <span>CISL</span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#0B2545]">
                    Key Team Members
                  </h3>
                </div>

                {staffMembers.length === 0 ? (
                  <div className="p-8 rounded-lg border border-dashed border-[#D7CFC2] bg-white text-center space-y-2">
                    <p className="text-sm text-[#4A5A70]">
                      Our operations, technical deployment, and training specialists support institutional projects from Port Harcourt and across Nigeria.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
                    {staffMembers.map((member) => renderMemberCard(member, true))}
                  </div>
                )}
              </div>
            </ScrollReveal>
          )}

          {/* TAB 3: STRATEGIC ALLIANCES */}
          {activeTab === 'partners' && (
            <ScrollReveal className="space-y-8 animate-fade-in">
              <div className="space-y-2 max-w-2xl">
                <span className="text-xs font-semibold text-[#C23B22] uppercase tracking-[0.12em]">
                  Ecosystem &amp; Institutional Relationships
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B2545]">
                  Strategic Alliances &amp; Affiliates
                </h2>
                <p className="text-sm sm:text-base text-[#4A5A70]">
                  Collaborative channel and support relationships across educational software, international exam preparation, cybersecurity awareness, and cross-border academic guidance.
                </p>
              </div>

              <InteractivePartnerGrid />

              {/* Partner With CISL — Technology & Education Transformation Invitation */}
              <div className="bg-[#0B2545] text-white rounded-lg p-6 sm:p-10 space-y-8 border border-[#183862]">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                  <div className="space-y-2.5 max-w-2xl">
                    <span className="text-xs font-semibold tracking-wide text-[#FF8A75] block">
                      Partner With CISL · Technology &amp; Education Transformation Partner
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight text-balance">
                      Join us to transform schools together.
                    </h3>
                    <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                      We collaborate with secondary schools, institutional boards, technology vendors, and CSR education sponsors to deploy dependable digital infrastructure and educator development across Nigeria.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        if (onOpenInquiry) {
                          onOpenInquiry('Partner With CISL — Technology & Education Transformation');
                        } else if (setActivePage) {
                          setActivePage('contact');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }
                      }}
                      className="bg-[#C23B22] hover:bg-[#A32F1A] text-white text-sm font-semibold px-6 py-3 rounded-md transition-colors cursor-pointer inline-flex items-center gap-2 whitespace-nowrap shrink-0"
                    >
                      <span>Partner With CISL</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>

                    {setActivePage && (
                      <button
                        type="button"
                        onClick={() => {
                          setActivePage('education');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="border border-slate-400/50 hover:border-white text-white text-sm font-medium px-5 py-3 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        Explore Education &amp; Assessment
                      </button>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 pt-6 border-t border-[#1E4373]">
                  {SCHOOL_TRANSFORMATION_SERVICES.map((service) => (
                    <div key={service.code} className="space-y-1.5">
                      <span className="text-xs font-semibold tabular-nums text-[#FF8A75] block">
                        {service.code}.
                      </span>
                      <h4 className="font-display text-base font-semibold text-white leading-snug">
                        {service.title}
                      </h4>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {service.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <p className="text-xs text-[#4A5A70] border-t border-[#E4DDD1] pt-4 leading-relaxed">
                Trademark Notice: All third-party institutional names, emblems, and product names shown above remain the sole trademarks of their respective owners and are referenced strictly to describe CISL&apos;s delivery channel or preparation support scope.
              </p>
            </ScrollReveal>
          )}

          {/* TAB 4: EMBEDDED GALLERY */}
          {activeTab === 'gallery' && (
            <ScrollReveal className="space-y-8 animate-fade-in">
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter gallery albums">
                {galleryTabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={galleryFilter === tab.id}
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
                  const extraCount = item.photoCount ?? item.galleryImages?.length ?? 0;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActivePhoto(item);
                        setActiveAlbumIndex(0);
                      }}
                      className="text-left bg-white border border-[#E4DDD1] hover:border-[#0B2545] rounded-lg overflow-hidden cursor-pointer group transition-colors flex flex-col"
                    >
                      <div className="aspect-[16/10] w-full bg-[#EFE9DD] relative overflow-hidden border-b border-[#E4DDD1]">
                        {item.imageUrl ? (
                          <img
                            src={item.imageUrl}
                            alt={item.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-103"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-[#4A5A70]">
                            <Images className="w-6 h-6" aria-hidden="true" />
                          </div>
                        )}
                        {extraCount > 0 && (
                          <div className="absolute top-3 right-3 px-2.5 py-1 rounded bg-[#0B2545]/90 text-[11px] font-semibold text-white flex items-center gap-1.5">
                            <Images className="w-3.5 h-3.5 text-[#EF5A3F]" aria-hidden="true" />
                            <span>{extraCount + (item.imageUrl ? 1 : 0)} photos</span>
                          </div>
                        )}
                      </div>

                      <div className="p-5 space-y-1.5">
                        <div className="flex items-center justify-between text-xs text-[#4A5A70] gap-2">
                          <span>{item.location}</span>
                          <span className="text-[#C23B22] uppercase font-semibold tracking-wider text-[10px]">
                            {item.category}
                          </span>
                        </div>
                        <h4 className="font-display font-semibold text-base text-[#0B2545] line-clamp-1">
                          {item.title}
                        </h4>
                        <p className="text-xs text-[#4A5A70] line-clamp-2 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {activePhoto && (() => {
                const albumPhotos = activeAlbumPhotos.length > 0
                  ? activeAlbumPhotos
                  : [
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
                      ref={lightboxRef}
                      role="dialog"
                      aria-modal="true"
                      aria-label={activePhoto.title}
                      tabIndex={-1}
                      className="bg-white text-[#0B2545] rounded-lg max-w-3xl w-full overflow-hidden border border-[#E4DDD1] shadow-2xl"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="relative aspect-[16/9] bg-[#07111F]">
                        <img
                          src={currentSrc}
                          alt={activePhoto.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-contain"
                        />
                        <button
                          type="button"
                          onClick={() => setActivePhoto(null)}
                          className="absolute top-3 right-3 p-2 rounded-full bg-black/75 hover:bg-black text-white cursor-pointer"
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
                              aria-label="Previous photo"
                              className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/75 hover:bg-[#C23B22] text-white cursor-pointer"
                            >
                              <ChevronLeft className="w-5 h-5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setActiveAlbumIndex((activeAlbumIndex + 1) % albumPhotos.length)}
                              aria-label="Next photo"
                              className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/75 hover:bg-[#C23B22] text-white cursor-pointer"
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
                              aria-label={`View photo ${idx + 1} of ${albumPhotos.length}`}
                              onClick={() => setActiveAlbumIndex(idx)}
                              className={`w-14 h-10 rounded overflow-hidden shrink-0 border-2 cursor-pointer ${
                                activeAlbumIndex === idx ? 'border-[#C23B22]' : 'border-[#E4DDD1] opacity-70 hover:opacity-100'
                              }`}
                            >
                              <img
                                src={thumb}
                                alt=""
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover object-top"
                              />
                            </button>
                          ))}
                        </div>
                      )}
                      <div className="p-6 space-y-2 text-left bg-white">
                        <div className="flex items-center justify-between text-xs text-[#4A5A70]">
                          <span>{activePhoto.location}</span>
                          <span className="text-[#C23B22] font-semibold uppercase tracking-wider tabular-nums">
                            {activePhoto.category}
                            {albumPhotos.length > 1 ? ` · ${activeAlbumIndex + 1}/${albumPhotos.length}` : ''}
                          </span>
                        </div>
                        <h3 className="font-display text-xl font-semibold text-[#0B2545]">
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
            </ScrollReveal>
          )}

          {/* TAB 5: HONEST RESOURCE LIBRARY & EMAIL BRIEF REQUESTS */}
          {activeTab === 'downloads' && (
            <ScrollReveal className="space-y-8 animate-fade-in">
              <div className="space-y-2 max-w-2xl">
                <span className="text-xs font-semibold text-[#C23B22] uppercase tracking-[0.12em]">
                  Technical &amp; Corporate Documentation
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B2545]">
                  Resource Library &amp; Programme Briefs
                </h2>
                <p className="text-sm text-[#4A5A70] leading-relaxed">
                  Request formal email delivery of our Hospitality profiles, corporate profile, WAEC E-Study onboarding brief, and executive training schedules directly from our Port Harcourt office.
                </p>
              </div>

              {briefNotice && (
                <div
                  role="status"
                  aria-live="polite"
                  className="p-4 rounded-md bg-white border border-[#087A55]/40 text-xs sm:text-sm text-[#087A55] font-medium flex items-start gap-2.5"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{briefNotice}</span>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {DOWNLOADS_CATALOG.map((doc) => {
                  const isSelected = selectedBrief?.id === doc.id;
                  return (
                    <article
                      key={doc.id}
                      className={`p-6 rounded-lg border bg-white flex flex-col justify-between space-y-5 transition-colors ${
                        isSelected ? 'border-[#0B2545] ring-1 ring-[#0B2545]' : 'border-[#E4DDD1]'
                      }`}
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between text-xs text-[#4A5A70]">
                          <span className="font-medium inline-flex items-center gap-1.5">
                            <FileText className="w-3.5 h-3.5 text-[#0B2545]" aria-hidden="true" />
                            {doc.fileSize}
                          </span>
                          <span className="text-[#087A55] font-semibold uppercase tracking-wider text-[11px]">
                            {doc.category}
                          </span>
                        </div>
                        <h3 className="font-display font-semibold text-lg text-[#0B2545]">
                          {doc.title}
                        </h3>
                        <p className="text-sm text-[#4A5A70] leading-relaxed">
                          {doc.description}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setSelectedBrief(doc);
                          setBriefError('');
                          setBriefNotice('');
                        }}
                        className={`flex items-center justify-center gap-2 font-semibold text-xs py-2.5 px-4 rounded-md transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#C23B22] hover:bg-[#A32F1A] text-white'
                            : 'bg-[#0B2545] hover:bg-[#07111F] text-white'
                        }`}
                      >
                        <Mail className="w-4 h-4" aria-hidden="true" />
                        <span>{isSelected ? 'Selected — Complete Request Below' : 'Request Official Brief by Email'}</span>
                      </button>
                    </article>
                  );
                })}
              </div>

              {selectedBrief && (
                <div className="p-6 sm:p-8 rounded-lg border border-[#0B2545]/25 bg-white max-w-xl space-y-4 animate-fade-in">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C23B22]">
                        Email Delivery Request
                      </span>
                      <h3 className="font-display text-xl font-bold text-[#0B2545]">
                        {selectedBrief.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedBrief(null)}
                      aria-label="Cancel brief request"
                      className="p-1.5 rounded-md text-[#4A5A70] hover:text-[#0B2545] hover:bg-[#FAF8F4] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-xs sm:text-sm text-[#4A5A70] leading-relaxed">
                    Enter your name and work email below. Our office will email you the current official copy—no automated marketing unless you separately opt in.
                  </p>

                  <form onSubmit={handleRequestBriefSubmit} className="space-y-3.5 pt-1" noValidate>
                    <div>
                      <label
                        htmlFor="brief-req-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#4A5A70] mb-1"
                      >
                        Full Name *
                      </label>
                      <input
                        id="brief-req-name"
                        type="text"
                        autoComplete="name"
                        required
                        value={briefName}
                        onChange={(e) => setBriefName(e.target.value)}
                        placeholder="Your full name"
                        maxLength={120}
                        className="w-full text-sm rounded-md px-3.5 py-2.5 border border-[#D7CFC2] bg-[#FAF8F4] text-[#0B2545]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="brief-req-email"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#4A5A70] mb-1"
                      >
                        Work Email *
                      </label>
                      <input
                        id="brief-req-email"
                        type="email"
                        autoComplete="email"
                        required
                        value={briefEmail}
                        onChange={(e) => setBriefEmail(e.target.value)}
                        placeholder="name@organization.com"
                        maxLength={254}
                        className="w-full text-sm rounded-md px-3.5 py-2.5 border border-[#D7CFC2] bg-[#FAF8F4] text-[#0B2545]"
                      />
                    </div>

                    <div className="p-3.5 rounded-md bg-[#FAF8F4] border border-[#E4DDD1] space-y-2.5 text-xs text-[#334660]">
                      <label htmlFor="brief-privacy-accepted" className="flex items-start gap-2.5 cursor-pointer">
                        <input
                          id="brief-privacy-accepted"
                          type="checkbox"
                          checked={briefPrivacyAccepted}
                          onChange={(e) => setBriefPrivacyAccepted(e.target.checked)}
                          className="mt-0.5 h-4 w-4 accent-[#0B2545] cursor-pointer shrink-0"
                        />
                        <span className="leading-relaxed">
                          I request this brief by email and have read the{' '}
                          <button
                            type="button"
                            onClick={() => setActivePage?.('privacy')}
                            className="text-[#C23B22] font-semibold underline hover:text-[#A32F1A] cursor-pointer"
                          >
                            Privacy Policy
                          </button>
                          . *
                        </span>
                      </label>
                      <label htmlFor="brief-marketing-opt-in" className="flex items-start gap-2.5 cursor-pointer pt-1.5 border-t border-[#E4DDD1]">
                        <input
                          id="brief-marketing-opt-in"
                          type="checkbox"
                          checked={briefMarketingOptIn}
                          onChange={(e) => setBriefMarketingOptIn(e.target.checked)}
                          className="mt-0.5 h-4 w-4 accent-[#0B2545] cursor-pointer shrink-0"
                        />
                        <span className="leading-relaxed text-[#4A5A70]">{MARKETING_OPT_IN_LABEL}</span>
                      </label>
                    </div>

                    {briefError && (
                      <p role="alert" className="text-xs text-red-700 font-semibold">
                        {briefError}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmittingBrief}
                      className="w-full bg-[#C23B22] hover:bg-[#A32F1A] text-white font-semibold text-sm py-3 rounded-md transition-colors cursor-pointer disabled:opacity-50"
                    >
                      {isSubmittingBrief ? 'Sending Request...' : 'Send Email Brief Request'}
                    </button>
                  </form>
                </div>
              )}
            </ScrollReveal>
          )}
        </div>
      </div>
    </div>
  );
}
