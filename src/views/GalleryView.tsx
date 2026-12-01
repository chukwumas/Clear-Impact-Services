/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Eye, Images, X, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { GalleryItem } from '../types';
import { getStoredPortfolio } from '../utils/contentStore';

type GalleryFilter = 'all' | 'hospitality' | 'training' | 'youth' | 'school';

interface GalleryViewProps {
  galleryItems?: GalleryItem[];
}

export default function GalleryView({ galleryItems }: GalleryViewProps) {
  const [galleryFilter, setGalleryFilter] = useState<GalleryFilter>('all');
  const [activePhoto, setActivePhoto] = useState<GalleryItem | null>(null);
  const [activeAlbumIndex, setActiveAlbumIndex] = useState(0);

  const items = galleryItems && galleryItems.length > 0 ? galleryItems : getStoredPortfolio();

  const filteredGallery =
    galleryFilter === 'all' ? items : items.filter((item) => item.category === galleryFilter);

  const galleryTabs: { id: GalleryFilter; label: string }[] = [
    { id: 'all', label: 'All Engagements' },
    { id: 'school', label: 'EdTech & STEM' },
    { id: 'training', label: 'Executive Cohorts' },
    { id: 'youth', label: 'Youth & Innovation' },
    { id: 'hospitality', label: 'Hospitality & Smart Locks' }
  ];

  return (
    <div className="animate-fade-in font-sans text-[#0B2545]">
      <section className="bg-[#0B2545] text-white py-16 sm:py-20 border-b border-[#183862]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-5">
          <span className="font-mono text-xs uppercase tracking-widest text-[#EF5A3F] block">
            Visual Documentation &amp; Albums
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Project Gallery
          </h1>
          <p className="text-base text-slate-300 max-w-2xl leading-relaxed">
            Highlights across secondary school STEM challenges and CBT classrooms, executive training cohorts, youth talent initiatives, and hospitality installations.
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            {galleryTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setGalleryFilter(tab.id)}
                className={`px-4 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                  galleryFilter === tab.id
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

      <section className="bg-[#FAF8F4] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
          {filteredGallery.length === 0 ? (
            <div className="p-12 rounded-lg border border-dashed border-[#D7CFC2] bg-white text-center space-y-2">
              <Images className="w-8 h-8 text-[#4A5A70] mx-auto" />
              <p className="text-sm text-[#4A5A70]">
                No gallery items match this category yet.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredGallery.map((item) => {
                const extraCount = item.galleryImages?.length || 0;
                return (
                  <article
                    key={item.id}
                    onClick={() => {
                      setActivePhoto(item);
                      setActiveAlbumIndex(0);
                    }}
                    className="bg-white border border-[#E4DDD1] hover:border-[#0B2545] rounded-lg overflow-hidden cursor-pointer group transition-colors flex flex-col"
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
                          <Images className="w-8 h-8" />
                        </div>
                      )}
                      {extraCount > 0 && (
                        <div className="absolute top-3 right-3 px-2.5 py-1 rounded bg-[#0B2545]/90 text-[11px] font-semibold text-white flex items-center gap-1.5">
                          <Images className="w-3.5 h-3.5 text-[#EF5A3F]" />
                          <span>{extraCount + (item.imageUrl ? 1 : 0)} photos</span>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-[#0B2545]/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                        <span className="text-xs text-white font-semibold flex items-center gap-1.5">
                          <Eye className="w-3.5 h-3.5" />
                          {extraCount > 0 ? 'Browse Photo Album' : 'View Photo & Details'}
                        </span>
                      </div>
                    </div>

                    <div className="p-5 space-y-2 flex-grow">
                      <div className="flex items-center justify-between text-xs text-[#4A5A70] gap-2">
                        <span className="flex items-center gap-1 truncate">
                          <MapPin className="w-3.5 h-3.5 text-[#EF5A3F] shrink-0" />
                          {item.location}
                        </span>
                        <span className="font-mono text-[#EF5A3F] uppercase font-semibold text-[10px] shrink-0">
                          {item.category}
                        </span>
                      </div>
                      <h2 className="font-display font-bold text-base text-[#0B2545] line-clamp-1">
                        {item.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-[#4A5A70] line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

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
              role="dialog"
              aria-modal="true"
              className="bg-white text-[#0B2545] rounded-lg max-w-4xl w-full overflow-hidden border border-[#E4DDD1] shadow-2xl"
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
                      aria-label="Previous photo"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveAlbumIndex((activeAlbumIndex + 1) % albumPhotos.length)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/70 hover:bg-[#EF5A3F] text-white cursor-pointer"
                      aria-label="Next photo"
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
                      className={`w-16 h-11 rounded overflow-hidden shrink-0 border-2 cursor-pointer transition-all ${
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
  );
}
