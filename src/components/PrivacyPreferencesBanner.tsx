/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { ShieldCheck, SlidersHorizontal, X, Check } from 'lucide-react';
import { PageId } from '../types';
import {
  loadPrivacyPreferences,
  savePrivacyPreferences,
  OPEN_PRIVACY_MODAL_EVENT,
  PrivacyPreferences,
  PRIVACY_NOTICE_VERSION
} from '../lib/privacy';
import { useAccessibleModal } from '../utils/useAccessibleModal';

interface PrivacyPreferencesBannerProps {
  setActivePage: (page: PageId) => void;
}

export default function PrivacyPreferencesBanner({ setActivePage }: PrivacyPreferencesBannerProps) {
  const [prefs, setPrefs] = useState<PrivacyPreferences>(() => loadPrivacyPreferences());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [draftAiEnabled, setDraftAiEnabled] = useState<boolean>(prefs.aiAssistantEnabled);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOpen = () => {
      const latest = loadPrivacyPreferences();
      setPrefs(latest);
      setDraftAiEnabled(latest.aiAssistantEnabled);
      setIsModalOpen(true);
    };
    window.addEventListener(OPEN_PRIVACY_MODAL_EVENT, handleOpen);
    return () => window.removeEventListener(OPEN_PRIVACY_MODAL_EVENT, handleOpen);
  }, []);

  useAccessibleModal(isModalOpen, () => setIsModalOpen(false), modalRef);

  const handleAcceptAll = () => {
    const saved = savePrivacyPreferences({ aiAssistantEnabled: true });
    setPrefs(saved);
    setDraftAiEnabled(true);
    setIsModalOpen(false);
  };

  const handleRejectOptional = () => {
    const saved = savePrivacyPreferences({ aiAssistantEnabled: false });
    setPrefs(saved);
    setDraftAiEnabled(false);
    setIsModalOpen(false);
  };

  const handleSaveCustom = () => {
    const saved = savePrivacyPreferences({ aiAssistantEnabled: draftAiEnabled });
    setPrefs(saved);
    setIsModalOpen(false);
  };

  const navigateLegal = (page: PageId) => {
    setIsModalOpen(false);
    setActivePage(page);
  };

  return (
    <>
      {/* Non-blocking First-Visit Privacy Notice Bar (Equal visual weight for Accept / Reject / Manage) */}
      {!prefs.decisionMade && !isModalOpen && (
        <aside
          aria-label="Privacy and storage preferences notice"
          className="fixed bottom-4 left-4 right-4 sm:right-24 z-40 max-w-2xl bg-white border border-[#D7CFC2] rounded-lg shadow-xl p-4 sm:p-5 text-left text-[#0B2545]"
        >
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#087A55] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-3 flex-grow">
              <div className="space-y-1">
                <h2 className="font-display text-sm font-semibold text-[#0B2545]">
                  Your Privacy Preferences
                </h2>
                <p className="text-xs text-[#334660] leading-relaxed">
                  We use zero advertising trackers and self-host our fonts. We only use strictly necessary site storage and an optional AI advisory chat assistant. Review our{' '}
                  <button
                    type="button"
                    onClick={() => navigateLegal('privacy')}
                    className="text-[#C23B22] font-semibold underline hover:text-[#A32F1A] cursor-pointer"
                  >
                    Privacy Policy
                  </button>{' '}
                  and{' '}
                  <button
                    type="button"
                    onClick={() => navigateLegal('cookies')}
                    className="text-[#C23B22] font-semibold underline hover:text-[#A32F1A] cursor-pointer"
                  >
                    Cookie Policy
                  </button>
                  .
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleAcceptAll}
                  className="bg-[#0B2545] hover:bg-[#07111F] text-white text-xs font-semibold px-3.5 py-2 rounded-md transition-colors cursor-pointer"
                >
                  Accept All
                </button>
                <button
                  type="button"
                  onClick={handleRejectOptional}
                  className="bg-[#0B2545] hover:bg-[#07111F] text-white text-xs font-semibold px-3.5 py-2 rounded-md transition-colors cursor-pointer"
                >
                  Reject Optional
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDraftAiEnabled(prefs.aiAssistantEnabled);
                    setIsModalOpen(true);
                  }}
                  className="border border-[#0B2545] text-[#0B2545] hover:bg-[#FAF8F4] text-xs font-semibold px-3.5 py-2 rounded-md transition-colors cursor-pointer inline-flex items-center gap-1.5"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Manage Preferences</span>
                </button>
              </div>
            </div>
          </div>
        </aside>
      )}

      {/* Granular Privacy Preferences Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#07111F]/70 flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="privacy-prefs-title"
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
            className="bg-white text-[#0B2545] rounded-lg max-w-lg w-full border border-[#E4DDD1] shadow-2xl overflow-hidden text-left"
          >
            <div className="bg-[#0B2545] text-white px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#EF5A3F]" aria-hidden="true" />
                <h2 id="privacy-prefs-title" className="font-display text-lg font-semibold">
                  Privacy &amp; Storage Preferences
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                aria-label="Close privacy preferences"
                className="p-1.5 rounded-md text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <p className="text-xs sm:text-sm text-[#334660] leading-relaxed">
                CISL Africa does not run third-party advertising pixels, behavioral analytics cookies, or remote web-font trackers. Choose how you would like optional features to behave on this device.
              </p>

              {/* Category 1: Strictly Necessary */}
              <div className="p-4 rounded-md bg-[#FAF8F4] border border-[#E4DDD1] flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <h3 className="font-display text-sm font-semibold text-[#0B2545]">
                    Strictly Necessary Storage
                  </h3>
                  <p className="text-xs text-[#4A5A70] leading-relaxed">
                    Stores your privacy preference selection and enables core security &amp; content display. Always active.
                  </p>
                </div>
                <span className="shrink-0 text-xs font-semibold text-[#087A55] inline-flex items-center gap-1 pt-0.5">
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  Always Active
                </span>
              </div>

              {/* Category 2: Optional AI Assistant */}
              <div className="p-4 rounded-md bg-white border border-[#E4DDD1] flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <label
                    htmlFor="pref-ai-assistant"
                    className="font-display text-sm font-semibold text-[#0B2545] block cursor-pointer"
                  >
                    AI Advisory Assistant (&ldquo;Kemi&rdquo;)
                  </label>
                  <p className="text-xs text-[#4A5A70] leading-relaxed">
                    Shows the optional interactive AI chat launcher. When enabled and used, questions you type are processed via Google Gemini through our server proxy. You can disable this anytime and still contact our human team by form, email, or phone.
                  </p>
                </div>
                <input
                  id="pref-ai-assistant"
                  type="checkbox"
                  checked={draftAiEnabled}
                  onChange={(e) => setDraftAiEnabled(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#0B2545] cursor-pointer shrink-0"
                />
              </div>

              {/* Category 3: Analytics & Advertising (Transparently None) */}
              <div className="p-4 rounded-md bg-[#FAF8F4] border border-[#E4DDD1] flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <h3 className="font-display text-sm font-semibold text-[#0B2545]">
                    Marketing &amp; Analytics Trackers
                  </h3>
                  <p className="text-xs text-[#4A5A70] leading-relaxed">
                    Not used on cisl.africa. Zero third-party advertising or cross-site tracking cookies are loaded.
                  </p>
                </div>
                <span className="shrink-0 text-xs font-semibold text-[#4A5A70] pt-0.5">
                  None Used
                </span>
              </div>

              {prefs.updatedAt && (
                <p className="text-[11px] text-[#4A5A70] tabular-nums">
                  Current record: Version {prefs.version || PRIVACY_NOTICE_VERSION} · Saved{' '}
                  {new Date(prefs.updatedAt).toLocaleString()}
                </p>
              )}

              <div className="pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-[#EEE8DE]">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleRejectOptional}
                    className="border border-[#0B2545] text-[#0B2545] hover:bg-[#FAF8F4] text-xs font-semibold px-3.5 py-2 rounded-md transition-colors cursor-pointer"
                  >
                    Reject Optional
                  </button>
                  <button
                    type="button"
                    onClick={handleAcceptAll}
                    className="border border-[#0B2545] text-[#0B2545] hover:bg-[#FAF8F4] text-xs font-semibold px-3.5 py-2 rounded-md transition-colors cursor-pointer"
                  >
                    Accept All
                  </button>
                </div>
                <button
                  type="button"
                  onClick={handleSaveCustom}
                  className="bg-[#0B2545] hover:bg-[#07111F] text-white text-xs font-semibold px-4 py-2 rounded-md transition-colors cursor-pointer"
                >
                  Save Preferences
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
