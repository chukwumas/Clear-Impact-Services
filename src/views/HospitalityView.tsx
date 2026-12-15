/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  KeyRound,
  MonitorCheck,
  ShieldCheck,
  Wifi,
  Calculator,
  Wrench,
  GraduationCap,
  ShoppingBag,
  ArrowRight,
  CheckCircle2,
  PhoneCall,
  Building,
  Mail,
  FileText,
  Lock,
  Phone,
  Video
} from 'lucide-react';
import {
  HOSPITALITY_SERVICES,
  HOSPITALITY_EQUIPMENT_CATEGORIES,
  HOSPITALITY_MAINTENANCE_PILLARS,
  HOSPITALITY_BROCHURES,
  CONTACT_INFO,
  EDITORIAL_MEDIA
} from '../data';
import { PageId } from '../types';
import ScrollReveal from '../components/ScrollReveal';
import EditableImage from '../components/EditableImage';

interface HospitalityViewProps {
  onOpenInquiry: (service: string) => void;
  setActivePage?: (page: PageId) => void;
}

export default function HospitalityView({ onOpenInquiry, setActivePage }: HospitalityViewProps) {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(HOSPITALITY_SERVICES[0].id);
  const [selectedEquipmentId, setSelectedEquipmentId] = useState<string>(
    HOSPITALITY_EQUIPMENT_CATEGORIES[0].id
  );
  const [selectedMaintenanceId, setSelectedMaintenanceId] = useState<string>(
    HOSPITALITY_MAINTENANCE_PILLARS[0].id
  );

  const selectedService =
    HOSPITALITY_SERVICES.find((s) => s.id === selectedServiceId) || HOSPITALITY_SERVICES[0];
  const selectedEquipment =
    HOSPITALITY_EQUIPMENT_CATEGORIES.find((e) => e.id === selectedEquipmentId) ||
    HOSPITALITY_EQUIPMENT_CATEGORIES[0];
  const selectedMaintenance =
    HOSPITALITY_MAINTENANCE_PILLARS.find((m) => m.id === selectedMaintenanceId) ||
    HOSPITALITY_MAINTENANCE_PILLARS[0];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const getServiceIcon = (id: string) => {
    switch (id) {
      case 'smart-locks':
        return <KeyRound className="w-5 h-5 text-[#C23B22]" />;
      case 'pms-software':
        return <MonitorCheck className="w-5 h-5 text-[#C23B22]" />;
      case 'security-access':
        return <ShieldCheck className="w-5 h-5 text-[#C23B22]" />;
      case 'digital-transformation':
        return <Wifi className="w-5 h-5 text-[#C23B22]" />;
      case 'hotel-setup':
        return <Calculator className="w-5 h-5 text-[#C23B22]" />;
      case 'staff-training':
        return <GraduationCap className="w-5 h-5 text-[#C23B22]" />;
      case 'procurement-partnerships':
        return <ShoppingBag className="w-5 h-5 text-[#C23B22]" />;
      default:
        return <KeyRound className="w-5 h-5 text-[#C23B22]" />;
    }
  };

  const getMaintenanceIcon = (id: string) => {
    switch (id) {
      case 'maint-smart-locks':
        return <KeyRound className="w-5 h-5 text-[#FF8A75]" />;
      case 'maint-digital-safes':
        return <Lock className="w-5 h-5 text-[#FF8A75]" />;
      case 'maint-telephone-pbx':
        return <Phone className="w-5 h-5 text-[#FF8A75]" />;
      case 'maint-cctv-surveillance':
        return <Video className="w-5 h-5 text-[#FF8A75]" />;
      default:
        return <Wrench className="w-5 h-5 text-[#FF8A75]" />;
    }
  };

  return (
    <div className="animate-fade-in font-sans text-[#0B2545]">
      {/* =====================================================================
          1. HERO — TOTAL HOSPITALITY SOLUTIONS
         ===================================================================== */}
      <section className="bg-[#0B2545] text-white border-b border-[#183862]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-5 text-left">
            <span className="text-xs font-semibold tracking-wide text-[#FF8A75] block">
              Clear Impact Hospitality Division · Technology, Supply &amp; Maintenance
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-tight text-white">
              Total Hospitality Solutions
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              End-to-end systems, equipment, and technical support for hotels, resorts, and serviced apartments—uniting smart door locks, PMS &amp; POS software, commercial housekeeping and lobby carts, and ongoing preventive maintenance under one accountable partner.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onOpenInquiry('Hospitality Solutions')}
                className="bg-[#C23B22] hover:bg-[#A32F1A] text-white text-sm font-semibold px-6 py-3 rounded-md transition-colors cursor-pointer inline-flex items-center gap-2 whitespace-nowrap shrink-0"
              >
                <span>Request hospitality consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('hospitality-brochures')}
                className="border border-white/40 hover:border-white hover:bg-white/10 text-white text-sm font-semibold px-5 py-3 rounded-md transition-colors cursor-pointer inline-flex items-center gap-2 whitespace-nowrap shrink-0"
              >
                <Mail className="w-4 h-4 text-[#FF8A75]" />
                <span>Request hospitality profiles</span>
              </button>

              <a
                href={CONTACT_INFO.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-slate-200 hover:text-white px-2 py-2 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <PhoneCall className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp hospitality desk</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <EditableImage
              slotId="hospitality-hero"
              fallbackSrc={EDITORIAL_MEDIA.hospitalityLock}
              fallbackAlt="Commercial RFID and mobile-enabled smart door lock mounted on a modern hotel guest room door"
              defaultAspectClass="aspect-[4/3]"
              containerClassName="rounded-lg border border-[#1E4373] bg-[#07111F]"
            />
          </div>
        </div>

        {/* 4-Division Quick-Jump Bar */}
        <div className="border-t border-white/15 bg-[#071529]/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
            {[
              {
                num: '01',
                title: 'Digital Hotel Technology',
                detail: 'Smart locks, PMS, CCTV, Wi-Fi & POS',
                target: 'hospitality-digital'
              },
              {
                num: '02',
                title: 'Equipment & Hotel Carts',
                detail: 'Housekeeping, luggage & dining trolleys',
                target: 'hospitality-equipment'
              },
              {
                num: '03',
                title: 'Smart Tech Maintenance',
                detail: 'Locks, safes, PBX telephony & CCTV',
                target: 'hospitality-maintenance'
              },
              {
                num: '04',
                title: 'Hospitality Profiles',
                detail: 'Available by formal email request',
                target: 'hospitality-brochures'
              }
            ].map((item) => (
              <button
                key={item.target}
                type="button"
                onClick={() => scrollToSection(item.target)}
                className="group text-left cursor-pointer space-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A75] rounded-sm"
              >
                <span className="text-xs font-semibold text-white group-hover:text-[#FF8A75] transition-colors inline-flex items-center gap-1.5">
                  <span className="text-[#FF8A75] tabular-nums">{item.num}.</span>
                  <span>{item.title}</span>
                  <ArrowRight className="w-3 h-3 opacity-70 group-hover:translate-x-0.5 transition-transform" />
                </span>
                <span className="block text-xs text-slate-300 leading-snug">{item.detail}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. DIVISION A — DIGITAL HOSPITALITY & HOTEL TECHNOLOGY SOLUTIONS
         ===================================================================== */}
      <section id="hospitality-digital" className="bg-[#FAF8F4] py-16 sm:py-20 border-b border-[#E4DDD1] scroll-mt-20">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 text-left">
          <div className="max-w-3xl space-y-2">
            <span className="text-xs font-semibold tracking-wide text-[#C23B22] block">
              Division 01 · Digital Hospitality &amp; Hotel Technology
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-semibold text-[#0B2545]">
              Connected hotel systems from guest arrival to night audit.
            </h2>
            <p className="text-sm sm:text-base text-[#4A5A70]">
              Select any capability below to inspect deliverables, hardware specifications, and operational handover scope.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Digital hospitality capabilities">
            {HOSPITALITY_SERVICES.map((service, index) => {
              const isSelected = selectedServiceId === service.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedServiceId(service.id)}
                  className={`px-4 py-2.5 rounded-md text-xs font-semibold transition-colors flex items-center gap-2 cursor-pointer border ${
                    isSelected
                      ? 'bg-[#0B2545] text-white border-[#0B2545]'
                      : 'bg-white text-[#334660] border-[#D7CFC2] hover:border-[#0B2545]'
                  }`}
                >
                  <span className="tabular-nums opacity-75">0{index + 1}</span>
                  <span>{service.title}</span>
                </button>
              );
            })}
          </div>

          <div className="bg-white border border-[#E4DDD1] rounded-lg p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-md bg-[#FAF8F4] border border-[#E4DDD1] flex items-center justify-center shrink-0">
                  {getServiceIcon(selectedService.id)}
                </div>
                <div>
                  <span className="text-xs font-semibold text-[#C23B22] block">
                    {selectedService.tagline}
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-[#0B2545] mt-0.5">
                    {selectedService.title}
                  </h3>
                </div>
              </div>

              <p className="text-base text-[#334660] leading-relaxed">
                {selectedService.description}
              </p>

              <div className="space-y-3 pt-2 border-t border-[#EEE8DE]">
                <h4 className="font-sans text-xs font-semibold text-[#4A5A70]">
                  Key Operational Deliverables
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedService.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-2.5 text-sm text-[#334660]">
                      <CheckCircle2 className="w-4 h-4 text-[#087A55] shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#FAF8F4] border border-[#E4DDD1] rounded-md p-4 space-y-2">
                <span className="text-xs font-semibold text-[#4A5A70] block">
                  Technical &amp; Delivery Highlights
                </span>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[#0B2545] font-medium">
                  {selectedService.specs.map((spec, idx) => (
                    <React.Fragment key={spec}>
                      <span>{spec}</span>
                      {idx < selectedService.specs.length - 1 && (
                        <span aria-hidden="true" className="text-[#94A3B8]">·</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => onOpenInquiry(`Hospitality Solutions — ${selectedService.title}`)}
                  className="bg-[#C23B22] hover:bg-[#A32F1A] text-white text-sm font-semibold px-6 py-3 rounded-md transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>Enquire on {selectedService.title}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <EditableImage
                slotId={`hosp-${selectedService.id}`}
                fallbackSrc={selectedService.imageUrl}
                fallbackAlt={selectedService.title}
                defaultAspectClass="aspect-[4/3]"
                containerClassName="rounded-lg bg-[#EFE9DD] border border-[#E4DDD1]"
              />

              <div className="p-5 rounded-md border border-[#E4DDD1] bg-[#FAF8F4] space-y-2">
                <h4 className="font-display font-semibold text-sm text-[#0B2545]">
                  Local Commissioning &amp; After-Sales Support
                </h4>
                <p className="text-xs text-[#4A5A70] leading-relaxed">
                  Hardware procurement, PMS setup, and staff handovers are coordinated directly by our Port Harcourt technical and advisory team to keep daily hotel operations dependable.
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* =====================================================================
          3. DIVISION B — HOTEL EQUIPMENT, CARTS & OPERATIONAL TOOLS
         ===================================================================== */}
      <section id="hospitality-equipment" className="bg-white py-16 sm:py-20 border-b border-[#E4DDD1] scroll-mt-20">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 text-left">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-3xl space-y-2">
              <span className="text-xs font-semibold tracking-wide text-[#087A55] block">
                Division 02 · Hotel Equipment, Carts &amp; Operational Tools
              </span>
              <h2 className="font-display text-2xl sm:text-4xl font-semibold text-[#0B2545]">
                Commercial-grade hospitality carts and property equipment.
              </h2>
              <p className="text-sm sm:text-base text-[#4A5A70]">
                Beyond software and locks, CISL sources, supplies, and delivers durable front-of-house and housekeeping equipment built for daily commercial hotel traffic.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenInquiry('Hospitality Equipment & Hotel Carts')}
              className="self-start lg:self-auto bg-[#0B2545] hover:bg-[#07111F] text-white text-sm font-semibold px-5 py-2.5 rounded-md transition-colors cursor-pointer inline-flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              <span>Request equipment quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Interactive Equipment Category Selector + Showcase */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 divide-y divide-[#E4DDD1] border border-[#E4DDD1] rounded-lg overflow-hidden bg-[#FAF8F4]">
              {HOSPITALITY_EQUIPMENT_CATEGORIES.map((category, idx) => {
                const isSelected = category.id === selectedEquipment.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => setSelectedEquipmentId(category.id)}
                    aria-pressed={isSelected}
                    className={`w-full text-left px-5 py-4 transition-colors cursor-pointer flex items-start justify-between gap-4 ${
                      isSelected
                        ? 'bg-[#0B2545] text-white'
                        : 'hover:bg-white text-[#0B2545]'
                    }`}
                  >
                    <div className="space-y-0.5">
                      <span
                        className={`text-[11px] font-semibold tabular-nums block ${
                          isSelected ? 'text-[#FF8A75]' : 'text-[#C23B22]'
                        }`}
                      >
                        0{idx + 1} · {category.subtitle}
                      </span>
                      <span className="font-display text-base font-semibold block">
                        {category.title}
                      </span>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 mt-1 transition-transform ${
                        isSelected ? 'text-[#FF8A75] translate-x-0.5' : 'text-[#4A5A70]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 bg-[#FAF8F4] border border-[#E4DDD1] rounded-lg overflow-hidden grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-6 bg-white border-b md:border-b-0 md:border-r border-[#E4DDD1] flex items-center">
                <EditableImage
                  slotId={selectedEquipment.slotId}
                  fallbackSrc={selectedEquipment.imageUrl}
                  fallbackAlt={selectedEquipment.imageAlt}
                  defaultAspectClass="aspect-[4/3]"
                  objectFit={selectedEquipment.imageFit || 'cover'}
                  containerClassName={`w-full ${
                    selectedEquipment.imageFit === 'contain' ? 'bg-white' : 'bg-[#EFE9DD]'
                  }`}
                  imgClassName={selectedEquipment.imageFit === 'contain' ? 'p-4' : ''}
                />
              </div>

              <div className="md:col-span-6 p-6 sm:p-7 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <span className="text-xs font-semibold text-[#087A55] block">
                    {selectedEquipment.subtitle}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#0B2545]">
                    {selectedEquipment.title}
                  </h3>
                  <p className="text-sm text-[#334660] leading-relaxed">
                    {selectedEquipment.description}
                  </p>

                  <ul className="space-y-2 pt-2 border-t border-[#E4DDD1]">
                    {selectedEquipment.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-[#334660]">
                        <CheckCircle2 className="w-4 h-4 text-[#087A55] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => onOpenInquiry(`Hospitality Equipment — ${selectedEquipment.title}`)}
                    className="text-sm font-semibold text-[#C23B22] hover:text-[#A32F1A] inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Request specs &amp; pricing</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Stage Turnkey Supply Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-4 border-t border-[#E4DDD1]">
            {[
              {
                step: '01',
                title: 'Sourcing & Supply',
                desc: 'Commercial-grade carts, locks, safes, and amenities matched to room count and hotel tier.'
              },
              {
                step: '02',
                title: 'Installation & Commissioning',
                desc: 'On-site delivery, assembly, system configuration, and floor-by-floor verification.'
              },
              {
                step: '03',
                title: 'Operational Handover',
                desc: 'Practical care routines and workflow training for housekeeping, bell desk, and front office.'
              },
              {
                step: '04',
                title: 'Spare Parts & Support',
                desc: 'Ongoing access to replacement castors, bags, encoders, batteries, and technical servicing.'
              }
            ].map((stage) => (
              <div key={stage.step} className="space-y-1.5">
                <span className="text-xs font-bold text-[#C23B22] tabular-nums">{stage.step}.</span>
                <h4 className="font-display text-base font-semibold text-[#0B2545]">{stage.title}</h4>
                <p className="text-xs text-[#4A5A70] leading-relaxed">{stage.desc}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* =====================================================================
          4. DIVISION C — HOTEL SMART & DIGITAL TECHNOLOGY MAINTENANCE
         ===================================================================== */}
      <section
        id="hospitality-maintenance"
        className="bg-[#0B2545] text-white py-16 sm:py-20 border-b border-[#183862] scroll-mt-20"
      >
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 text-left">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-2.5">
              <span className="text-xs font-semibold tracking-wide text-[#FF8A75] block">
                Division 03 · Installation · Maintenance · Repairs · Upgrades · Technical Support
              </span>
              <h2 className="font-display text-2xl sm:text-4xl font-semibold text-white">
                Hotel Smart &amp; Digital Technology Maintenance Solutions
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Faulty door locks, locked-out guest safes, dead room phones, or offline CCTV cameras disrupt guest trust immediately. Our Port Harcourt engineering team provides preventive maintenance contracts, board-level repairs, and hardware upgrades across four critical hotel systems.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenInquiry('Hospitality Maintenance Contract & Technical Support')}
              className="self-start lg:self-auto bg-[#C23B22] hover:bg-[#A32F1A] text-white text-sm font-semibold px-6 py-3 rounded-md transition-colors cursor-pointer inline-flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              <span>Schedule a maintenance audit</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* 4-Discipline Tabs (A, B, C, D) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3" role="tablist" aria-label="Hotel maintenance disciplines">
            {HOSPITALITY_MAINTENANCE_PILLARS.map((pillar) => {
              const isSelected = pillar.id === selectedMaintenance.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedMaintenanceId(pillar.id)}
                  className={`p-4 rounded-md text-left transition-colors cursor-pointer border space-y-1.5 ${
                    isSelected
                      ? 'bg-[#13335C] border-[#FF8A75] text-white'
                      : 'bg-[#081C35] border-[#1D3E6B] text-slate-300 hover:border-slate-400 hover:text-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tracking-wider text-[#FF8A75]">
                      SCOPE {pillar.code}
                    </span>
                    {getMaintenanceIcon(pillar.id)}
                  </div>
                  <span className="font-display text-sm sm:text-base font-semibold block leading-snug">
                    {pillar.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Maintenance Detail Panel */}
          <div className="bg-[#081C35] border border-[#1D3E6B] rounded-lg p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-1.5">
                <span className="text-xs font-semibold text-[#FF8A75] block">
                  Scope {selectedMaintenance.code} · {selectedMaintenance.tagline}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                  {selectedMaintenance.title}
                </h3>
              </div>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {selectedMaintenance.summary}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#1D3E6B]">
                <div className="space-y-3">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Systems &amp; Equipment Covered
                  </h4>
                  <ul className="space-y-2.5 text-sm text-slate-200">
                    {selectedMaintenance.supportedSystems.map((sys) => (
                      <li key={sys} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{sys}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Preventive &amp; Repair Services
                  </h4>
                  <ul className="space-y-2.5 text-sm text-slate-200">
                    {selectedMaintenance.maintenanceScope.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Wrench className="w-4 h-4 text-[#FF8A75] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() =>
                    onOpenInquiry(`Hospitality Maintenance — ${selectedMaintenance.title}`)
                  }
                  className="bg-[#C23B22] hover:bg-[#A32F1A] text-white text-sm font-semibold px-6 py-3 rounded-md transition-colors cursor-pointer inline-flex items-center gap-2"
                >
                  <span>Request {selectedMaintenance.title.split('&')[0].trim()} support</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <EditableImage
                slotId={selectedMaintenance.slotId}
                fallbackSrc={selectedMaintenance.imageUrl}
                fallbackAlt={selectedMaintenance.imageAlt}
                defaultAspectClass="aspect-[4/3]"
                objectFit={selectedMaintenance.imageFit || 'cover'}
                containerClassName={`rounded-lg border border-[#1E4373] ${
                  selectedMaintenance.imageFit === 'contain' ? 'bg-white' : 'bg-[#07111F]'
                }`}
                imgClassName={selectedMaintenance.imageFit === 'contain' ? 'p-4' : ''}
              />

              <div className="p-5 rounded-md border border-[#1D3E6B] bg-[#0B2545] space-y-1.5">
                <h4 className="font-display text-sm font-semibold text-white">
                  Flexible Support Plans for Operating Hotels
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Engage CISL for one-off fault diagnostics and repairs, floor-by-floor hardware upgrades, or structured monthly and quarterly preventive maintenance contracts.
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* =====================================================================
          5. OFFICIAL HOSPITALITY PROFILES (AVAILABLE BY REQUEST)
         ===================================================================== */}
      <section
        id="hospitality-brochures"
        className="bg-[#FAF8F4] py-16 sm:py-20 border-b border-[#E4DDD1] scroll-mt-20"
      >
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-left">
          <div className="max-w-3xl space-y-2">
            <span className="text-xs font-semibold tracking-wide text-[#C23B22] block">
              Official Profiles · Available on Request
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B2545]">
              Request our hospitality profiles for management and procurement review.
            </h2>
            <p className="text-sm sm:text-base text-[#4A5A70]">
              Our official Hospitality Solutions and Maintenance Solutions profiles are supplied directly by our Port Harcourt advisory desk to hotel owners, general managers, chief engineers, and procurement committees.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {HOSPITALITY_BROCHURES.map((brochure) => (
              <article
                key={brochure.id}
                className="bg-white border border-[#E4DDD1] rounded-lg p-6 sm:p-8 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#4A5A70]">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#0B2545]">
                      <FileText className="w-4 h-4 text-[#C23B22]" aria-hidden="true" />
                      {brochure.pagesLabel}
                    </span>
                    <span className="font-semibold text-[#087A55]">Email Delivery</span>
                  </div>

                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#0B2545]">
                      {brochure.title}
                    </h3>
                    <p className="text-xs font-medium text-[#4A5A70] mt-1">{brochure.subtitle}</p>
                  </div>

                  <p className="text-sm text-[#334660] leading-relaxed">{brochure.summary}</p>

                  <ul className="space-y-1.5 pt-2 border-t border-[#EEE8DE]">
                    {brochure.highlights.map((hl) => (
                      <li key={hl} className="flex items-start gap-2 text-xs text-[#334660]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#087A55] shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => onOpenInquiry(`Profile Request — ${brochure.title}`)}
                    className="bg-[#0B2545] hover:bg-[#07111F] text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-md transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>Request Official Copy</span>
                  </button>

                  {setActivePage && (
                    <button
                      type="button"
                      onClick={() => {
                        setActivePage('downloads');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="border border-[#D7CFC2] hover:border-[#0B2545] text-[#0B2545] text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-md transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Resource Library</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* =====================================================================
          6. RETROFIT VS NEW PROPERTY COMMISSIONING
         ===================================================================== */}
      <section className="bg-white py-16 sm:py-20">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 text-left">
          <div className="max-w-3xl space-y-2">
            <span className="text-xs font-semibold tracking-wide text-[#C23B22] block">
              Implementation Pathways
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B2545]">
              Structured for both operating hotels and new developments.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#FAF8F4] border border-[#E4DDD1] rounded-lg p-8 space-y-4">
              <Wrench className="w-6 h-6 text-[#C23B22]" />
              <h3 className="font-display text-xl font-bold text-[#0B2545]">
                Operating Hotel Retrofit &amp; Maintenance Takeover
              </h3>
              <p className="text-sm text-[#334660] leading-relaxed">
                Upgrade ageing locks, repair non-functional safes or room phones, refresh housekeeping carts, and modernize PMS billing without halting bookings or replacing solid doors.
              </p>
              <ul className="space-y-2 text-sm text-[#334660]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#087A55] shrink-0 mt-0.5" />
                  <span>Preserves existing timber and metal guest doors</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#087A55] shrink-0 mt-0.5" />
                  <span>Floor-by-floor scheduling around live occupancy</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#087A55] shrink-0 mt-0.5" />
                  <span>Full health audit of existing locks, safes, PBX &amp; CCTV</span>
                </li>
              </ul>
            </div>

            <div className="bg-[#FAF8F4] border border-[#E4DDD1] rounded-lg p-8 space-y-4">
              <Building className="w-6 h-6 text-[#087A55]" />
              <h3 className="font-display text-xl font-bold text-[#0B2545]">
                New Property Pre-Opening Commissioning
              </h3>
              <p className="text-sm text-[#334660] leading-relaxed">
                Coordinate early-stage ELV cabling, key hierarchy planning, smart lock and CCTV installation, hotel carts procurement, PMS/POS setup, and pre-opening team drills.
              </p>
              <ul className="space-y-2 text-sm text-[#334660]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#087A55] shrink-0 mt-0.5" />
                  <span>Access control, Wi-Fi segmentation, CCTV &amp; IP telephony</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#087A55] shrink-0 mt-0.5" />
                  <span>Unified reservations, housekeeping carts &amp; POS billing setup</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#087A55] shrink-0 mt-0.5" />
                  <span>Pre-opening front-desk, housekeeping &amp; maintenance handover</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#E4DDD1]">
            <button
              type="button"
              onClick={() => onOpenInquiry('Hospitality Solutions')}
              className="bg-[#0B2545] hover:bg-[#07111F] text-white text-sm font-semibold px-6 py-3 rounded-md transition-colors cursor-pointer inline-flex items-center gap-2"
            >
              <span>Book a hospitality site assessment</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {setActivePage && (
              <div className="flex flex-wrap gap-4 text-sm font-medium text-[#4A5A70]">
                <button
                  type="button"
                  onClick={() => {
                    setActivePage('education');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#0B2545] cursor-pointer"
                >
                  Explore Education &amp; Assessment →
                </button>
              </div>
            )}
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
