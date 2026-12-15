/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  MapPin,
  Images,
  BookOpen
} from 'lucide-react';
import { BlogArticle, GalleryItem, PageId, ProjectEvent } from '../types';
import { EDITORIAL_MEDIA, PROJECTS_EVENTS } from '../data';
import { SidmachLogo } from '../components/PartnerLogos';
import ScrollReveal from '../components/ScrollReveal';
import EditableImage from '../components/EditableImage';
import { useSiteMedia } from '../components/SiteMediaContext';

interface HomeViewProps {
  setActivePage: (page: PageId) => void;
  onOpenInquiry: (service?: string) => void;
  galleryItems: GalleryItem[];
  articles: BlogArticle[];
}

export default function HomeView({
  setActivePage,
  onOpenInquiry,
  galleryItems,
  articles
}: HomeViewProps) {
  const { overrides } = useSiteMedia();
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(null);
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);

  const heroPosterUrl = overrides['home-hero']?.imageUrl || EDITORIAL_MEDIA.heroEnterprise;

  useEffect(() => {
    const video = heroVideoRef.current;
    if (!video) return;
    video.muted = true;
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {});
    }
  }, []);

  const navigate = (page: PageId) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const previewGallery = galleryItems.slice(0, 3);
  const previewArticles = articles.slice(0, 3);

  const getCategoryName = (cat: ProjectEvent['category']) => {
    switch (cat) {
      case 'hospitality':
        return 'Hospitality Technology';
      case 'academic':
        return 'Education & STEM';
      case 'corporate':
        return 'Corporate Advisory';
      case 'youth':
        return 'Youth Innovation';
      default:
        return 'Technology';
    }
  };

  return (
    <div className="animate-fade-in font-sans text-[#0B2545]">
      {/* =====================================================================
          1. CINEMATIC BLENDED EDITORIAL HERO (LOOPING VIDEO)
         ===================================================================== */}
      <section className="relative bg-[#071529] text-white overflow-hidden border-b border-[#0B2545]">
        {/* Responsive video carrier:
            - Mobile (< lg): crisp full-width 16:9 stage that blends smoothly down into the navy copy panel
            - Desktop (lg+): full-bleed background across the hero with directional scrim leaving the right side crystal clear */}
        <div className="relative aspect-video w-full lg:aspect-auto lg:absolute lg:inset-0 bg-[#071529]">
          <video
            ref={heroVideoRef}
            src={EDITORIAL_MEDIA.heroVideo}
            poster={heroPosterUrl}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            aria-label="Clear Impact Services advisory and consulting teams collaborating"
            className="w-full h-full object-cover object-center lg:object-[70%_center]"
          />

          {/* Mobile bottom fade into the navy hero text section */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#071529] via-[#071529]/55 to-transparent lg:hidden"
          />

          {/* Desktop directional scrim: high-contrast left copy zone fading to clear video showcase on the right */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-0 bg-[linear-gradient(90deg,rgba(7,21,41,0.96)_0%,rgba(7,21,41,0.88)_36%,rgba(7,21,41,0.46)_57%,rgba(7,21,41,0.14)_78%,rgba(7,21,41,0.06)_100%)]"
          />

          {/* Desktop subtle top and bottom edge vignettes for crisp framing */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-0 bg-gradient-to-t from-[#071529]/90 via-transparent to-[#071529]/30"
          />
        </div>

        {/* Hero Copy */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-10 sm:pt-8 sm:pb-12 lg:py-20 xl:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 xl:col-span-6 space-y-6 text-left">
              <p className="text-sm font-semibold tracking-wide text-[#FF8A75]">
                Clear Impact Services Limited · Nigeria
              </p>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-semibold text-white tracking-tight leading-[1.06] text-balance">
                Practical expertise. Lasting impact.
              </h1>

              <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
                Clear Impact Services partners with schools, public and private organizations, youth communities, and hotels to deliver dependable educational assessment systems, practical corporate training, youth innovation programmes, and modern hospitality technology.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    const target = document.getElementById('home-business-modules');
                    if (target) {
                      target.scrollIntoView({ behavior: 'smooth' });
                    } else {
                      navigate('services');
                    }
                  }}
                  className="bg-[#C23B22] hover:bg-[#A32F1A] text-white text-sm font-semibold px-6 py-3.5 rounded-md transition-colors cursor-pointer inline-flex items-center gap-2 whitespace-nowrap shrink-0"
                >
                  <span>Explore our services</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onOpenInquiry('')}
                  className="border border-white/50 hover:border-white hover:bg-white/10 text-white text-sm font-semibold px-6 py-3.5 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Talk to our team
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Integrated 4-Practice Quick-Jump Bar */}
        <div className="relative z-10 border-t border-white/15 bg-[#071529]/80 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 text-left">
            {[
              {
                title: 'Education & Assessment',
                detail: 'WAEC E-Study, CBT, STEM, IELTS & TKT',
                page: 'education' as PageId
              },
              {
                title: 'Corporate Advisory',
                detail: 'Leadership, public sector & cybersecurity',
                page: 'advisory' as PageId
              },
              {
                title: 'Youth Development',
                detail: 'Teen Talent Arena & innovation platforms',
                page: 'projects' as PageId
              },
              {
                title: 'Hospitality Solutions',
                detail: 'Smart locks, PMS, hotel carts & maintenance',
                page: 'hospitality' as PageId
              }
            ].map((practice) => (
              <button
                key={practice.title}
                type="button"
                onClick={() => navigate(practice.page)}
                className="group text-left cursor-pointer space-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A75] rounded-sm"
              >
                <span className="text-xs font-semibold text-white group-hover:text-[#FF8A75] transition-colors inline-flex items-center gap-1">
                  <span>{practice.title}</span>
                  <ArrowRight className="w-3 h-3 opacity-70 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </span>
                <span className="block text-xs text-slate-300 leading-snug">
                  {practice.detail}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. CUSTOMER-FOCUSED PRACTICES
         ===================================================================== */}
      <section id="home-business-modules" className="bg-white py-14 lg:py-16 border-b border-[#E4DDD1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 text-left">
          <ScrollReveal className="max-w-3xl space-y-2.5">
            <span className="text-xs font-semibold tracking-wide text-[#C23B22] block">
              What We Do
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B2545] tracking-tight">
              Customer-focused practices built around real operational needs.
            </h2>
            <p className="text-base text-[#4A5A70] leading-relaxed">
              Whether equipping a school for digital testing, building organizational capacity, mentoring young innovators, or modernizing a hotel property, each practice pairs technical implementation with people development.
            </p>
          </ScrollReveal>

          {/* 1st — Education & Assessment Solutions */}
          <ScrollReveal as="article" className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center border-t border-[#E4DDD1] pt-10">
            <div className="lg:col-span-5">
              <EditableImage
                slotId="home-practice-education"
                fallbackSrc={EDITORIAL_MEDIA.homeEducationStudents}
                fallbackAlt="African students collaborating around a laptop during a digital learning and assessment session"
                defaultAspectClass="aspect-[4/3]"
                containerClassName="rounded-lg border border-[#E4DDD1] bg-[#FAF8F4]"
              />
            </div>

            <div className="lg:col-span-7 space-y-5">
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B2545]">
                Education &amp; Assessment Solutions
              </h3>

              <p className="text-base text-[#334660] leading-relaxed max-w-2xl">
                Supporting schools, educators, and candidates with computerized testing labs, WAEC E-Study and verification platforms delivered alongside Sidmach Technologies, Secondary STEM Enterprise Challenges, IELTS preparation, and Cambridge TKT support.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-[#334660]">
                {[
                  'WAEC E-Study & verification integration',
                  'Computer-based test (CBT) centre setup',
                  'Secondary STEM Enterprise Challenge',
                  'IELTS & Cambridge TKT educator support'
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#087A55] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => navigate('education')}
                  className="bg-[#0B2545] hover:bg-[#07111F] text-white text-sm font-semibold px-5 py-2.5 rounded-md transition-colors cursor-pointer inline-flex items-center gap-2"
                >
                  <span>Explore Education &amp; Assessment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenInquiry('Education & Assessment Solutions')}
                  className="text-sm font-semibold text-[#C23B22] hover:text-[#A32F1A] cursor-pointer"
                >
                  Enquire on education →
                </button>
              </div>
            </div>
          </ScrollReveal>

          {/* 2nd — Corporate Advisory & Public Sector */}
          <ScrollReveal as="article" className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center border-t border-[#E4DDD1] pt-12">
            <div className="lg:col-span-7 order-2 lg:order-1 space-y-5">
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2545]">
                Corporate &amp; Public Sector Advisory
              </h3>

              <p className="text-base text-[#334660] leading-relaxed max-w-2xl">
                Advisory and workforce development for businesses and public-sector institutions—spanning operational excellence, executive leadership cohorts, IT security and cybersecurity awareness with Smart-Host USA, and brand communications.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-[#334660]">
                {[
                  'Operational excellence & lean workflows',
                  'Executive leadership & public sector reform',
                  'Cybersecurity awareness & IT consulting',
                  'Web platforms, branding & communications'
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#087A55] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => navigate('advisory')}
                  className="bg-[#0B2545] hover:bg-[#07111F] text-white text-sm font-semibold px-5 py-2.5 rounded-md transition-colors cursor-pointer inline-flex items-center gap-2"
                >
                  <span>Explore Corporate Advisory</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenInquiry('Corporate Advisory')}
                  className="text-sm font-semibold text-[#C23B22] hover:text-[#A32F1A] cursor-pointer"
                >
                  Enquire on advisory →
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 order-1 lg:order-2">
              <EditableImage
                slotId="home-practice-advisory"
                fallbackSrc={EDITORIAL_MEDIA.homeAdvisoryBoardroom}
                fallbackAlt="Nigerian corporate and public-sector executives collaborating in a boardroom strategy session"
                defaultAspectClass="aspect-[4/3]"
                containerClassName="rounded-lg border border-[#E4DDD1] bg-[#FAF8F4]"
              />
            </div>
          </ScrollReveal>

          {/* 3rd — Youth Development & Initiatives */}
          <ScrollReveal as="article" className="bg-[#FAF8F4] border border-[#E4DDD1] rounded-lg p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-5">
              <EditableImage
                slotId="home-practice-youth"
                fallbackSrc={EDITORIAL_MEDIA.homeYouthCohort}
                fallbackAlt="African youth programme participants smiling together outdoors at a leadership initiative"
                defaultAspectClass="aspect-[4/3]"
                containerClassName="rounded-lg border border-[#E4DDD1] bg-white"
                imgClassName="object-top"
              />
            </div>

            <div className="lg:col-span-7 space-y-5">
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B2545]">
                Youth Development &amp; Initiatives
              </h3>

              <p className="text-base text-[#334660] leading-relaxed max-w-2xl">
                Structured youth innovation and talent discovery programmes—including Teen Talent Arena and student enterprise showcases—focused on creative problem-solving, software logic, debate, mentorship, and practical communication skills.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-[#334660]">
                {[
                  'Teen Talent Arena youth platform',
                  'Applied STEM & student enterprise showcases',
                  'Creative problem-solving & software logic',
                  'Debate, mentorship & leadership readiness'
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#087A55] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => navigate('projects')}
                  className="bg-[#0B2545] hover:bg-[#07111F] text-white text-sm font-semibold px-5 py-2.5 rounded-md transition-colors cursor-pointer inline-flex items-center gap-2"
                >
                  <span>Explore Youth Initiatives</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenInquiry('Youth Development & Initiatives')}
                  className="text-sm font-semibold text-[#C23B22] hover:text-[#A32F1A] cursor-pointer"
                >
                  Enquire on youth programmes →
                </button>
              </div>
            </div>
          </ScrollReveal>

          {/* 4th — Hospitality Solutions */}
          <ScrollReveal as="article" className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center border-t border-[#E4DDD1] pt-12">
            <div className="lg:col-span-7 order-2 lg:order-1 space-y-5">
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2545]">
                Hospitality Solutions
              </h3>

              <p className="text-base text-[#334660] leading-relaxed max-w-2xl">
                End-to-end systems, equipment, and technical support for new and existing hotels—covering RFID and mobile smart door locks, PMS &amp; POS software, housekeeping and luggage carts, staff training, and preventive maintenance for locks, safes, PBX telephony, and CCTV.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-[#334660]">
                {[
                  'Smart locks, PMS, POS & hotel Wi-Fi',
                  'Housekeeping, luggage & dining carts',
                  'Smart lock, safe, PBX & CCTV maintenance',
                  'Pre-opening setup & front-desk training'
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#087A55] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => navigate('hospitality')}
                  className="bg-[#0B2545] hover:bg-[#07111F] text-white text-sm font-semibold px-5 py-2.5 rounded-md transition-colors cursor-pointer inline-flex items-center gap-2"
                >
                  <span>Explore Hospitality Solutions</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenInquiry('Hospitality Solutions')}
                  className="text-sm font-semibold text-[#C23B22] hover:text-[#A32F1A] cursor-pointer"
                >
                  Enquire on hospitality →
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 order-1 lg:order-2">
              <EditableImage
                slotId="home-practice-hospitality"
                fallbackSrc={EDITORIAL_MEDIA.hospitalityLock}
                fallbackAlt="Commercial smart RFID hotel door lock installed on a timber guest suite door"
                defaultAspectClass="aspect-[4/3]"
                containerClassName="rounded-lg border border-[#E4DDD1] bg-[#FAF8F4]"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* =====================================================================
          3. COMPACT INTERACTIVE PROJECTS INDEX (CLICK TO EXPAND DETAILS)
         ===================================================================== */}
      <section className="bg-[#FAF8F4] py-14 lg:py-16 border-b border-[#E4DDD1]">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-left">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <span className="text-xs font-semibold tracking-wide text-[#C23B22] block">
                Flagship Programmes &amp; Projects
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B2545] tracking-tight">
                Select a project to inspect its scope and delivery focus.
              </h2>
            </div>

            <button
              type="button"
              onClick={() => navigate('projects')}
              className="self-start sm:self-auto text-sm font-semibold text-[#0B2545] hover:text-[#C23B22] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>View full projects page</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="bg-white border border-[#E4DDD1] rounded-lg divide-y divide-[#EEE8DE]">
            {PROJECTS_EVENTS.map((project, index) => {
              const isOpen = expandedProjectId === project.id;
              const panelId = `home-project-panel-${project.id}`;
              return (
                <div key={project.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setExpandedProjectId(isOpen ? null : project.id)}
                    className="w-full px-5 sm:px-7 py-4 sm:py-5 text-left flex items-center justify-between gap-4 hover:bg-[#FAF8F4]/70 transition-colors cursor-pointer group"
                  >
                    <div className="min-w-0 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
                      <span className="text-xs font-semibold tabular-nums text-[#C23B22] shrink-0">
                        0{index + 1}.
                      </span>
                      <div className="min-w-0 space-y-0.5">
                        <h3 className="font-display text-base sm:text-lg font-semibold text-[#0B2545] group-hover:text-[#C23B22] transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-xs text-[#4A5A70]">
                          <span>{getCategoryName(project.category)}</span>
                          <span aria-hidden="true"> · </span>
                          <span>{project.location}</span>
                          <span aria-hidden="true"> · </span>
                          <span>{project.year}</span>
                        </p>
                      </div>
                    </div>

                    <ChevronDown
                      className={`w-5 h-5 text-[#4A5A70] group-hover:text-[#0B2545] shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-[#C23B22]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={panelId}
                      className="px-5 sm:px-7 pb-5 sm:pb-6 pt-1 bg-[#FAF8F4]/50 border-t border-[#EEE8DE] space-y-4 animate-fade-in"
                    >
                      <p className="text-sm sm:text-base text-[#334660] leading-relaxed max-w-3xl sm:pl-9">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap items-center gap-4 sm:pl-9 text-xs sm:text-sm font-semibold">
                        <button
                          type="button"
                          onClick={() => onOpenInquiry(`Project Enquiry: ${project.title}`)}
                          className="text-[#C23B22] hover:text-[#A32F1A] inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <span>Discuss similar project</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => navigate('projects')}
                          className="text-[#0B2545] hover:text-[#C23B22] cursor-pointer"
                        >
                          Open Projects &amp; Initiatives →
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </ScrollReveal>
      </section>

      {/* =====================================================================
          4. PURPOSEFUL NAVY SECTION: COMPANY & APPROACH
         ===================================================================== */}
      <section className="bg-[#0B2545] text-white py-14 lg:py-18">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start text-left">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-semibold tracking-wide text-[#EF5A3F] block">
              Company &amp; Approach
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight leading-tight">
              Built on professionalism, disciplined delivery, and strategic global alliances.
            </h2>
            <p className="text-base text-slate-300 leading-relaxed">
              Headquartered in Port Harcourt, Rivers State, Clear Impact Services Limited brings together technology implementation, institutional consulting, and practical workforce training so systems keep working long after handover.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => navigate('about')}
                className="bg-[#C23B22] hover:bg-[#A32F1A] text-white text-sm font-semibold px-5 py-3 rounded-md transition-colors cursor-pointer inline-flex items-center gap-2"
              >
                <span>About CISL &amp; Team Directory</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('partners')}
                className="border border-slate-400/50 hover:border-white text-white text-sm font-medium px-5 py-3 rounded-md transition-colors cursor-pointer"
              >
                View Strategic Alliances
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="border-t border-[#EF5A3F] pt-5 space-y-2">
              <span className="text-xs font-semibold text-slate-300">Our Vision</span>
              <p className="text-sm text-slate-200 leading-relaxed">
                To become Africa&apos;s leading impact-driven corporate, educational, and technology solutions provider, renowned for driving structural transformations across sectors.
              </p>
            </div>

            <div className="border-t border-slate-600 pt-5 space-y-2">
              <span className="text-xs font-semibold text-slate-300">Our Mission</span>
              <p className="text-sm text-slate-200 leading-relaxed">
                To deliver innovative, sustainable, and result-oriented solutions that transform organizations, schools, businesses, and communities through professionalism and state-of-the-art technology.
              </p>
            </div>

            <div className="sm:col-span-2 border-t border-slate-700 pt-5 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-300">
              <div>
                <span className="font-display font-semibold text-white block mb-1">01. Practical Scoping</span>
                Clear assessment of existing workflows, infrastructure, and institutional goals before deployment.
              </div>
              <div>
                <span className="font-display font-semibold text-white block mb-1">02. Systems &amp; Training</span>
                Pairing software and hardware commissioning with structured staff capability building.
              </div>
              <div>
                <span className="font-display font-semibold text-white block mb-1">03. Ongoing Support</span>
                Direct local follow-through from our Port Harcourt operations team.
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* =====================================================================
          5. VERIFIED STRATEGIC ALLIANCES
         ===================================================================== */}
      <section className="bg-white py-14 lg:py-16 border-b border-[#E4DDD1]">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7 text-left">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-semibold tracking-wide text-[#C23B22] block">
                Strategic Alliances
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B2545]">
                Institutional channels and technology collaborations.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('partners')}
              className="text-sm font-semibold text-[#0B2545] hover:text-[#C23B22] inline-flex items-center gap-1.5 cursor-pointer self-start md:self-auto"
            >
              <span>Inspect alliance scopes</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="border border-[#E4DDD1] bg-white rounded-md p-4 flex items-center justify-center min-h-[88px]">
              <SidmachLogo className="h-10" />
            </div>
            <div className="border border-[#E4DDD1] bg-[#1B123F] rounded-md p-3.5 flex items-center justify-center min-h-[88px]">
              <img
                src="/assets/aistudio/WAEC-eStudy-App-logo.9d11927335e1bfd9cc3d_b13c4467.png"
                alt="WAEC eStudy"
                referrerPolicy="no-referrer"
                className="h-10 w-auto max-w-full object-contain"
              />
            </div>
            <div className="border border-[#E4DDD1] bg-white rounded-md p-3 flex items-center justify-center min-h-[88px]">
              <img
                src="/assets/aistudio/WAEC-Verify-Image__1__033b6d2c.png"
                alt="WAEC Verify"
                referrerPolicy="no-referrer"
                className="h-12 w-auto max-w-full object-contain"
              />
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* =====================================================================
          6. LIVE GALLERY & INSIGHTS PREVIEW
         ===================================================================== */}
      <section className="bg-[#FAF8F4] py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 text-left">
          {/* Gallery Preview */}
          <ScrollReveal className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <span className="text-xs font-semibold tracking-wide text-[#C23B22] flex items-center gap-1.5">
                  <Images className="w-3.5 h-3.5" />
                  Project Gallery
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B2545]">
                  Highlights across education, training, youth &amp; hospitality
                </h2>
              </div>
              <button
                type="button"
                onClick={() => navigate('gallery')}
                className="text-sm font-semibold text-[#0B2545] hover:text-[#C23B22] inline-flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
              >
                <span>Open full gallery</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {previewGallery.map((item) => {
                const extraCount = item.photoCount ?? item.galleryImages?.length ?? 0;
                const totalPhotos = extraCount + (item.imageUrl ? 1 : 0);
                return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate('gallery')}
                  className="bg-white border border-[#E4DDD1] rounded-lg overflow-hidden text-left group hover:border-[#0B2545] transition-colors cursor-pointer flex flex-col"
                >
                  <div className="aspect-[16/10] w-full bg-[#EFE9DD] relative overflow-hidden border-b border-[#E4DDD1]">
                    {item.imageUrl ? (
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-103"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[#4A5A70]">
                        <Images className="w-6 h-6" />
                      </div>
                    )}
                    {extraCount > 0 && (
                      <div className="absolute top-3 right-3 px-2.5 py-1 rounded bg-[#0B2545]/90 text-[11px] font-semibold text-white flex items-center gap-1.5 tabular-nums">
                        <Images className="w-3.5 h-3.5 text-[#EF5A3F]" aria-hidden="true" />
                        <span>{totalPhotos} photos</span>
                      </div>
                    )}
                  </div>
                  <div className="p-5 space-y-1.5">
                    <div className="flex items-center justify-between text-xs text-[#4A5A70]">
                      <span className="flex items-center gap-1 truncate">
                        <MapPin className="w-3 h-3 text-[#C23B22] shrink-0" />
                        {item.location}
                      </span>
                      <span className="capitalize text-[11px] text-[#0B2545] font-semibold">
                        {item.category}
                      </span>
                    </div>
                    <h3 className="font-display font-semibold text-base text-[#0B2545] group-hover:text-[#C23B22] transition-colors line-clamp-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#4A5A70] line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </button>
                );
              })}
            </div>
          </ScrollReveal>

          {/* Insights / Articles Preview */}
          <ScrollReveal className="space-y-8 pt-10 border-t border-[#E4DDD1]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <span className="text-xs font-semibold tracking-wide text-[#C23B22] flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" />
                  Insights &amp; Briefings
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B2545]">
                  Practical perspectives from our consulting &amp; technology desks
                </h2>
              </div>
              <button
                type="button"
                onClick={() => navigate('blog')}
                className="text-sm font-semibold text-[#0B2545] hover:text-[#C23B22] inline-flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
              >
                <span>Read all insights</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {previewArticles.map((article) => (
                <button
                  key={article.id}
                  type="button"
                  onClick={() => navigate('blog')}
                  className="bg-white border border-[#E4DDD1] rounded-lg p-6 text-left group hover:border-[#0B2545] transition-colors cursor-pointer flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-2 text-xs text-[#4A5A70] tabular-nums">
                      <span className="text-[#C23B22] font-semibold">
                        {article.category}
                      </span>
                      <span>·</span>
                      <span>{article.date}</span>
                    </div>
                    <h3 className="font-display font-semibold text-lg text-[#0B2545] group-hover:text-[#C23B22] transition-colors leading-snug line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-sm text-[#4A5A70] leading-relaxed line-clamp-3">
                      {article.summary}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#EEE8DE] flex items-center justify-between text-xs font-semibold text-[#0B2545]">
                    <span className="text-[#4A5A70] font-normal">{article.author}</span>
                    <span className="group-hover:text-[#C23B22] inline-flex items-center gap-1">
                      Read briefing <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
