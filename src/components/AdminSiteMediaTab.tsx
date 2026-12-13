/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  Camera,
  Upload,
  RotateCcw,
  ExternalLink,
  Loader2,
  CheckCircle2
} from 'lucide-react';
import { PageId, SiteImageSlotDefinition } from '../types';
import {
  SITE_IMAGE_SLOTS,
  SITE_IMAGE_PAGE_GROUPS
} from '../lib/siteMediaCatalog';
import {
  useSiteMedia,
  getAspectClass,
  getObjectPositionClass
} from './SiteMediaContext';

interface AdminSiteMediaTabProps {
  setActivePage?: (page: PageId) => void;
  showNotice: (type: 'error' | 'success', message: string) => void;
}

export default function AdminSiteMediaTab({
  setActivePage,
  showNotice
}: AdminSiteMediaTabProps) {
  const {
    overrides,
    openSlotEditor,
    quickReplaceSlotFile,
    resetSlotOverride,
    setPhotoEditMode
  } = useSiteMedia();

  const [selectedGroup, setSelectedGroup] = useState<'All' | SiteImageSlotDefinition['pageGroup']>('All');
  const [draggingSlotId, setDraggingSlotId] = useState<string | null>(null);
  const [busySlotId, setBusySlotId] = useState<string | null>(null);

  const visibleSlots =
    selectedGroup === 'All'
      ? SITE_IMAGE_SLOTS
      : SITE_IMAGE_SLOTS.filter((slot) => slot.pageGroup === selectedGroup);

  const customizedCount = Object.keys(overrides).length;

  const handleCardDrop = async (slotId: string, e: React.DragEvent) => {
    e.preventDefault();
    setDraggingSlotId(null);
    const file = e.dataTransfer.files?.[0];
    if (!file) return;
    setBusySlotId(slotId);
    try {
      await quickReplaceSlotFile(slotId, file);
      showNotice('success', 'Photo replaced and published live across all devices.');
    } catch (err) {
      showNotice(
        'error',
        err instanceof Error ? err.message : 'Could not upload photo. Please try a valid JPEG, PNG, or WebP.'
      );
    } finally {
      setBusySlotId(null);
    }
  };

  const handleReset = async (slot: SiteImageSlotDefinition) => {
    setBusySlotId(slot.slotId);
    try {
      await resetSlotOverride(slot.slotId);
      showNotice('success', `Restored default image for "${slot.label}".`);
    } catch {
      showNotice('error', 'Could not reset this photo slot.');
    } finally {
      setBusySlotId(null);
    }
  };

  const launchLivePageEditMode = (targetPage: PageId = 'home') => {
    setPhotoEditMode(true);
    if (setActivePage) {
      setActivePage(targetPage);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-5 rounded-lg border border-[#E4DDD1] bg-white">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#087A55] font-semibold">
            <CheckCircle2 className="w-4 h-4" />
            <span>
              {customizedCount} of {SITE_IMAGE_SLOTS.length} site photos customized in Firestore (Free Tier)
            </span>
          </div>
          <h3 className="font-display font-semibold text-xl text-[#0B2545]">
            Every Website Photo — Drag &amp; Drop Manager
          </h3>
          <p className="text-xs text-[#4A5A70] max-w-2xl leading-relaxed">
            Drag and drop any portrait or landscape photograph onto any slot below, or click Replace &amp; Frame to adjust cropping and focal alignment so faces are never cut off.
          </p>
        </div>

        <button
          type="button"
          onClick={() => launchLivePageEditMode('home')}
          className="bg-[#C23B22] hover:bg-[#A32F1A] text-white text-xs font-semibold px-4 py-2.5 rounded-md transition-colors cursor-pointer inline-flex items-center gap-2 shrink-0 self-start lg:self-auto"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          <span>Edit Photos Directly on Live Pages</span>
        </button>
      </div>

      {/* Page Group Filter */}
      <div className="flex flex-wrap gap-2">
        {(['All', ...SITE_IMAGE_PAGE_GROUPS] as const).map((group) => {
          const active = selectedGroup === group;
          const count =
            group === 'All'
              ? SITE_IMAGE_SLOTS.length
              : SITE_IMAGE_SLOTS.filter((s) => s.pageGroup === group).length;
          return (
            <button
              key={group}
              type="button"
              onClick={() => setSelectedGroup(group)}
              className={`px-3.5 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer border ${
                active
                  ? 'bg-[#0B2545] text-white border-[#0B2545]'
                  : 'bg-white text-[#334660] border-[#D7CFC2] hover:border-[#0B2545]'
              }`}
            >
              {group} ({count})
            </button>
          );
        })}
      </div>

      {/* Slot Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {visibleSlots.map((slot) => {
          const override = overrides[slot.slotId];
          const activeSrc = override?.imageUrl || slot.defaultImageUrl;
          const aspectClass = getAspectClass(override?.aspectMode, 'aspect-[16/10]');
          const posClass = getObjectPositionClass(override?.objectPosition);
          const isBusy = busySlotId === slot.slotId;
          const isDrag = draggingSlotId === slot.slotId;

          return (
            <div
              key={slot.slotId}
              onDragOver={(e) => {
                e.preventDefault();
                setDraggingSlotId(slot.slotId);
              }}
              onDragLeave={() => setDraggingSlotId((prev) => (prev === slot.slotId ? null : prev))}
              onDrop={(e) => handleCardDrop(slot.slotId, e)}
              className={`rounded-lg border bg-white overflow-hidden flex flex-col justify-between transition-all ${
                isDrag
                  ? 'border-[#EF5A3F] ring-2 ring-[#EF5A3F]/30'
                  : 'border-[#E4DDD1] hover:border-[#0B2545]'
              }`}
            >
              <div>
                <div className="relative bg-[#EFE9DD] border-b border-[#E4DDD1] overflow-hidden aspect-[16/10]">
                  <img
                    src={activeSrc}
                    alt={override?.alt || slot.defaultAlt}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover ${posClass}`}
                  />

                  {isBusy && (
                    <div className="absolute inset-0 bg-[#0B2545]/75 flex items-center justify-center text-white text-xs font-semibold gap-2">
                      <Loader2 className="w-4 h-4 animate-spin text-[#EF5A3F]" />
                      <span>Saving photo...</span>
                    </div>
                  )}

                  {isDrag && !isBusy && (
                    <div className="absolute inset-0 bg-[#C23B22]/90 flex items-center justify-center text-white text-xs font-semibold gap-2">
                      <Upload className="w-4 h-4" />
                      <span>Drop photo here</span>
                    </div>
                  )}
                </div>

                <div className="p-4 space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-semibold text-[#C23B22]">{slot.pageGroup}</span>
                    <span
                      className={`font-semibold ${
                        override ? 'text-[#087A55]' : 'text-[#4A5A70]'
                      }`}
                    >
                      {override ? 'Custom Photo' : 'Default'}
                    </span>
                  </div>
                  <h4 className="font-display font-semibold text-base text-[#0B2545] leading-snug">
                    {slot.label}
                  </h4>
                  <p className="text-xs text-[#4A5A70] leading-relaxed">
                    {slot.recommendedNote}
                  </p>
                  {override && (
                    <p className="text-[11px] text-[#4A5A70] tabular-nums">
                      Frame: {override.aspectMode === 'default' ? aspectClass.replace('aspect-', '') : override.aspectMode} · Focus: {override.objectPosition}
                    </p>
                  )}
                </div>
              </div>

              <div className="px-4 py-3 border-t border-[#EEE8DE] flex items-center justify-between gap-2 text-xs">
                <button
                  type="button"
                  disabled={isBusy}
                  onClick={() => openSlotEditor(slot.slotId)}
                  className="bg-[#0B2545] hover:bg-[#07111F] text-white font-semibold px-3 py-1.5 rounded-md transition-colors cursor-pointer inline-flex items-center gap-1.5"
                >
                  <Camera className="w-3.5 h-3.5 text-[#EF5A3F]" />
                  <span>Replace / Frame</span>
                </button>

                {override && (
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => handleReset(slot)}
                    className="text-rose-700 hover:bg-rose-50 px-2.5 py-1.5 rounded-md font-semibold transition-colors cursor-pointer inline-flex items-center gap-1"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
