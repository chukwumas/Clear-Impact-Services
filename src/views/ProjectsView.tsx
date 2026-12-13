/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { PROJECTS_EVENTS } from '../data';
import { PageId } from '../types';
import ScrollReveal from '../components/ScrollReveal';
import EditableImage from '../components/EditableImage';

type ProjectCategory = 'all' | 'hospitality' | 'academic' | 'corporate' | 'youth';

interface ProjectsViewProps {
  onOpenInquiry: (service?: string) => void;
  setActivePage?: (page: PageId) => void;
}

export default function ProjectsView({ onOpenInquiry, setActivePage }: ProjectsViewProps) {
  const [projectCat, setProjectCat] = useState<ProjectCategory>('all');

  const filteredProjects = PROJECTS_EVENTS.filter((p) =>
    projectCat === 'all' ? true : p.category === projectCat
  );

  const categories: { id: ProjectCategory; label: string }[] = [
    { id: 'all', label: 'All Projects' },
    { id: 'academic', label: 'Academic & STEM' },
    { id: 'corporate', label: 'Corporate & Public Sector' },
    { id: 'youth', label: 'Youth Development' },
    { id: 'hospitality', label: 'Hospitality Technology' }
  ];

  return (
    <div className="animate-fade-in font-sans text-[#0B2545]">
      <section className="bg-[#0B2545] text-white py-16 sm:py-20 border-b border-[#183862]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-4">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#EF5A3F] block">
            Selected Work &amp; Flagship Programmes
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white">
            Projects &amp; Initiatives
          </h1>
          <p className="text-base text-slate-300 max-w-2xl leading-relaxed">
            Deliverables spanning secondary school STEM challenges, structured capacity-building programmes, youth talent platforms, and commercial hotel smart-lock modernisation.
          </p>

          <div className="flex flex-wrap gap-2 pt-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setProjectCat(cat.id)}
                className={`px-4 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                  projectCat === cat.id
                    ? 'bg-[#C23B22] text-white'
                    : 'bg-[#13335C] text-slate-200 hover:bg-[#1A4275]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#FAF8F4] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 text-left">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProjects.map((project, idx) => (
              <div key={project.id} className="flex">
                <ScrollReveal
                  as="article"
                  delay={(idx % 2) * 0.08}
                  className="w-full bg-white border border-[#E4DDD1] rounded-lg overflow-hidden flex flex-col justify-between transition-colors hover:border-[#0B2545]"
                >
                  <div>
                    <EditableImage
                      slotId={`project-${project.id}`}
                      fallbackSrc={project.imageUrl}
                      alt={project.title}
                      defaultAspectClass="aspect-[16/10]"
                      className="bg-[#EFE9DD] border-b border-[#E4DDD1]"
                    />
                    <div className="p-6 sm:p-8 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#4A5A70]">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-[#C23B22]" />
                          {project.location}
                        </span>
                        <span className="uppercase text-[11px] font-semibold tracking-wider text-[#0B2545] tabular-nums">
                          {project.year}
                        </span>
                      </div>
                      <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#0B2545]">
                        {project.title}
                      </h2>
                      <p className="text-sm sm:text-base text-[#334660] leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 sm:px-8 py-4 border-t border-[#EEE8DE] bg-[#FAF8F4] flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => onOpenInquiry(`Project Enquiry: ${project.title}`)}
                      className="text-sm font-semibold text-[#C23B22] hover:text-[#A32F1A] inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>Request similar scope</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    {setActivePage && (
                      <button
                        type="button"
                        onClick={() => {
                          setActivePage('gallery');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="text-xs font-medium text-[#4A5A70] hover:text-[#0B2545] cursor-pointer"
                      >
                        View gallery →
                      </button>
                    )}
                  </div>
                </ScrollReveal>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
