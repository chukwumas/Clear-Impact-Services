/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { User, Calendar, ArrowLeft, ArrowRight, X, ChevronLeft, ChevronRight, Images } from 'lucide-react';
import { BlogArticle } from '../types';
import { BLOG_ARTICLES } from '../data';
import { fetchArticlePhotos } from '../lib/firestoreStore';
import ScrollReveal from '../components/ScrollReveal';
import { useAccessibleModal } from '../utils/useAccessibleModal';

interface BlogViewProps {
  articles?: BlogArticle[];
}

export default function BlogView({ articles: propArticles }: BlogViewProps) {
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [articleGalleryPhotos, setArticleGalleryPhotos] = useState<string[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const lightboxRef = useAccessibleModal(lightboxIndex !== null, () => setLightboxIndex(null));

  const articles = propArticles && propArticles.length > 0 ? propArticles : BLOG_ARTICLES;
  const selectedArticle = articles.find((a) => a.id === selectedArticleId);

  useEffect(() => {
    let cancelled = false;
    if (!selectedArticle) {
      setArticleGalleryPhotos([]);
      return;
    }
    const base = selectedArticle.galleryImages || [];
    setArticleGalleryPhotos(base);
    if (selectedArticle.isCloudSynced && (selectedArticle.photoCount || 0) > 0) {
      fetchArticlePhotos(selectedArticle.id).then((photos) => {
        if (!cancelled && photos.length > 0) {
          setArticleGalleryPhotos(photos);
        }
      });
    }
    return () => {
      cancelled = true;
    };
  }, [selectedArticle]);

  const categories = ['All', 'Ed-Tech', 'Corporate Leadership', 'Cybersecurity', 'Hospitality Tech'];

  const filteredArticles =
    activeCategory === 'All'
      ? articles
      : articles.filter((a) => a.category.toLowerCase().includes(activeCategory.toLowerCase()));

  return (
    <div className="animate-fade-in font-sans text-[#0B2545]">
      <section className="bg-[#0B2545] text-white py-16 sm:py-20 border-b border-[#183862]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-5">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#EF5A3F] block">
            Briefings &amp; Editorial Notes
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white">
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
                      ? 'bg-[#C23B22] text-white'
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
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#C23B22] hover:text-[#A32F1A] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to all insights</span>
              </button>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#4A5A70]">
                <span className="text-[#C23B22] font-semibold uppercase tracking-[0.1em]">
                  {selectedArticle.category}
                </span>
                <span>·</span>
                <span className="flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5" /> {selectedArticle.author}
                </span>
                <span>·</span>
                <span className="flex items-center gap-1.5 tabular-nums">
                  <Calendar className="w-3.5 h-3.5" /> {selectedArticle.date}
                </span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B2545] tracking-tight leading-tight">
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

              {articleGalleryPhotos.length > 0 && (
                <div className="pt-8 border-t border-[#E4DDD1] space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#C23B22]">
                      <Images className="w-4 h-4" aria-hidden="true" />
                      <span>Article Photo Gallery ({articleGalleryPhotos.length})</span>
                    </div>
                    <span className="text-xs text-[#4A5A70]">Select any photo to enlarge</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {articleGalleryPhotos.map((imgUrl, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setLightboxIndex(idx)}
                        aria-label={`Enlarge ${selectedArticle.title} photo ${idx + 1}`}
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
                articleGalleryPhotos[lightboxIndex] && (
                  <div
                    className="fixed inset-0 z-50 bg-[#07111F]/80 flex items-center justify-center p-4 animate-fade-in"
                    onClick={() => setLightboxIndex(null)}
                  >
                    <div
                      ref={lightboxRef}
                      role="dialog"
                      aria-modal="true"
                      aria-label={`${selectedArticle.title} photo gallery`}
                      tabIndex={-1}
                      className="bg-white text-[#0B2545] rounded-lg max-w-4xl w-full overflow-hidden border border-[#E4DDD1] shadow-2xl"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="relative aspect-[16/10] bg-[#07111F] flex items-center justify-center">
                        <img
                          src={articleGalleryPhotos[lightboxIndex]}
                          alt={`${selectedArticle.title} photo ${lightboxIndex + 1}`}
                          className="w-full h-full object-contain"
                        />
                        <button
                          type="button"
                          onClick={() => setLightboxIndex(null)}
                          aria-label="Close photo lightbox"
                          className="absolute top-3 right-3 p-2 rounded-full bg-black/70 hover:bg-black text-white cursor-pointer"
                        >
                          <X className="w-5 h-5" aria-hidden="true" />
                        </button>
                        {articleGalleryPhotos.length > 1 && (
                          <>
                            <button
                              type="button"
                              onClick={() =>
                                setLightboxIndex(
                                  (lightboxIndex - 1 + articleGalleryPhotos.length) %
                                    articleGalleryPhotos.length
                                )
                              }
                              aria-label="Previous photo"
                              className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/70 hover:bg-[#C23B22] text-white cursor-pointer"
                            >
                              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setLightboxIndex((lightboxIndex + 1) % articleGalleryPhotos.length)
                              }
                              aria-label="Next photo"
                              className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/70 hover:bg-[#C23B22] text-white cursor-pointer"
                            >
                              <ChevronRight className="w-5 h-5" aria-hidden="true" />
                            </button>
                          </>
                        )}
                      </div>
                      <div className="px-6 py-4 flex items-center justify-between text-xs text-[#4A5A70]">
                        <span className="font-semibold text-[#0B2545] line-clamp-1">
                          {selectedArticle.title}
                        </span>
                        <span className="font-medium tabular-nums">
                          {lightboxIndex + 1} / {articleGalleryPhotos.length}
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
                  className="text-[#0B2545] font-semibold hover:text-[#C23B22] cursor-pointer"
                >
                  Return to articles →
                </button>
              </div>
            </article>
          ) : (
            <div className="space-y-10 animate-fade-in">
              {filteredArticles.length > 0 && (
                <ScrollReveal
                  as="article"
                  className="bg-white border border-[#E4DDD1] hover:border-[#0B2545] rounded-lg transition-colors overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedArticleId(filteredArticles[0].id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="w-full text-left p-6 sm:p-10 cursor-pointer group grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                  >
                    <div className="lg:col-span-7 space-y-4">
                      <div className="flex items-center gap-3 text-xs text-[#4A5A70]">
                        <span className="text-[#C23B22] font-semibold uppercase tracking-[0.1em]">
                          {filteredArticles[0].category}
                        </span>
                        <span>·</span>
                        <span className="tabular-nums">{filteredArticles[0].date}</span>
                      </div>

                      <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B2545] group-hover:text-[#C23B22] transition-colors leading-snug">
                        {filteredArticles[0].title}
                      </h2>

                      <p className="text-sm sm:text-base text-[#4A5A70] leading-relaxed line-clamp-3">
                        {filteredArticles[0].summary}
                      </p>

                      <div className="pt-2 inline-flex items-center gap-2 text-sm font-semibold text-[#0B2545] group-hover:text-[#C23B22]">
                        <span>Read briefing</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </div>
                    </div>

                    <div className="lg:col-span-5 rounded-md overflow-hidden aspect-[16/10] bg-[#EFE9DD] border border-[#E4DDD1]">
                      <img
                        src={filteredArticles[0].imageUrl}
                        alt={filteredArticles[0].title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </button>
                </ScrollReveal>
              )}

              <ScrollReveal className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredArticles.slice(1).map((article) => (
                  <article
                    key={article.id}
                    className="bg-white border border-[#E4DDD1] hover:border-[#0B2545] rounded-lg overflow-hidden group flex flex-col transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedArticleId(article.id);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="text-left cursor-pointer flex flex-col justify-between flex-grow w-full"
                    >
                      <div className="w-full">
                        <div className="aspect-[16/10] bg-[#EFE9DD] border-b border-[#E4DDD1] overflow-hidden">
                          <img
                            src={article.imageUrl}
                            alt={article.title}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <div className="p-6 space-y-2.5">
                          <div className="flex items-center gap-2 text-xs text-[#4A5A70]">
                            <span className="text-[#C23B22] font-semibold uppercase tracking-wider">
                              {article.category}
                            </span>
                            <span>·</span>
                            <span className="tabular-nums">{article.date}</span>
                          </div>
                          <h3 className="font-display font-semibold text-lg text-[#0B2545] leading-snug group-hover:text-[#C23B22] transition-colors line-clamp-2">
                            {article.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-[#4A5A70] line-clamp-2 leading-relaxed">
                            {article.summary}
                          </p>
                        </div>
                      </div>

                      <div className="w-full px-6 py-4 border-t border-[#EEE8DE] flex items-center justify-between text-xs">
                        <span className="text-[#4A5A70]">{article.author}</span>
                        <span className="font-semibold text-[#0B2545] group-hover:text-[#C23B22]">
                          Read →
                        </span>
                      </div>
                    </button>
                  </article>
                ))}
              </ScrollReveal>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
