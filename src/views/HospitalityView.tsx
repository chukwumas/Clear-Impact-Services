/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  KeyRound,
  MonitorCheck,
  ShieldCheck,
  Cpu,
  Wrench,
  GraduationCap,
  ShoppingBag,
  ArrowRight,
  CheckCircle2,
  PhoneCall,
  Building
} from 'lucide-react';
import { HOSPITALITY_SERVICES, CONTACT_INFO, EDITORIAL_MEDIA } from '../data';
import { PageId } from '../types';
import ScrollReveal from '../components/ScrollReveal';
import EditableImage from '../components/EditableImage';

interface HospitalityViewProps {
  onOpenInquiry: (service: string) => void;
  setActivePage?: (page: PageId) => void;
}

export default function HospitalityView({ onOpenInquiry, setActivePage }: HospitalityViewProps) {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(HOSPITALITY_SERVICES[0].id);

  const selectedService =
    HOSPITALITY_SERVICES.find((s) => s.id === selectedServiceId) || HOSPITALITY_SERVICES[0];

  const getServiceIcon = (id: string) => {
    switch (id) {
      case 'smart-locks':
        return <KeyRound className="w-5 h-5 text-[#C23B22]" />;
      case 'pms-software':
        return <MonitorCheck className="w-5 h-5 text-[#C23B22]" />;
      case 'security-access':
        return <ShieldCheck className="w-5 h-5 text-[#C23B22]" />;
      case 'digital-transformation':
        return <Cpu className="w-5 h-5 text-[#C23B22]" />;
      case 'hotel-setup':
        return <Wrench className="w-5 h-5 text-[#C23B22]" />;
      case 'staff-training':
        return <GraduationCap className="w-5 h-5 text-[#C23B22]" />;
      case 'procurement-partnerships':
        return <ShoppingBag className="w-5 h-5 text-[#C23B22]" />;
      default:
        return <KeyRound className="w-5 h-5 text-[#C23B22]" />;
    }
  };

  return (
    <div className="animate-fade-in font-sans text-[#0B2545]">
      {/* Purposeful Navy Module Hero */}
      <section className="bg-[#0B2545] text-white py-16 sm:py-20 border-b border-[#183862]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-5 text-left">
            <span className="text-xs font-semibold tracking-wide text-[#EF5A3F] block">
              Hospitality Technology &amp; Operations
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-tight text-white">
              Total Hospitality Solutions
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              Everything your hotel needs to run to standard—from commercial RFID and Bluetooth smart door locks and Property Management Software (PMS) to facility access control, front-desk staff training, and equipment procurement.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onOpenInquiry('Hospitality Solutions')}
                className="bg-[#C23B22] hover:bg-[#A32F1A] text-white text-sm font-semibold px-6 py-3 rounded-md transition-colors cursor-pointer inline-flex items-center gap-2"
              >
                <span>Request hospitality consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={CONTACT_INFO.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-slate-400/50 hover:border-white text-white text-sm font-medium px-5 py-3 rounded-md transition-colors inline-flex items-center gap-2"
              >
                <PhoneCall className="w-4 h-4 text-emerald-400" />
                <span>Speak with our hospitality desk</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <EditableImage
              slotId="hospitality-hero"
              fallbackSrc={EDITORIAL_MEDIA.hospitalityLock}
              fallbackAlt="Smart electronic door lock mounted on a modern hotel guest room door"
              defaultAspectClass="aspect-[4/3]"
              containerClassName="rounded-lg border border-[#1E4373] bg-[#07111F]"
            />
          </div>
        </div>
      </section>

      {/* Interactive 7-Pillar Service Explorer */}
      <section className="bg-[#FAF8F4] py-20 border-b border-[#E4DDD1]">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 text-left">
          <div className="max-w-3xl space-y-2">
            <span className="text-xs font-semibold tracking-wide text-[#C23B22] block">
              Service Scope
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-semibold text-[#0B2545]">
              Seven connected pillars for dependable hotel operations.
            </h2>
            <p className="text-sm sm:text-base text-[#4A5A70]">
              Select any capability below to inspect deliverables, technical considerations, and training scope.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Hospitality service pillars">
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

      {/* Retrofit vs New Build Section */}
      <section className="bg-white py-20">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 text-left">
          <div className="max-w-3xl space-y-2">
            <span className="text-xs font-semibold tracking-wide text-[#C23B22] block">
              Implementation Pathways
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B2545]">
              Structured for both existing properties and new builds.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#FAF8F4] border border-[#E4DDD1] rounded-lg p-8 space-y-4">
              <Wrench className="w-6 h-6 text-[#C23B22]" />
              <h3 className="font-display text-xl font-bold text-[#0B2545]">
                Door Lock &amp; Systems Retrofit
              </h3>
              <p className="text-sm text-[#334660] leading-relaxed">
                Replace ageing magnetic-stripe or mechanical locks with commercial RFID/BLE locks and modern PMS billing without replacing existing solid doors or halting bookings.
              </p>
              <ul className="space-y-2 text-sm text-[#334660]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#087A55] shrink-0 mt-0.5" />
                  <span>Preserves existing timber and metal guest doors</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#087A55] shrink-0 mt-0.5" />
                  <span>Floor-by-floor scheduling around occupancy</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#087A55] shrink-0 mt-0.5" />
                  <span>Practical handover training for reception and maintenance</span>
                </li>
              </ul>
            </div>

            <div className="bg-[#FAF8F4] border border-[#E4DDD1] rounded-lg p-8 space-y-4">
              <Building className="w-6 h-6 text-[#087A55]" />
              <h3 className="font-display text-xl font-bold text-[#0B2545]">
                New Property Commissioning
              </h3>
              <p className="text-sm text-[#334660] leading-relaxed">
                Coordinate early-stage technology blueprints, low-voltage ELV cabling, key hierarchy planning, PMS configuration, and pre-opening team readiness.
              </p>
              <ul className="space-y-2 text-sm text-[#334660]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#087A55] shrink-0 mt-0.5" />
                  <span>Access control, Wi-Fi segmentation &amp; room technology</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#087A55] shrink-0 mt-0.5" />
                  <span>Unified reservations, housekeeping &amp; folio billing setup</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#087A55] shrink-0 mt-0.5" />
                  <span>Pre-opening front-desk and supervisory drills</span>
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
              <span>Book a hospitality assessment</span>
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
