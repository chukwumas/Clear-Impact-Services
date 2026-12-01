/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, MapPin, Images, BookOpen } from 'lucide-react';
import { BlogArticle, GalleryItem, PageId, ProjectEvent } from '../types';
import { CONTACT_INFO, EDITORIAL_MEDIA, PROJECTS_EVENTS } from '../data';
import {
  SidmachLogo,
  BritishCouncilLogo,
  SmartHostLogo,
  NUSAEmblem,
  WaecEStudyLogo,
  WaecVerifyLogo
} from '../components/PartnerLogos';

interface HomeViewProps {
  setActivePage: (page: PageId) => void;
  onOpenInquiry: (service?: string) => void;
  galleryItems: GalleryItem[];
  articles: BlogArticle[];
}

type ProjectFilter = 'all' | 'hospitality' | 'academic' | 'corporate' | 'youth';

export default function HomeView({
  setActivePage,
  onOpenInquiry,
  galleryItems,
  articles
}: HomeViewProps) {
  const [projectFilter, setProjectFilter] = useState<ProjectFilter>('all');

  const navigate = (page: PageId) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredProjects = PROJECTS_EVENTS.filter((p) =>
    projectFilter === 'all' ? true : p.category === projectFilter
  );

  const previewGallery = galleryItems.slice(0, 3);
  const previewArticles = articles.slice(0, 3);

  const projectCategoryLabels: { id: ProjectFilter; label: string }[] = [
    { id: 'all', label: 'All Projects' },
    { id: 'academic', label: 'Academic & STEM' },
    { id: 'corporate', label: 'Corporate & Public Sector' },
    { id: 'youth', label: 'Youth Development' },
    { id: 'hospitality', label: 'Hospitality' }
  ];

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
          1. EDITORIAL HERO
         ===================================================================== */}
      <section className="bg-[#FAF8F4] border-b border-[#E4DDD1] py-14 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-6 text-left">
            <p className="font-mono text-xs uppercase tracking-widest text-[#EF5A3F] font-semibold">
              Clear Impact Services Limited · Nigeria
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-extrabold text-[#0B2545] tracking-tight leading-[1.08]">
              Practical expertise. Lasting impact.
            </h1>

            <p className="text-base sm:text-lg text-[#334660] leading-relaxed max-w-xl">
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
                className="bg-[#0B2545] hover:bg-[#07111F] text-white text-sm font-semibold px-6 py-3.5 rounded-md transition-colors cursor-pointer inline-flex items-center gap-2"
              >
                <span>Explore our services</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onOpenInquiry('')}
                className="border border-[#0B2545] hover:bg-[#0B2545] text-[#0B2545] hover:text-white text-sm font-semibold px-6 py-3.5 rounded-md transition-colors cursor-pointer"
              >
                Talk to our team
              </button>
            </div>

            <div className="pt-6 border-t border-[#E4DDD1] grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-[#4A5A70]">
              <div>
                <span className="font-semibold text-[#0B2545] block">Education &amp; Assessment</span>
                WAEC E-Study, CBT, STEM, IELTS &amp; TKT
              </div>
              <div>
                <span className="font-semibold text-[#0B2545] block">Corporate Advisory</span>
                Leadership, public sector &amp; cybersecurity
              </div>
              <div>
                <span className="font-semibold text-[#0B2545] block">Youth Development</span>
                Teen Talent Arena &amp; innovation platforms
              </div>
              <div>
                <span className="font-semibold text-[#0B2545] block">Hospitality Solutions</span>
                Smart locks, PMS &amp; staff standards
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="space-y-3">
              <div className="rounded-lg overflow-hidden border border-[#E4DDD1] bg-[#EFE9DD] aspect-[4/3]">
                <img
                  src={EDITORIAL_MEDIA.heroEnterprise}
                  alt="Clear Impact Services leadership and advisory team collaborating in Port Harcourt"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
              <figcaption className="flex items-center justify-between text-xs text-[#4A5A70] px-1">
                <span>Advisory, systems deployment & institutional capability</span>
                <span className="font-mono">Port Harcourt · Nigeria</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. CUSTOMER-FOCUSED PRACTICES
         ===================================================================== */}
      <section id="home-business-modules" className="bg-white py-20 lg:py-24 border-b border-[#E4DDD1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 text-left">
          <div className="max-w-3xl space-y-3">
            <span className="font-mono text-xs uppercase tracking-widest text-[#EF5A3F] font-semibold block">
              What We Do
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B2545] tracking-tight">
              Customer-focused practices built around real operational needs.
            </h2>
            <p className="text-base text-[#4A5A70] leading-relaxed">
              Whether equipping a school for digital testing, building organizational capacity, mentoring young innovators, or modernizing a hotel property, each practice pairs technical implementation with people development.
            </p>
          </div>

          {/* 1st — Education & Assessment Solutions */}
          <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center border-t border-[#E4DDD1] pt-12">
            <div className="lg:col-span-5">
              <div className="rounded-lg overflow-hidden border border-[#E4DDD1] bg-[#FAF8F4] aspect-[4/3]">
                <img
                  src={EDITORIAL_MEDIA.educationCbt}
                  alt="Nigerian secondary school students learning inside a digital CBT workstation room"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2545]">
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
                  className="text-sm font-semibold text-[#EF5A3F] hover:text-[#D9482E] cursor-pointer"
                >
                  Enquire on education →
                </button>
              </div>
            </div>
          </article>

          {/* 2nd — Corporate Advisory & Public Sector */}
          <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center border-t border-[#E4DDD1] pt-12">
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
                  className="text-sm font-semibold text-[#EF5A3F] hover:text-[#D9482E] cursor-pointer"
                >
                  Enquire on advisory →
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 order-1 lg:order-2">
              <div className="rounded-lg overflow-hidden border border-[#E4DDD1] bg-[#FAF8F4] aspect-[4/3]">
                <img
                  src={EDITORIAL_MEDIA.corporateAdvisory}
                  alt="Senior professionals participating in an executive strategy and training session"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
            </div>
          </article>

          {/* 3rd — Youth Development & Initiatives */}
          <article className="bg-[#FAF8F4] border border-[#E4DDD1] rounded-lg p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-lg overflow-hidden border border-[#E4DDD1] bg-white aspect-[4/3]">
                <img
                  src={EDITORIAL_MEDIA.teenTalent}
                  alt="Secondary school students presenting applied innovation concepts at Teen Talent Arena"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2545]">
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
                  className="text-sm font-semibold text-[#EF5A3F] hover:text-[#D9482E] cursor-pointer"
                >
                  Enquire on youth programmes →
                </button>
              </div>
            </div>
          </article>

          {/* 4th — Hospitality Solutions */}
          <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center border-t border-[#E4DDD1] pt-12">
            <div className="lg:col-span-7 order-2 lg:order-1 space-y-5">
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2545]">
                Hospitality Solutions
              </h3>

              <p className="text-base text-[#334660] leading-relaxed max-w-2xl">
                End-to-end systems and operational standards for new and existing hotels—covering keyless RFID and mobile smart door locks, Property Management Software (PMS), zoned access control, equipment procurement, and front-desk staff training.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-[#334660]">
                {[
                  'Smart locks & keyless room access',
                  'Cloud hotel management software (PMS)',
                  'Retrofit upgrades & new hotel commissioning',
                  'Front-desk service & systems training'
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
                  className="text-sm font-semibold text-[#EF5A3F] hover:text-[#D9482E] cursor-pointer"
                >
                  Enquire on hospitality →
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 order-1 lg:order-2">
              <div className="rounded-lg overflow-hidden border border-[#E4DDD1] bg-[#FAF8F4] aspect-[4/3]">
                <img
                  src={EDITORIAL_MEDIA.hospitalityLock}
                  alt="Commercial smart RFID hotel door lock installed on a timber guest suite door"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* =====================================================================
          3. SELECTED PROJECTS (WITH WORKING CATEGORY FILTER)
         ===================================================================== */}
      <section className="bg-[#FAF8F4] py-20 lg:py-24 border-b border-[#E4DDD1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 text-left">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="font-mono text-xs uppercase tracking-widest text-[#EF5A3F] font-semibold block">
                Selected Work &amp; Programmes
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B2545] tracking-tight">
                Projects and initiatives across our core sectors.
              </h2>
            </div>

            <button
              type="button"
              onClick={() => navigate('projects')}
              className="self-start lg:self-auto text-sm font-semibold text-[#0B2545] hover:text-[#EF5A3F] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span>View all projects</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Working Category Filter */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by sector">
            {projectCategoryLabels.map((cat) => {
              const active = projectFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setProjectFilter(cat.id)}
                  className={`px-4 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer border ${
                    active
                      ? 'bg-[#0B2545] text-white border-[#0B2545]'
                      : 'bg-white text-[#334660] border-[#D7CFC2] hover:border-[#0B2545] hover:text-[#0B2545]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="bg-white border border-[#E4DDD1] rounded-lg overflow-hidden flex flex-col justify-between transition-colors hover:border-[#0B2545]"
              >
                <div>
                  <div className="aspect-[16/10] bg-[#EFE9DD] overflow-hidden border-b border-[#E4DDD1]">
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  </div>
                  <div className="p-6 sm:p-7 space-y-3">
                    <div className="flex items-center justify-between text-xs font-mono text-[#4A5A70]">
                      <span className="text-[#EF5A3F] font-semibold uppercase">
                        {getCategoryName(project.category)}
                      </span>
                      <span>{project.location}</span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#0B2545] leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-sm text-[#4A5A70] leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 sm:px-7 py-4 border-t border-[#EEE8DE] flex items-center justify-between text-xs">
                  <span className="font-mono text-[#4A5A70]">{project.year}</span>
                  <button
                    type="button"
                    onClick={() => onOpenInquiry(`Project Enquiry: ${project.title}`)}
                    className="font-semibold text-[#0B2545] hover:text-[#EF5A3F] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>Discuss similar project</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. PURPOSEFUL NAVY SECTION: COMPANY & APPROACH
         ===================================================================== */}
      <section className="bg-[#0B2545] text-white py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start text-left">
          <div className="lg:col-span-6 space-y-5">
            <span className="font-mono text-xs uppercase tracking-widest text-[#EF5A3F] block">
              Company &amp; Approach
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
              Built on professionalism, disciplined delivery, and strategic global alliances.
            </h2>
            <p className="text-base text-slate-300 leading-relaxed">
              Headquartered in Port Harcourt, Rivers State, Clear Impact Services Limited brings together technology implementation, institutional consulting, and practical workforce training so systems keep working long after handover.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => navigate('about')}
                className="bg-[#EF5A3F] hover:bg-[#D9482E] text-white text-sm font-semibold px-5 py-3 rounded-md transition-colors cursor-pointer inline-flex items-center gap-2"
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
              <span className="font-mono text-xs text-slate-400 uppercase tracking-wider">Our Vision</span>
              <p className="text-sm text-slate-200 leading-relaxed">
                To become Africa&apos;s leading impact-driven corporate, educational, and technology solutions provider, renowned for driving structural transformations across sectors.
              </p>
            </div>

            <div className="border-t border-slate-600 pt-5 space-y-2">
              <span className="font-mono text-xs text-slate-400 uppercase tracking-wider">Our Mission</span>
              <p className="text-sm text-slate-200 leading-relaxed">
                To deliver innovative, sustainable, and result-oriented solutions that transform organizations, schools, businesses, and communities through professionalism and state-of-the-art technology.
              </p>
            </div>

            <div className="sm:col-span-2 border-t border-slate-700 pt-5 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-300">
              <div>
                <span className="font-display font-bold text-white block mb-1">01. Practical Scoping</span>
                Clear assessment of existing workflows, infrastructure, and institutional goals before deployment.
              </div>
              <div>
                <span className="font-display font-bold text-white block mb-1">02. Systems &amp; Training</span>
                Pairing software and hardware commissioning with structured staff capability building.
              </div>
              <div>
                <span className="font-display font-bold text-white block mb-1">03. Ongoing Support</span>
                Direct local follow-through from our Port Harcourt operations team.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. VERIFIED STRATEGIC ALLIANCES
         ===================================================================== */}
      <section className="bg-white py-16 lg:py-20 border-b border-[#E4DDD1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-left">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <span className="font-mono text-xs uppercase tracking-widest text-[#EF5A3F] font-semibold block">
                Strategic Alliances
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2545]">
                Verified institutional and technology relationships.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('partners')}
              className="text-sm font-semibold text-[#0B2545] hover:text-[#EF5A3F] inline-flex items-center gap-1.5 cursor-pointer self-start md:self-auto"
            >
              <span>Inspect alliance scopes</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            <div className="border border-[#E4DDD1] bg-[#FAF8F4] rounded-md p-4 flex items-center justify-center min-h-[84px]">
              <SidmachLogo className="h-6" />
            </div>
            <div className="border border-[#E4DDD1] bg-[#FAF8F4] rounded-md p-4 flex items-center justify-center min-h-[84px]">
              <BritishCouncilLogo className="h-7" />
            </div>
            <div className="border border-[#E4DDD1] bg-[#FAF8F4] rounded-md p-4 flex items-center justify-center min-h-[84px]">
              <div className="flex items-center gap-2">
                <WaecEStudyLogo className="h-7" />
                <WaecVerifyLogo className="h-7" />
              </div>
            </div>
            <div className="border border-[#E4DDD1] bg-[#FAF8F4] rounded-md p-4 flex items-center justify-center min-h-[84px]">
              <SmartHostLogo className="h-7" />
            </div>
            <div className="col-span-2 sm:col-span-1 border border-[#E4DDD1] bg-[#FAF8F4] rounded-md p-4 flex items-center justify-center min-h-[84px]">
              <NUSAEmblem className="h-7" />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. LIVE GALLERY & INSIGHTS PREVIEW
         ===================================================================== */}
      <section className="bg-[#FAF8F4] py-20 lg:py-24 border-b border-[#E4DDD1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 text-left">
          {/* Gallery Preview */}
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <span className="font-mono text-xs uppercase tracking-widest text-[#EF5A3F] font-semibold flex items-center gap-1.5">
                  <Images className="w-3.5 h-3.5" />
                  Project Gallery
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2545]">
                  Highlights across education, training, youth &amp; hospitality
                </h2>
              </div>
              <button
                type="button"
                onClick={() => navigate('gallery')}
                className="text-sm font-semibold text-[#0B2545] hover:text-[#EF5A3F] inline-flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
              >
                <span>Open full gallery</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {previewGallery.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate('gallery')}
                  className="bg-white border border-[#E4DDD1] rounded-lg overflow-hidden text-left group hover:border-[#0B2545] transition-colors cursor-pointer flex flex-col"
                >
                  <div className="aspect-[16/10] w-full bg-[#EFE9DD] overflow-hidden border-b border-[#E4DDD1]">
                    {item.imageUrl ? (
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-103"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[#4A5A70]">
                        <Images className="w-6 h-6" />
                      </div>
                    )}
                  </div>
                  <div className="p-5 space-y-1.5">
                    <div className="flex items-center justify-between text-xs text-[#4A5A70]">
                      <span className="flex items-center gap-1 truncate">
                        <MapPin className="w-3 h-3 text-[#EF5A3F] shrink-0" />
                        {item.location}
                      </span>
                      <span className="font-mono uppercase text-[10px] text-[#0B2545] font-semibold">
                        {item.category}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-base text-[#0B2545] group-hover:text-[#EF5A3F] transition-colors line-clamp-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#4A5A70] line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Insights / Articles Preview */}
          <div className="space-y-8 pt-10 border-t border-[#E4DDD1]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <span className="font-mono text-xs uppercase tracking-widest text-[#EF5A3F] font-semibold flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" />
                  Insights &amp; Briefings
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2545]">
                  Practical perspectives from our consulting &amp; technology desks
                </h2>
              </div>
              <button
                type="button"
                onClick={() => navigate('blog')}
                className="text-sm font-semibold text-[#0B2545] hover:text-[#EF5A3F] inline-flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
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
                    <div className="flex items-center gap-2 text-xs text-[#4A5A70]">
                      <span className="font-mono uppercase text-[#EF5A3F] font-semibold">
                        {article.category}
                      </span>
                      <span>·</span>
                      <span>{article.date}</span>
                    </div>
                    <h3 className="font-display font-bold text-lg text-[#0B2545] group-hover:text-[#EF5A3F] transition-colors leading-snug line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-sm text-[#4A5A70] leading-relaxed line-clamp-3">
                      {article.summary}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#EEE8DE] flex items-center justify-between text-xs font-semibold text-[#0B2545]">
                    <span className="text-[#4A5A70] font-normal">{article.author}</span>
                    <span className="group-hover:text-[#EF5A3F] inline-flex items-center gap-1">
                      Read briefing <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. CLOSING CONTACT BAND
         ===================================================================== */}
      <section className="bg-[#F2EDE4] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8 text-left">
          <div className="space-y-2 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-widest text-[#EF5A3F] font-semibold block">
              Direct Engagement
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2545]">
              Tell us which part of your organization you want to strengthen.
            </h2>
            <p className="text-sm sm:text-base text-[#334660] leading-relaxed">
              Reach our Port Harcourt team on {CONTACT_INFO.phones[0]} or submit an enquiry specifying Education &amp; Assessment, Corporate Advisory, Youth Development, or Hospitality Solutions.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenInquiry('')}
              className="bg-[#EF5A3F] hover:bg-[#D9482E] text-white text-sm font-semibold px-6 py-3.5 rounded-md transition-colors cursor-pointer inline-flex items-center gap-2"
            >
              <span>Make an enquiry</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => navigate('contact')}
              className="bg-white border border-[#0B2545] text-[#0B2545] hover:bg-[#0B2545] hover:text-white text-sm font-semibold px-6 py-3.5 rounded-md transition-colors cursor-pointer"
            >
              Visit Contact Page
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
