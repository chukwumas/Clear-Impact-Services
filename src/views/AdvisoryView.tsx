/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Briefcase, Shield, Palette, CheckCircle2, ArrowRight } from 'lucide-react';
import { CORE_SERVICES, EDITORIAL_MEDIA, TRAINING_PROGRAMS } from '../data';
import { PageId } from '../types';
import ScrollReveal from '../components/ScrollReveal';
import EditableImage from '../components/EditableImage';

interface AdvisoryViewProps {
  onOpenInquiry: (service: string) => void;
  setActivePage?: (page: PageId) => void;
}

export default function AdvisoryView({ onOpenInquiry, setActivePage }: AdvisoryViewProps) {
  const consulting = CORE_SERVICES.find((s) => s.id === 'consulting');
  const cybersecurity = CORE_SERVICES.find((s) => s.id === 'cybersecurity');
  const branding = CORE_SERVICES.find((s) => s.id === 'branding');

  const executiveCourses = TRAINING_PROGRAMS.filter((p) => p.id !== 'tkt-prep');

  return (
    <div className="animate-fade-in font-sans text-[#0B2545]">
      {/* Purposeful Navy Hero */}
      <section className="bg-[#0B2545] text-white py-16 sm:py-20 border-b border-[#183862]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-5 text-left">
            <span className="text-xs font-semibold tracking-wide text-[#EF5A3F] block">
              Strategy, Workforce Training &amp; Technology Security
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-tight text-white">
              Corporate Advisory
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              Practical consulting, structured leadership and operational excellence programmes, cybersecurity awareness and IT advisory alongside Smart-Host USA, and corporate communications for private firms and public agencies.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onOpenInquiry('Corporate Advisory')}
                className="bg-[#C23B22] hover:bg-[#A32F1A] text-white text-sm font-semibold px-6 py-3 rounded-md transition-colors cursor-pointer inline-flex items-center gap-2"
              >
                <span>Request advisory consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              {setActivePage && (
                <button
                  type="button"
                  onClick={() => {
                    setActivePage('downloads');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="border border-slate-400/50 hover:border-white text-white text-sm font-medium px-5 py-3 rounded-md transition-colors cursor-pointer"
                >
                  Training Calendar &amp; Profile
                </button>
              )}
            </div>
          </div>

          <div className="lg:col-span-5">
            <EditableImage
              slotId="advisory-hero"
              fallbackSrc={EDITORIAL_MEDIA.advisoryBoardroomLead}
              fallbackAlt="Executive facilitator leading a corporate strategy and capacity-building workshop"
              defaultAspectClass="aspect-[4/3]"
              containerClassName="rounded-lg border border-[#1E4373] bg-[#07111F]"
            />
          </div>
        </div>
      </section>

      {/* Consulting & Executive Training Programmes */}
      <section className="bg-[#FAF8F4] py-20 border-b border-[#E4DDD1]">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 text-left">
          <div className="max-w-3xl space-y-2">
            <span className="text-xs font-semibold tracking-wide text-[#C23B22] block">
              Executive Training &amp; Consulting
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-semibold text-[#0B2545]">
              Structured programmes built for leadership and operational teams.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {executiveCourses.map((prog) => (
              <article
                key={prog.id}
                className="bg-white border border-[#E4DDD1] rounded-lg overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <EditableImage
                    slotId={`training-${prog.id}`}
                    fallbackSrc={prog.imageUrl}
                    fallbackAlt={prog.title}
                    defaultAspectClass="aspect-[16/10]"
                    containerClassName="bg-[#EFE9DD] border-b border-[#E4DDD1]"
                    imgClassName={prog.id === 'op-excellence' ? 'object-[center_62%]' : ''}
                  />
                  <div className="p-6 sm:p-8 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#4A5A70]">
                      <span className="text-[#C23B22] font-semibold">{prog.duration}</span>
                      <span>{prog.targetAudience}</span>
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-[#0B2545]">
                      {prog.title}
                    </h3>
                    <p className="text-sm text-[#334660] leading-relaxed">
                      {prog.description}
                    </p>
                    <ul className="space-y-2 pt-3 border-t border-[#EEE8DE] text-sm text-[#334660]">
                      {prog.curriculum.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#087A55] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 sm:px-8 py-4 border-t border-[#EEE8DE] bg-[#FAF8F4]">
                  <button
                    type="button"
                    onClick={() => onOpenInquiry(`Corporate Advisory — ${prog.title}`)}
                    className="text-sm font-semibold text-[#0B2545] hover:text-[#C23B22] inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Request cohort booking</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* Practice Areas: Strategy, Cybersecurity & Brand Systems */}
      <section className="bg-white py-20">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 text-left">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Practice 1: Consulting */}
            {consulting && (
              <div className="border border-[#E4DDD1] bg-[#FAF8F4] rounded-lg p-7 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <Briefcase className="w-6 h-6 text-[#C23B22]" />
                  <h3 className="font-display text-xl font-bold text-[#0B2545]">
                    {consulting.title}
                  </h3>
                  <p className="text-sm text-[#334660] leading-relaxed">
                    {consulting.shortDescription}
                  </p>
                  <ul className="space-y-2 pt-3 border-t border-[#E4DDD1] text-sm text-[#334660]">
                    {consulting.details.map((d) => (
                      <li key={d} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#087A55] shrink-0 mt-0.5" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenInquiry(consulting.title)}
                  className="text-sm font-semibold text-[#C23B22] hover:text-[#A32F1A] inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Enquire on consulting</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Practice 2: Cybersecurity & IT */}
            {cybersecurity && (
              <div className="border border-[#E4DDD1] bg-[#FAF8F4] rounded-lg p-7 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <Shield className="w-6 h-6 text-[#087A55]" />
                    <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#4A5A70]">
                      With Smart-Host USA
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#0B2545]">
                    {cybersecurity.title}
                  </h3>
                  <p className="text-sm text-[#334660] leading-relaxed">
                    {cybersecurity.shortDescription}
                  </p>
                  <ul className="space-y-2 pt-3 border-t border-[#E4DDD1] text-sm text-[#334660]">
                    {cybersecurity.details.map((d) => (
                      <li key={d} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#087A55] shrink-0 mt-0.5" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenInquiry(cybersecurity.title)}
                  className="text-sm font-semibold text-[#C23B22] hover:text-[#A32F1A] inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Enquire on security &amp; IT</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Practice 3: Media & Branding */}
            {branding && (
              <div className="border border-[#E4DDD1] bg-[#FAF8F4] rounded-lg p-7 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <Palette className="w-6 h-6 text-[#0B2545]" />
                  <h3 className="font-display text-xl font-bold text-[#0B2545]">
                    {branding.title}
                  </h3>
                  <p className="text-sm text-[#334660] leading-relaxed">
                    {branding.shortDescription}
                  </p>
                  <ul className="space-y-2 pt-3 border-t border-[#E4DDD1] text-sm text-[#334660]">
                    {branding.details.map((d) => (
                      <li key={d} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#087A55] shrink-0 mt-0.5" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenInquiry(branding.title)}
                  className="text-sm font-semibold text-[#C23B22] hover:text-[#A32F1A] inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Enquire on branding &amp; media</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          <div className="pt-6 border-t border-[#E4DDD1] flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => onOpenInquiry('Corporate Advisory')}
              className="bg-[#0B2545] hover:bg-[#07111F] text-white text-sm font-semibold px-6 py-3 rounded-md transition-colors cursor-pointer inline-flex items-center gap-2"
            >
              <span>Schedule advisory discussion</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {setActivePage && (
              <button
                type="button"
                onClick={() => {
                  setActivePage('projects');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-sm font-medium text-[#4A5A70] hover:text-[#0B2545] cursor-pointer"
              >
                Explore Youth Development &amp; Projects →
              </button>
            )}
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
