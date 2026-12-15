/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { GraduationCap, Monitor, Award, Globe, CheckCircle2, ArrowRight } from 'lucide-react';
import { EDITORIAL_MEDIA, SCHOOL_TRANSFORMATION_SERVICES, TRAINING_PROGRAMS } from '../data';
import { PageId } from '../types';
import {
  SidmachLogo,
  WaecEStudyLogo,
  WaecVerifyLogo
} from '../components/PartnerLogos';
import ScrollReveal from '../components/ScrollReveal';
import EditableImage from '../components/EditableImage';

interface EducationViewProps {
  onOpenInquiry: (service: string) => void;
  setActivePage?: (page: PageId) => void;
}

export default function EducationView({ onOpenInquiry, setActivePage }: EducationViewProps) {
  const tktProgram = TRAINING_PROGRAMS.find((p) => p.id === 'tkt-prep');

  const waecTracks = [
    {
      title: 'Students & Private Candidates',
      summary: 'Guided revision aligned with the West African Senior School syllabus and computerized practice workflows.',
      points: [
        'Full West African Senior School syllabus alignment',
        'Topic diagnostics to identify weak subject areas',
        'Worked solutions and structured mock timed tests'
      ]
    },
    {
      title: 'Secondary Schools & CBT Centres',
      summary: 'Multi-seat school provisioning paired with teacher oversight and computer-based assessment readiness.',
      points: [
        'Bulk student access provisioning and onboarding',
        'Teacher and school administrator progress tracking',
        'Local CBT workstation & lab configuration support'
      ]
    },
    {
      title: 'Ministries & Education Sponsors',
      summary: 'Coordinated deployment across public school cohorts and sponsored community learning initiatives.',
      points: [
        'District-wide school onboarding and training',
        'Academic verification integration support',
        'Teacher development workshops alongside deployment'
      ]
    }
  ];

  return (
    <div className="animate-fade-in font-sans text-[#0B2545]">
      {/* Purposeful Navy Hero */}
      <section className="bg-[#0B2545] text-white py-16 sm:py-20 border-b border-[#183862]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-5 text-left">
            <span className="text-xs font-semibold tracking-wide text-[#EF5A3F] block">
              Learning Platforms, CBT &amp; International Exams
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-tight text-white">
              Education &amp; Assessment Solutions
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              Equipping secondary schools, educators, and candidates with WAEC E-Study and verification platforms in partnership with Sidmach Technologies, dependable CBT examination labs, STEM enterprise challenges, IELTS guidance, and Cambridge TKT preparation.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onOpenInquiry('Education & Assessment Solutions')}
                className="bg-[#C23B22] hover:bg-[#A32F1A] text-white text-sm font-semibold px-6 py-3 rounded-md transition-colors cursor-pointer inline-flex items-center gap-2"
              >
                <span>Enquire for your school or cohort</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              {setActivePage && (
                <button
                  type="button"
                  onClick={() => {
                    setActivePage('projects');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="border border-slate-400/50 hover:border-white text-white text-sm font-medium px-5 py-3 rounded-md transition-colors cursor-pointer"
                >
                  See STEM &amp; Youth Programmes
                </button>
              )}
            </div>
          </div>

          <div className="lg:col-span-5">
            <EditableImage
              slotId="education-hero"
              fallbackSrc={EDITORIAL_MEDIA.educationHallChairs}
              fallbackAlt="Rows of structured seminar and examination hall chairs prepared for testing and educator training"
              defaultAspectClass="aspect-[4/3]"
              containerClassName="rounded-lg border border-[#1E4373] bg-[#07111F]"
            />
          </div>
        </div>
      </section>

      {/* WAEC E-Study & Verification via Sidmach Technologies */}
      <section className="bg-[#FAF8F4] py-20 border-b border-[#E4DDD1]">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 text-left">
          <div className="bg-white border border-[#E4DDD1] rounded-lg p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <span className="text-xs font-semibold tracking-wide text-[#087A55] block">
                Sidmach Technologies Alliance
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B2545]">
                WAEC E-Study &amp; Verification Systems
              </h2>
              <p className="text-sm sm:text-base text-[#334660] leading-relaxed">
                Working directly with Sidmach Technologies Limited, CISL helps secondary schools and academic coordinators onboard WAEC E-Study digital preparation software, academic result verification workflows, and computerized testing classrooms.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-wrap items-center justify-start lg:justify-end gap-3">
              <div className="border border-[#E4DDD1] bg-white rounded-md px-4 py-2.5">
                <SidmachLogo className="h-10" />
              </div>
              <WaecEStudyLogo className="h-11" />
              <div className="border border-[#E4DDD1] bg-white rounded-md px-3.5 py-2">
                <WaecVerifyLogo className="h-10" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {waecTracks.map((track) => (
              <div
                key={track.title}
                className="bg-white border border-[#E4DDD1] rounded-lg p-6 sm:p-7 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-3">
                  <h3 className="font-display text-xl font-bold text-[#0B2545]">
                    {track.title}
                  </h3>
                  <p className="text-sm text-[#4A5A70] leading-relaxed">
                    {track.summary}
                  </p>
                  <ul className="space-y-2 pt-3 border-t border-[#EEE8DE] text-sm text-[#334660]">
                    {track.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#087A55] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenInquiry(`Education & Assessment — ${track.title}`)}
                  className="w-full bg-[#0B2545] hover:bg-[#07111F] text-white text-sm font-semibold py-2.5 px-4 rounded-md transition-colors cursor-pointer"
                >
                  Request Onboarding Brief
                </button>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* Partner With CISL — School Technology & Education Transformation */}
      <section className="bg-white py-20 border-b border-[#E4DDD1]">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 text-left">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-2.5">
              <span className="text-xs font-semibold tracking-wide text-[#C23B22] block">
                Partner With CISL · Technology &amp; Education Transformation Partner
              </span>
              <h2 className="font-display text-2xl sm:text-4xl font-semibold text-[#0B2545] tracking-tight text-balance">
                End-to-end school technology built to transform learning and administration.
              </h2>
              <p className="text-sm sm:text-base text-[#334660] leading-relaxed">
                Join us to transform schools together. From automated administration and electronic fee collection to robotics labs, interactive boards, and AI literacy, CISL partners with schools, sponsors, and education networks to deliver lasting institutional impact.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenInquiry('Partner With CISL — Technology & Education Transformation')}
              className="self-start lg:self-auto bg-[#C23B22] hover:bg-[#A32F1A] text-white text-sm font-semibold px-6 py-3 rounded-md transition-colors cursor-pointer inline-flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              <span>Partner With CISL</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SCHOOL_TRANSFORMATION_SERVICES.map((service) => (
              <article
                key={service.code}
                className="bg-[#FAF8F4] border border-[#E4DDD1] rounded-lg p-6 space-y-2.5 flex flex-col justify-between"
              >
                <div className="space-y-2.5">
                  <span className="text-xs font-semibold tabular-nums text-[#C23B22] block">
                    {service.code}.
                  </span>
                  <h3 className="font-display text-lg font-semibold text-[#0B2545] leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#4A5A70] leading-relaxed">
                    {service.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* Core Capabilities: CBT Setup, STEM Enterprise Challenge, International Exams */}
      <section className="bg-[#FAF8F4] py-20 border-b border-[#E4DDD1]">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 text-left">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="border border-[#E4DDD1] bg-white rounded-lg p-8 space-y-4">
              <Monitor className="w-6 h-6 text-[#C23B22]" />
              <h3 className="font-display text-2xl font-bold text-[#0B2545]">
                CBT Examination Centres &amp; School Tech
              </h3>
              <p className="text-sm sm:text-base text-[#334660] leading-relaxed">
                Complete planning and setup for school computer-based testing centres, local networking, smart school system integration, and teacher orientation.
              </p>
              <ul className="space-y-2 text-sm text-[#334660]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#087A55] shrink-0 mt-0.5" />
                  <span>CBT lab workstation layout &amp; LAN configuration</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#087A55] shrink-0 mt-0.5" />
                  <span>Digital learning platform deployment &amp; staff onboarding</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#087A55] shrink-0 mt-0.5" />
                  <span>Verification systems and assessment readiness support</span>
                </li>
              </ul>
            </div>

            <div className="border border-[#E4DDD1] bg-white rounded-lg p-8 space-y-4">
              <Award className="w-6 h-6 text-[#087A55]" />
              <h3 className="font-display text-2xl font-bold text-[#0B2545]">
                Secondary STEM Challenge &amp; Youth Programmes
              </h3>
              <p className="text-sm sm:text-base text-[#334660] leading-relaxed">
                Organizing applied student competitions and mentorship arenas including the Secondary STEM Enterprise Challenge and Teen Talent Arena in Rivers State.
              </p>
              <EditableImage
                slotId="education-international"
                fallbackSrc={EDITORIAL_MEDIA.educationYouthVision}
                fallbackAlt="Forward-looking young African innovator representing STEM enterprise and youth talent programmes"
                defaultAspectClass="aspect-[16/10]"
                containerClassName="rounded-md border border-[#E4DDD1]"
              />
            </div>
          </div>

          {/* International Examination Support */}
          <div className="border border-[#E4DDD1] bg-white rounded-lg p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-[#C23B22]" />
                <span className="text-xs font-semibold tracking-wide text-[#C23B22]">
                  International Examination Support
                </span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B2545]">
                IELTS Guidance, Cambridge TKT &amp; Global Study Advisory
              </h3>
              <p className="text-sm sm:text-base text-[#334660] leading-relaxed">
                As a British Council Support Affiliate and Network USA (NUSA) member, CISL supports schools and candidates preparing for international examinations and teacher credentialing.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#334660] pt-2">
                {[
                  'IELTS registration & preparation support',
                  'Teacher Knowledge Test (TKT) guidance',
                  'Cambridge teacher curriculum support',
                  'International educational opportunities advice'
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#087A55] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <div className="border border-[#E4DDD1] bg-[#FAF8F4] rounded-md px-4 py-3 text-left">
                  <span className="block font-display text-sm font-semibold text-[#0B2545] leading-tight">
                    British Council
                  </span>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-[#4A5A70] mt-0.5">
                    Support Affiliate
                  </span>
                </div>
                <div className="border border-[#E4DDD1] bg-[#FAF8F4] rounded-md px-4 py-3 text-left">
                  <span className="block font-display text-sm font-semibold text-[#0B2545] leading-tight">
                    Network USA (NUSA)
                  </span>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-[#4A5A70] mt-0.5">
                    Educational Affiliate
                  </span>
                </div>
              </div>

              {tktProgram && (
                <div className="bg-[#FAF8F4] border border-[#E4DDD1] rounded-md p-5 space-y-2">
                  <div className="flex items-center justify-between text-xs text-[#4A5A70] tabular-nums">
                    <span className="text-[#0B2545] font-semibold">{tktProgram.title}</span>
                    <span>{tktProgram.duration}</span>
                  </div>
                  <p className="text-xs text-[#4A5A70] leading-relaxed">
                    Target audience: {tktProgram.targetAudience}
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenInquiry('International Examination Support (IELTS / Cambridge TKT)')}
                    className="text-xs font-semibold text-[#C23B22] hover:text-[#A32F1A] inline-flex items-center gap-1 cursor-pointer pt-1"
                  >
                    <span>Enquire about TKT or IELTS preparation</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
            <button
              type="button"
              onClick={() => onOpenInquiry('Education & Assessment Solutions')}
              className="bg-[#C23B22] hover:bg-[#A32F1A] text-white text-sm font-semibold px-6 py-3 rounded-md transition-colors cursor-pointer inline-flex items-center gap-2"
            >
              <GraduationCap className="w-4 h-4" />
              <span>Speak with Education &amp; Assessment Desk</span>
            </button>

            {setActivePage && (
              <button
                type="button"
                onClick={() => {
                  setActivePage('advisory');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-sm font-medium text-[#4A5A70] hover:text-[#0B2545] cursor-pointer"
              >
                Explore Corporate Advisory →
              </button>
            )}
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
