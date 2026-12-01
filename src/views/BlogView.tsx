/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { User, Calendar, ArrowLeft, ArrowRight, X, ChevronLeft, ChevronRight, Images } from 'lucide-react';
import { BlogArticle } from '../types';
import { getStoredArticles } from '../utils/contentStore';

interface BlogViewProps {
  articles?: BlogArticle[];
}

export default function BlogView({ articles: propArticles }: BlogViewProps) {
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [localArticles, setLocalArticles] = useState<BlogArticle[]>(() => getStoredArticles());
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const sync = () => setLocalArticles(getStoredArticles());
    window.addEventListener('cisl-content-updated', sync);
    return () => window.removeEventListener('cisl-content-updated', sync);
  }, []);

  const articles = propArticles && propArticles.length > 0 ? propArticles : localArticles;
  const selectedArticle = articles.find((a) => a.id === selectedArticleId);

  const categories = ['All', 'Ed-Tech', 'Corporate Leadership', 'Cybersecurity', 'Hospitality Tech'];

  const filteredArticles =
    activeCategory === 'All'
      ? articles
      : articles.filter((a) => a.category.toLowerCase().includes(activeCategory.toLowerCase()));

  return (
    <div className="animate-fade-in font-sans text-[#0B2545]">
      <section className="bg-[#0B2545] text-white py-16 sm:py-20 border-b border-[#183862]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-5">
          <span className="font-mono text-xs uppercase tracking-widest text-[#EF5A3F] block">
            Briefings &amp; Editorial Notes
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Insights &amp; Articles
          </h1>
          <p className="text-base text-slate-300 max-w-2xl leading-relaxed">
            Practical perspectives on digital assessment in Nigerian schools, operational leadership, cybersecurity awareness, and hospitality modernization.
          </p>

          {!selectedArticle && (
            <div className="flex flex-wrap gap-2 pt-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                    activeCategory === cat
                      ? 'bg-[#EF5A3F] text-white'
                      : 'bg-[#13335C] text-slate-200 hover:bg-[#1A4275]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="bg-[#FAF8F4] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
          {selectedArticle ? (
            <article className="max-w-3xl mx-auto space-y-8 animate-fade-in">
              <button
                type="button"
                onClick={() => {
                  setSelectedArticleId(null);
                  setLightboxIndex(null);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#EF5A3F] hover:text-[#D9482E] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to all insights</span>
              </button>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#4A5A70]">
                <span className="font-mono text-[#EF5A3F] font-semibold uppercase tracking-wider">
                  {selectedArticle.category}
                </span>
                <span>·</span>
                <span className="flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5" /> {selectedArticle.author}
                </span>
                <span>·</span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" /> {selectedArticle.date}
                </span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0B2545] tracking-tight leading-tight">
                {selectedArticle.title}
              </h2>

              {selectedArticle.imageUrl && (
                <div className="rounded-lg overflow-hidden aspect-[16/9] bg-[#EFE9DD] border border-[#E4DDD1]">
                  <img
                    src={selectedArticle.imageUrl}
                    alt={selectedArticle.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div className="p-6 rounded-lg bg-white border border-[#E4DDD1]">
                <p className="text-base font-medium leading-relaxed text-[#0B2545]">
                  {selectedArticle.summary}
                </p>
              </div>

              <div className="space-y-5 text-base leading-relaxed text-[#334660]">
                {selectedArticle.content.split('\n\n').map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {selectedArticle.galleryImages && selectedArticle.galleryImages.length > 0 && (
                <div className="pt-8 border-t border-[#E4DDD1] space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#EF5A3F]">
                      <Images className="w-4 h-4" />
                      <span>Article Photo Gallery ({selectedArticle.galleryImages.length})</span>
                    </div>
                    <span className="text-xs text-[#4A5A70]">Select any photo to enlarge</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {selectedArticle.galleryImages.map((imgUrl, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setLightboxIndex(idx)}
                        className="aspect-[4/3] rounded-md overflow-hidden bg-[#EFE9DD] border border-[#E4DDD1] hover:border-[#0B2545] transition-colors cursor-pointer group"
                      >
                        <img
                          src={imgUrl}
                          alt={`${selectedArticle.title} photo ${idx + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {lightboxIndex !== null &&
                selectedArticle.galleryImages &&
                selectedArticle.galleryImages[lightboxIndex] && (
                  <div
                    className="fixed inset-0 z-50 bg-[#07111F]/80 flex items-center justify-center p-4 animate-fade-in"
                    onClick={() => setLightboxIndex(null)}
                  >
                    <div
                      className="bg-white text-[#0B2545] rounded-lg max-w-4xl w-full overflow-hidden border border-[#E4DDD1] shadow-2xl"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="relative aspect-[16/10] bg-[#07111F] flex items-center justify-center">
                        <img
                          src={selectedArticle.galleryImages[lightboxIndex]}
                          alt={`${selectedArticle.title} photo ${lightboxIndex + 1}`}
                          className="w-full h-full object-contain"
                        />
                        <button
                          type="button"
                          onClick={() => setLightboxIndex(null)}
                          className="absolute top-3 right-3 p-2 rounded-full bg-black/70 hover:bg-black text-white cursor-pointer"
                        >
                          <X className="w-5 h-5" />
                        </button>
                        {selectedArticle.galleryImages.length > 1 && (
                          <>
                            <button
                              type="button"
                              onClick={() =>
                                setLightboxIndex(
                                  (lightboxIndex - 1 + selectedArticle.galleryImages!.length) %
                                    selectedArticle.galleryImages!.length
                                )
                              }
                              className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/70 hover:bg-[#EF5A3F] text-white cursor-pointer"
                            >
                              <ChevronLeft className="w-5 h-5" />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setLightboxIndex((lightboxIndex + 1) % selectedArticle.galleryImages!.length)
                              }
                              className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/70 hover:bg-[#EF5A3F] text-white cursor-pointer"
                            >
                              <ChevronRight className="w-5 h-5" />
                            </button>
                          </>
                        )}
                      </div>
                      <div className="px-6 py-4 flex items-center justify-between text-xs text-[#4A5A70]">
                        <span className="font-semibold text-[#0B2545] line-clamp-1">
                          {selectedArticle.title}
                        </span>
                        <span className="font-mono">
                          {lightboxIndex + 1} / {selectedArticle.galleryImages.length}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

              <div className="pt-8 border-t border-[#E4DDD1] flex items-center justify-between text-xs text-[#4A5A70]">
                <span>Clear Impact Services · Insights</span>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedArticleId(null);
                    setLightboxIndex(null);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="text-[#0B2545] font-semibold hover:text-[#EF5A3F] cursor-pointer"
                >
                  Return to articles →
                </button>
              </div>
            </article>
          ) : (
            <div className="space-y-10 animate-fade-in">
              {filteredArticles.length > 0 && (
                <article
                  onClick={() => {
                    setSelectedArticleId(filteredArticles[0].id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="bg-white border border-[#E4DDD1] hover:border-[#0B2545] rounded-lg p-6 sm:p-10 cursor-pointer group transition-colors grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                >
                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex items-center gap-3 text-xs text-[#4A5A70]">
                      <span className="font-mono text-[#EF5A3F] font-semibold uppercase tracking-wider">
                        {filteredArticles[0].category}
                      </span>
                      <span>·</span>
                      <span>{filteredArticles[0].date}</span>
                    </div>

                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2545] group-hover:text-[#EF5A3F] transition-colors leading-snug">
                      {filteredArticles[0].title}
                    </h2>

                    <p className="text-sm sm:text-base text-[#4A5A70] leading-relaxed line-clamp-3">
                      {filteredArticles[0].summary}
                    </p>

                    <div className="pt-2 inline-flex items-center gap-2 text-sm font-semibold text-[#0B2545] group-hover:text-[#EF5A3F]">
                      <span>Read briefing</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="lg:col-span-5 rounded-md overflow-hidden aspect-[16/10] bg-[#EFE9DD] border border-[#E4DDD1]">
                    <img
                      src={filteredArticles[0].imageUrl}
                      alt={filteredArticles[0].title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </article>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredArticles.slice(1).map((article) => (
                  <article
                    key={article.id}
                    onClick={() => {
                      setSelectedArticleId(article.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="bg-white border border-[#E4DDD1] hover:border-[#0B2545] rounded-lg overflow-hidden cursor-pointer group flex flex-col justify-between transition-colors"
                  >
                    <div>
                      <div className="aspect-[16/10] bg-[#EFE9DD] border-b border-[#E4DDD1] overflow-hidden">
                        <img
                          src={article.imageUrl}
                          alt={article.title}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="p-6 space-y-2.5">
                        <div className="flex items-center gap-2 text-xs text-[#4A5A70]">
                          <span className="font-mono text-[#EF5A3F] font-semibold uppercase">
                            {article.category}
                          </span>
                          <span>·</span>
                          <span>{article.date}</span>
                        </div>
                        <h3 className="font-display font-bold text-lg text-[#0B2545] leading-snug group-hover:text-[#EF5A3F] transition-colors line-clamp-2">
                          {article.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#4A5A70] line-clamp-2 leading-relaxed">
                          {article.summary}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 py-4 border-t border-[#EEE8DE] flex items-center justify-between text-xs">
                      <span className="text-[#4A5A70]">{article.author}</span>
                      <span className="font-semibold text-[#0B2545] group-hover:text-[#EF5A3F]">
                        Read →
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
