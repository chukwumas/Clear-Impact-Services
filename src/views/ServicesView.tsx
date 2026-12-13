/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  Briefcase,
  GraduationCap,
  Globe,
  Shield,
  Palette,
  Hotel,
  HelpCircle,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import { CORE_SERVICES, TRAINING_PROGRAMS, PROJECTS_EVENTS } from '../data';
import { WaecEStudyLogo, WaecVerifyLogo } from '../components/PartnerLogos';
import { PageId } from '../types';
import ScrollReveal from '../components/ScrollReveal';
import EditableImage from '../components/EditableImage';

type ServicesTab = 'pillars' | 'waec' | 'training' | 'projects';
type ProjectCategory = 'all' | 'hospitality' | 'academic' | 'corporate' | 'youth';

interface ServicesViewProps {
  onOpenInquiry: (service?: string) => void;
  setActivePage?: (page: PageId) => void;
  initialTab?: ServicesTab;
}

export default function ServicesView({
  onOpenInquiry,
  setActivePage,
  initialTab = 'pillars'
}: ServicesViewProps) {
  const [activeTab, setActiveTab] = useState<ServicesTab>(initialTab);
  const [projectCat, setProjectCat] = useState<ProjectCategory>('all');

  const navigate = (page: PageId) => {
    if (setActivePage) {
      setActivePage(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const getIcon = (id: string) => {
    switch (id) {
      case 'consulting':
        return <Briefcase className="w-5 h-5 text-[#C23B22]" />;
      case 'digital-learning':
        return <GraduationCap className="w-5 h-5 text-[#087A55]" />;
      case 'hospitality':
        return <Hotel className="w-5 h-5 text-[#C23B22]" />;
      case 'international-exams':
        return <Globe className="w-5 h-5 text-[#0B2545]" />;
      case 'cybersecurity':
        return <Shield className="w-5 h-5 text-[#087A55]" />;
      case 'branding':
        return <Palette className="w-5 h-5 text-[#0B2545]" />;
      default:
        return <HelpCircle className="w-5 h-5 text-[#C23B22]" />;
    }
  };

  const getModuleTarget = (id: string): PageId => {
    if (id === 'hospitality') return 'hospitality';
    if (id === 'digital-learning' || id === 'international-exams') return 'education';
    return 'advisory';
  };

  const waecPlans = [
    {
      title: 'Students & Private Candidates',
      desc: 'Structured revision diagnostics, syllabus-aligned practice, and computerized mock tests.',
      tierLabel: 'Individual Access',
      features: [
        'West African Senior School syllabus coverage',
        'Topic-level diagnostic feedback',
        'Worked step-by-step explanations',
        'Timed computer-based test practice'
      ]
    },
    {
      title: 'Secondary Schools & CBT Centres',
      desc: 'Institutional provisioning paired with teacher oversight and assessment lab setup.',
      tierLabel: 'Institutional License',
      features: [
        'School administrator & teacher monitoring dashboard',
        'Bulk student access provisioning',
        'Configurable mock continuous assessments',
        'Cambridge TKT teacher support option'
      ]
    },
    {
      title: 'State Ministries & Sponsors',
      desc: 'Coordinated district deployment for public school networks and sponsored CSR education initiatives.',
      tierLabel: 'Multi-School Framework',
      features: [
        'Regional coordination & school onboarding',
        'Electronic result verification integration',
        'CBT centre readiness assessment',
        'Educator capacity workshops'
      ]
    }
  ];

  const filteredProjects = PROJECTS_EVENTS.filter((p) =>
    projectCat === 'all' ? true : p.category === projectCat
  );

  return (
    <div className="animate-fade-in font-sans text-[#0B2545]">
      {/* Header Band */}
      <section className="bg-[#0B2545] text-white py-16 sm:py-20 border-b border-[#183862]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-5">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#EF5A3F] block">
            Complete Capability Directory
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white">
            Solutions Matrix
          </h1>
          <p className="text-base text-slate-300 max-w-2xl leading-relaxed">
            Explore all six service pillars across Education &amp; Assessment, Corporate Advisory, Youth Initiatives, and Hospitality Solutions, or jump directly to any division&apos;s dedicated page.
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            {[
              { id: 'pillars', label: 'All Service Pillars' },
              { id: 'waec', label: 'WAEC & Sidmach Suite' },
              { id: 'training', label: 'Training Programmes' },
              { id: 'projects', label: 'Selected Projects' }
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as ServicesTab)}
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
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
          {activeTab === 'pillars' && (
            <div className="space-y-10 animate-fade-in">
              {/* Quick Links to Dedicated Practices */}
              {setActivePage && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pb-6 border-b border-[#E4DDD1]">
                  <button
                    type="button"
                    onClick={() => navigate('education')}
                    className="bg-white border border-[#E4DDD1] hover:border-[#0B2545] rounded-md p-4 text-left flex items-center justify-between cursor-pointer transition-colors"
                  >
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#C23B22] block">Academic &amp; STEM</span>
                      <span className="font-display font-semibold text-sm text-[#0B2545]">Education &amp; Assessment</span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#0B2545] shrink-0" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('advisory')}
                    className="bg-white border border-[#E4DDD1] hover:border-[#0B2545] rounded-md p-4 text-left flex items-center justify-between cursor-pointer transition-colors"
                  >
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#C23B22] block">Corporate &amp; Public Sector</span>
                      <span className="font-display font-semibold text-sm text-[#0B2545]">Corporate Advisory</span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#0B2545] shrink-0" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('projects')}
                    className="bg-white border border-[#E4DDD1] hover:border-[#0B2545] rounded-md p-4 text-left flex items-center justify-between cursor-pointer transition-colors"
                  >
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#C23B22] block">Youth Initiatives</span>
                      <span className="font-display font-semibold text-sm text-[#0B2545]">Youth Development</span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#0B2545] shrink-0" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('hospitality')}
                    className="bg-white border border-[#E4DDD1] hover:border-[#0B2545] rounded-md p-4 text-left flex items-center justify-between cursor-pointer transition-colors"
                  >
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#C23B22] block">Hotel Technology</span>
                      <span className="font-display font-semibold text-sm text-[#0B2545]">Hospitality Solutions</span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#0B2545] shrink-0" />
                  </button>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {CORE_SERVICES.map((pillar) => {
                  const targetPage = getModuleTarget(pillar.id);
                  return (
                    <div
                      key={pillar.id}
                      className="bg-white border border-[#E4DDD1] rounded-lg overflow-hidden flex flex-col justify-between"
                    >
                      <div>
                        <EditableImage
                          slotId={`service-${pillar.id}`}
                          fallbackSrc={pillar.imageUrl}
                          alt={pillar.title}
                          defaultAspectClass="aspect-[16/9]"
                          className="bg-[#EFE9DD] border-b border-[#E4DDD1]"
                        />
                        <div className="p-6 sm:p-7 space-y-4">
                          <div className="w-10 h-10 rounded-md bg-[#FAF8F4] border border-[#E4DDD1] flex items-center justify-center">
                            {getIcon(pillar.id)}
                          </div>
                          <div>
                            <h2 className="font-display text-xl font-semibold text-[#0B2545]">
                              {pillar.title}
                            </h2>
                            <p className="text-sm text-[#4A5A70] mt-2 leading-relaxed">
                              {pillar.shortDescription}
                            </p>
                          </div>

                          <div className="pt-3 border-t border-[#EEE8DE] space-y-2">
                            <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#4A5A70] block">
                              Core Capabilities
                            </span>
                            {pillar.details.slice(0, 5).map((detail) => (
                              <div key={detail} className="flex items-start gap-2 text-xs text-[#334660]">
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#087A55] shrink-0 mt-0.5" />
                                <span>{detail}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="px-6 sm:px-7 py-4 border-t border-[#EEE8DE] flex items-center justify-between text-xs font-semibold">
                        <button
                          type="button"
                          onClick={() => navigate(targetPage)}
                          className="text-[#0B2545] hover:text-[#C23B22] inline-flex items-center gap-1 cursor-pointer"
                        >
                          <span>View module</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenInquiry(pillar.title)}
                          className="text-[#C23B22] hover:text-[#A32F1A] cursor-pointer"
                        >
                          Enquire
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'waec' && (
            <div className="space-y-10 animate-fade-in">
              <div className="bg-white border border-[#E4DDD1] rounded-lg p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8 space-y-3">
                  <span className="text-xs uppercase tracking-[0.12em] text-[#087A55] font-semibold block">
                    Sidmach Technologies Partnership
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B2545]">
                    WAEC E-Study &amp; Verification Suite
                  </h2>
                  <p className="text-sm sm:text-base text-[#334660] leading-relaxed max-w-2xl">
                    Clear Impact Services Limited helps secondary schools, learning centres, and candidates deploy WAEC E-Study digital preparation software and electronic result verification tools.
                  </p>
                </div>
                <div className="lg:col-span-4 flex flex-wrap gap-3 justify-start lg:justify-end">
                  <div className="p-3 rounded-md bg-[#FAF8F4] border border-[#E4DDD1]">
                    <WaecEStudyLogo className="h-9" />
                  </div>
                  <div className="p-3 rounded-md bg-[#FAF8F4] border border-[#E4DDD1]">
                    <WaecVerifyLogo className="h-9" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {waecPlans.map((plan) => (
                  <div
                    key={plan.title}
                    className="bg-white border border-[#E4DDD1] rounded-lg p-6 sm:p-7 flex flex-col justify-between space-y-6"
                  >
                    <div className="space-y-3">
                      <span className="text-xs uppercase tracking-[0.12em] text-[#087A55] font-semibold block">
                        {plan.tierLabel}
                      </span>
                      <h3 className="font-display text-xl font-semibold text-[#0B2545]">
                        {plan.title}
                      </h3>
                      <p className="text-sm text-[#4A5A70] leading-relaxed">{plan.desc}</p>
                      <div className="pt-3 border-t border-[#EEE8DE] space-y-2">
                        {plan.features.map((feat) => (
                          <div key={feat} className="flex items-start gap-2 text-xs text-[#334660]">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#087A55] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenInquiry(`WAEC Suite — ${plan.title}`)}
                      className="w-full bg-[#0B2545] hover:bg-[#07111F] text-white font-semibold text-xs py-3 rounded-md transition-colors cursor-pointer"
                    >
                      Request Onboarding Information
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'training' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in">
              {TRAINING_PROGRAMS.map((prog) => (
                <div
                  key={prog.id}
                  className="bg-white border border-[#E4DDD1] rounded-lg overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <EditableImage
                      slotId={`training-${prog.id}`}
                      fallbackSrc={prog.imageUrl}
                      alt={prog.title}
                      defaultAspectClass="aspect-[16/9]"
                      className="bg-[#EFE9DD] border-b border-[#E4DDD1]"
                    />
                    <div className="p-6 space-y-3">
                      <span className="text-xs uppercase tracking-[0.1em] text-[#C23B22] font-semibold block tabular-nums">
                        {prog.duration}
                      </span>
                      <h3 className="font-display text-lg font-semibold text-[#0B2545]">
                        {prog.title}
                      </h3>
                      <p className="text-xs text-[#4A5A70] leading-relaxed">
                        {prog.description}
                      </p>
                      <div className="pt-3 border-t border-[#EEE8DE] space-y-1.5">
                        {prog.curriculum.map((c) => (
                          <div key={c} className="flex items-start gap-2 text-xs text-[#334660]">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#087A55] shrink-0 mt-0.5" />
                            <span>{c}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="px-6 pb-6">
                    <button
                      type="button"
                      onClick={() => onOpenInquiry(`Training Programme — ${prog.title}`)}
                      className="w-full bg-[#0B2545] hover:bg-[#07111F] text-white font-semibold text-xs py-2.5 rounded-md transition-colors cursor-pointer"
                    >
                      Request Training Proposal
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'projects' && (
            <div className="space-y-8 animate-fade-in">
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'all', label: 'All Projects' },
                  { id: 'academic', label: 'Academic & STEM' },
                  { id: 'corporate', label: 'Corporate & Public Sector' },
                  { id: 'youth', label: 'Youth Development' },
                  { id: 'hospitality', label: 'Hospitality Technology' }
                ].map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setProjectCat(cat.id as ProjectCategory)}
                    className={`px-3.5 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer border ${
                      projectCat === cat.id
                        ? 'bg-[#0B2545] text-white border-[#0B2545]'
                        : 'bg-white text-[#334660] border-[#D7CFC2] hover:border-[#0B2545]'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredProjects.map((project) => (
                  <div
                    key={project.id}
                    className="bg-white border border-[#E4DDD1] rounded-lg overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <EditableImage
                        slotId={`project-${project.id}`}
                        fallbackSrc={project.imageUrl}
                        alt={project.title}
                        defaultAspectClass="aspect-[16/9]"
                        className="bg-[#EFE9DD] border-b border-[#E4DDD1]"
                      />
                      <div className="p-6 space-y-2">
                        <div className="flex items-center justify-between text-xs font-medium text-[#4A5A70] tabular-nums">
                          <span>{project.location}</span>
                          <span className="font-semibold text-[#0B2545]">{project.year}</span>
                        </div>
                        <h3 className="font-display text-lg font-semibold text-[#0B2545]">
                          {project.title}
                        </h3>
                        <p className="text-sm text-[#4A5A70] leading-relaxed">
                          {project.description}
                        </p>
                      </div>
                    </div>
                    <div className="px-6 pb-6">
                      <button
                        type="button"
                        onClick={() => onOpenInquiry(`Project Enquiry — ${project.title}`)}
                        className="text-xs font-semibold text-[#C23B22] hover:text-[#A32F1A] inline-flex items-center gap-1 cursor-pointer"
                      >
                        <span>Enquire on this programme</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </ScrollReveal>
      </div>
    </div>
  );
}
