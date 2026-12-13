/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { onAuthStateChanged, signOut, User } from 'firebase/auth';
import {
  Camera,
  Upload,
  X,
  RotateCcw,
  CheckCircle2,
  Loader2,
  Shield,
  LogOut,
  AlertCircle
} from 'lucide-react';
import {
  PageId,
  SiteImageAspectMode,
  SiteImageObjectPosition,
  SiteImageOverride
} from '../types';
import { auth } from '../lib/firebase';
import {
  checkIsApprovedAdmin,
  fetchPublicSiteImages,
  upsertSiteImageCloud,
  resetSiteImageCloud
} from '../lib/firestoreStore';
import { SITE_IMAGE_SLOT_MAP } from '../lib/siteMediaCatalog';
import { compressImageFile } from '../utils/imageUpload';
import { sanitizeImageUrl } from '../utils/sanitize';
import { useAccessibleModal } from '../utils/useAccessibleModal';

export interface SiteMediaContextValue {
  overrides: Record<string, SiteImageOverride>;
  currentUser: User | null;
  isApprovedAdmin: boolean;
  isPhotoEditMode: boolean;
  setPhotoEditMode: (enabled: boolean) => void;
  openSlotEditor: (slotId: string) => void;
  quickReplaceSlotFile: (slotId: string, file: File) => Promise<void>;
  saveSlotOverride: (input: {
    slotId: string;
    imageUrl: string;
    aspectMode: SiteImageAspectMode;
    objectPosition: SiteImageObjectPosition;
    alt?: string;
  }) => Promise<void>;
  resetSlotOverride: (slotId: string) => Promise<void>;
  refreshSiteImages: () => Promise<void>;
}

const SiteMediaContext = createContext<SiteMediaContextValue | null>(null);

export function useSiteMedia(): SiteMediaContextValue {
  const ctx = useContext(SiteMediaContext);
  if (!ctx) {
    throw new Error('useSiteMedia must be used within SiteMediaProvider');
  }
  return ctx;
}

export function getAspectClass(
  aspectMode: SiteImageAspectMode | undefined,
  defaultAspectClass: string
): string {
  switch (aspectMode) {
    case 'landscape':
      return 'aspect-[4/3]';
    case 'wide':
      return 'aspect-[16/10]';
    case 'portrait':
      return 'aspect-[3/4]';
    case 'square':
      return 'aspect-square';
    case 'auto':
      return '';
    case 'default':
    default:
      return defaultAspectClass;
  }
}

export function getObjectPositionClass(position: SiteImageObjectPosition | undefined): string {
  switch (position) {
    case 'top':
      return 'object-top';
    case 'bottom':
      return 'object-bottom';
    case 'center':
    default:
      return 'object-center';
  }
}

interface SiteMediaProviderProps {
  activePage: PageId;
  setActivePage: (page: PageId) => void;
  children: React.ReactNode;
}

export function SiteMediaProvider({
  activePage,
  setActivePage,
  children
}: SiteMediaProviderProps) {
  const [overrides, setOverrides] = useState<Record<string, SiteImageOverride>>({});
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isApprovedAdmin, setIsApprovedAdmin] = useState(false);
  const [isPhotoEditMode, setPhotoEditMode] = useState(false);

  // Live Modal Editor state
  const [editingSlotId, setEditingSlotId] = useState<string | null>(null);
  const [draftImageUrl, setDraftImageUrl] = useState('');
  const [draftAspectMode, setDraftAspectMode] = useState<SiteImageAspectMode>('default');
  const [draftObjectPosition, setDraftObjectPosition] = useState<SiteImageObjectPosition>('center');
  const [draftAlt, setDraftAlt] = useState('');
  const [isDraggingModal, setIsDraggingModal] = useState(false);
  const [isProcessingFile, setIsProcessingFile] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [editorError, setEditorError] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const photoModalRef = useAccessibleModal(Boolean(isApprovedAdmin && editingSlotId), () =>
    setEditingSlotId(null)
  );

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3600);
  }, []);

  const refreshSiteImages = useCallback(async () => {
    const cloudMap = await fetchPublicSiteImages();
    setOverrides(cloudMap);
  }, []);

  useEffect(() => {
    refreshSiteImages();
    const handleSync = () => {
      refreshSiteImages();
    };
    window.addEventListener('cisl-content-updated', handleSync);
    return () => window.removeEventListener('cisl-content-updated', handleSync);
  }, [refreshSiteImages]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (!user || !user.email || !user.emailVerified) {
        setIsApprovedAdmin(false);
        setPhotoEditMode(false);
        return;
      }
      const approved = await checkIsApprovedAdmin(user.email, user.emailVerified);
      setIsApprovedAdmin(approved);
      if (!approved) {
        setPhotoEditMode(false);
      }
    });
    return () => unsubscribe();
  }, []);

  const openSlotEditor = useCallback(
    (slotId: string) => {
      const slot = SITE_IMAGE_SLOT_MAP[slotId];
      const current = overrides[slotId];
      setEditingSlotId(slotId);
      setDraftImageUrl(current?.imageUrl || slot?.defaultImageUrl || '');
      setDraftAspectMode(current?.aspectMode || 'default');
      setDraftObjectPosition(current?.objectPosition || 'center');
      setDraftAlt(current?.alt || slot?.defaultAlt || '');
      setEditorError('');
    },
    [overrides]
  );

  const saveSlotOverride = useCallback(
    async (input: {
      slotId: string;
      imageUrl: string;
      aspectMode: SiteImageAspectMode;
      objectPosition: SiteImageObjectPosition;
      alt?: string;
    }) => {
      const saved = await upsertSiteImageCloud(input);
      setOverrides((prev) => ({ ...prev, [saved.slotId]: saved }));
    },
    []
  );

  const resetSlotOverride = useCallback(async (slotId: string) => {
    await resetSiteImageCloud(slotId);
    setOverrides((prev) => {
      const next = { ...prev };
      delete next[slotId];
      return next;
    });
  }, []);

  const quickReplaceSlotFile = useCallback(
    async (slotId: string, file: File) => {
      const processed = await compressImageFile(file, 1280, 0.82, 310000);
      const current = overrides[slotId];
      const slot = SITE_IMAGE_SLOT_MAP[slotId];
      // Smart orientation: if the uploaded photo is strongly portrait and the slot hasn't been customized yet, keep portrait cleanly visible
      const isPortraitUpload = processed.height > processed.width * 1.15;
      const nextAspect: SiteImageAspectMode =
        current?.aspectMode || (isPortraitUpload ? 'portrait' : 'default');
      const nextPos: SiteImageObjectPosition =
        current?.objectPosition || (isPortraitUpload ? 'top' : 'center');

      await saveSlotOverride({
        slotId,
        imageUrl: processed.dataUrl,
        aspectMode: nextAspect,
        objectPosition: nextPos,
        alt: current?.alt || slot?.defaultAlt
      });
      showToast(`Updated "${slot?.label || slotId}" live.`);
    },
    [overrides, saveSlotOverride, showToast]
  );

  const handleModalFile = async (file: File | undefined) => {
    if (!file) return;
    setIsProcessingFile(true);
    setEditorError('');
    try {
      const processed = await compressImageFile(file, 1280, 0.82, 310000);
      setDraftImageUrl(processed.dataUrl);
      if (processed.height > processed.width * 1.15 && draftAspectMode === 'default') {
        setDraftAspectMode('portrait');
        setDraftObjectPosition('top');
      }
    } catch (err) {
      setEditorError(err instanceof Error ? err.message : 'Could not process this image.');
    } finally {
      setIsProcessingFile(false);
    }
  };

  const handleModalSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSlotId) return;
    if (!draftImageUrl || !sanitizeImageUrl(draftImageUrl)) {
      setEditorError('Please upload a valid photo or paste an HTTPS image link.');
      return;
    }
    setIsSaving(true);
    setEditorError('');
    try {
      await saveSlotOverride({
        slotId: editingSlotId,
        imageUrl: draftImageUrl,
        aspectMode: draftAspectMode,
        objectPosition: draftObjectPosition,
        alt: draftAlt
      });
      const label = SITE_IMAGE_SLOT_MAP[editingSlotId]?.label || editingSlotId;
      setEditingSlotId(null);
      showToast(`Saved "${label}" to cloud.`);
    } catch (err) {
      setEditorError(err instanceof Error ? err.message : 'Could not save image override.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleModalReset = async () => {
    if (!editingSlotId) return;
    setIsSaving(true);
    setEditorError('');
    try {
      await resetSlotOverride(editingSlotId);
      const label = SITE_IMAGE_SLOT_MAP[editingSlotId]?.label || editingSlotId;
      setEditingSlotId(null);
      showToast(`Restored default photo for "${label}".`);
    } catch (err) {
      setEditorError(err instanceof Error ? err.message : 'Could not reset image.');
    } finally {
      setIsSaving(false);
    }
  };

  const activeSlot = editingSlotId ? SITE_IMAGE_SLOT_MAP[editingSlotId] : null;
  const previewAspectClass = getAspectClass(
    draftAspectMode,
    activeSlot?.defaultAspectClass || 'aspect-[4/3]'
  );

  return (
    <SiteMediaContext.Provider
      value={{
        overrides,
        currentUser,
        isApprovedAdmin,
        isPhotoEditMode,
        setPhotoEditMode,
        openSlotEditor,
        quickReplaceSlotFile,
        saveSlotOverride,
        resetSlotOverride,
        refreshSiteImages
      }}
    >
      {children}

      {/* Admin-only Toast Feedback */}
      {isApprovedAdmin && toastMessage && (
        <div
          role="status"
          className="fixed top-24 right-5 z-50 bg-[#0B2545] text-white border border-[#1E4373] rounded-lg px-4 py-3 shadow-xl flex items-center gap-2.5 text-xs font-medium max-w-sm animate-fade-in"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Discreet Floating Admin Toolbar — Rendered STRICTLY for Verified Signed-In Admins */}
      {isApprovedAdmin && activePage !== 'admin' && (
        <div className="fixed bottom-5 left-5 z-40 bg-[#0B2545]/95 backdrop-blur-sm text-white border border-[#1E4373] rounded-lg shadow-xl px-3 py-2 flex flex-wrap items-center gap-2 text-xs">
          <button
            type="button"
            onClick={() => setPhotoEditMode((prev) => !prev)}
            className={`px-3 py-1.5 rounded-md font-semibold transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
              isPhotoEditMode
                ? 'bg-[#C23B22] text-white'
                : 'bg-white/10 hover:bg-white/20 text-slate-100'
            }`}
          >
            <Camera className="w-3.5 h-3.5" />
            <span>{isPhotoEditMode ? 'Photo Edit Mode: ON' : 'Edit Page Photos'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setPhotoEditMode(false);
              setActivePage('admin');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="px-2.5 py-1.5 rounded-md bg-white/10 hover:bg-white/20 text-slate-100 font-medium transition-colors cursor-pointer inline-flex items-center gap-1.5"
          >
            <Shield className="w-3.5 h-3.5 text-[#EF5A3F]" />
            <span>Admin</span>
          </button>

          <button
            type="button"
            onClick={async () => {
              setPhotoEditMode(false);
              await signOut(auth);
            }}
            className="p-1.5 rounded-md text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            title={`Sign out (${currentUser?.email || ''})`}
            aria-label="Sign out of administrator session"
          >
            <LogOut className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Live Photo Replacement & Framing Modal */}
      {isApprovedAdmin && editingSlotId && (
        <div
          className="fixed inset-0 z-50 bg-[#07111F]/75 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setEditingSlotId(null)}
        >
          <div
            ref={photoModalRef}
            role="dialog"
            aria-modal="true"
            aria-label="Replace site photograph"
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
            className="bg-white border border-[#E4DDD1] rounded-lg shadow-2xl w-full max-w-2xl overflow-hidden text-left my-auto"
          >
            <div className="px-6 py-4 bg-[#0B2545] text-white flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#EF5A3F]">
                  {activeSlot?.pageGroup || 'Site Media'}
                </p>
                <h2 className="font-display text-lg font-semibold text-white">
                  {activeSlot?.label || editingSlotId}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setEditingSlotId(null)}
                className="p-1.5 rounded-md text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer"
                aria-label="Close photo editor"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleModalSave} className="p-6 space-y-5 max-h-[82vh] overflow-y-auto">
              {editorError && (
                <div className="p-3 rounded-md bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{editorError}</span>
                </div>
              )}

              {/* Preview + Dropzone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-start">
                <div className="space-y-2">
                  <span className="text-xs font-semibold text-[#0B2545] block">Live Preview</span>
                  <div
                    className={`w-full rounded-md overflow-hidden border border-[#E4DDD1] bg-[#EFE9DD] ${previewAspectClass} ${
                      draftAspectMode === 'auto' ? 'max-h-64' : ''
                    }`}
                  >
                    {draftImageUrl ? (
                      <img
                        src={draftImageUrl}
                        alt={draftAlt || activeSlot?.defaultAlt || 'Preview'}
                        referrerPolicy="no-referrer"
                        className={`w-full ${
                          draftAspectMode === 'auto'
                            ? 'h-auto max-h-64 object-contain mx-auto'
                            : `h-full object-cover ${getObjectPositionClass(draftObjectPosition)}`
                        }`}
                      />
                    ) : (
                      <div className="w-full h-40 flex items-center justify-center text-xs text-[#4A5A70]">
                        No photo selected
                      </div>
                    )}
                  </div>
                  {activeSlot?.recommendedNote && (
                    <p className="text-[11px] text-[#4A5A70]">{activeSlot.recommendedNote}</p>
                  )}
                </div>

                <div className="space-y-3">
                  <span className="text-xs font-semibold text-[#0B2545] block">
                    Upload Portrait or Landscape Photo
                  </span>
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDraggingModal(true);
                    }}
                    onDragLeave={() => setIsDraggingModal(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setIsDraggingModal(false);
                      handleModalFile(e.dataTransfer.files?.[0]);
                    }}
                    onClick={() => fileInputRef.current?.click()}
                    className={`border-2 border-dashed rounded-lg p-5 text-center cursor-pointer transition-colors ${
                      isDraggingModal
                        ? 'border-[#EF5A3F] bg-[#FFF5F2]'
                        : 'border-[#D7CFC2] hover:border-[#0B2545] bg-[#FAF8F4]'
                    }`}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/gif"
                      className="hidden"
                      onChange={(e) => {
                        handleModalFile(e.target.files?.[0]);
                        e.target.value = '';
                      }}
                    />
                    {isProcessingFile ? (
                      <div className="flex flex-col items-center gap-2 text-xs text-[#0B2545]">
                        <Loader2 className="w-6 h-6 animate-spin text-[#EF5A3F]" />
                        <span>Optimizing photo for fast loading...</span>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-2 text-xs text-[#4A5A70]">
                        <Upload className="w-6 h-6 text-[#EF5A3F]" />
                        <span className="font-semibold text-[#0B2545]">
                          Drag &amp; drop a photo here, or click to browse
                        </span>
                        <span className="text-[11px]">
                          Supports JPEG, PNG, WebP (portrait or landscape)
                        </span>
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="text-[11px] font-semibold text-[#4A5A70] block mb-1">
                      Or paste an HTTPS image URL
                    </label>
                    <input
                      type="url"
                      placeholder="https://..."
                      value={draftImageUrl.startsWith('data:') ? '' : draftImageUrl}
                      onChange={(e) => setDraftImageUrl(e.target.value)}
                      className="w-full px-3 py-2 rounded-md border border-[#D7CFC2] text-xs text-[#0B2545] focus:border-[#0B2545] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Framing & Orientation Controls */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#EEE8DE]">
                <div>
                  <label className="text-xs font-semibold text-[#0B2545] block mb-1.5">
                    Frame Shape (Portrait / Landscape)
                  </label>
                  <select
                    value={draftAspectMode}
                    onChange={(e) => setDraftAspectMode(e.target.value as SiteImageAspectMode)}
                    className="w-full px-3 py-2 rounded-md border border-[#D7CFC2] bg-white text-xs text-[#0B2545] focus:border-[#0B2545] focus:outline-none"
                  >
                    <option value="default">Default Slot Shape</option>
                    <option value="landscape">Landscape (4:3)</option>
                    <option value="wide">Wide Landscape (16:10)</option>
                    <option value="portrait">Portrait (3:4 — Best for Standing People)</option>
                    <option value="square">Square (1:1)</option>
                    <option value="auto">Natural / Uncropped Photo Ratio</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-[#0B2545] block mb-1.5">
                    Focal Alignment (Prevent Cropping Faces)
                  </label>
                  <select
                    value={draftObjectPosition}
                    onChange={(e) =>
                      setDraftObjectPosition(e.target.value as SiteImageObjectPosition)
                    }
                    className="w-full px-3 py-2 rounded-md border border-[#D7CFC2] bg-white text-xs text-[#0B2545] focus:border-[#0B2545] focus:outline-none"
                  >
                    <option value="top">Top (Best for People &amp; Portraits)</option>
                    <option value="center">Center (Balanced)</option>
                    <option value="bottom">Bottom</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#0B2545] block mb-1.5">
                  Photo Description (Accessible Alt Text)
                </label>
                <input
                  type="text"
                  maxLength={240}
                  value={draftAlt}
                  onChange={(e) => setDraftAlt(e.target.value)}
                  placeholder="Describe who or what is shown in this photo"
                  className="w-full px-3 py-2 rounded-md border border-[#D7CFC2] text-xs text-[#0B2545] focus:border-[#0B2545] focus:outline-none"
                />
              </div>

              <div className="pt-3 border-t border-[#EEE8DE] flex flex-wrap items-center justify-between gap-3">
                {overrides[editingSlotId] ? (
                  <button
                    type="button"
                    disabled={isSaving}
                    onClick={handleModalReset}
                    className="text-xs font-semibold text-rose-700 hover:text-rose-800 inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset to Original</span>
                  </button>
                ) : (
                  <span className="text-[11px] text-[#4A5A70]">Currently using default photo</span>
                )}

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setEditingSlotId(null)}
                    className="px-4 py-2 rounded-md border border-[#D7CFC2] text-xs font-semibold text-[#334660] hover:border-[#0B2545] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSaving || isProcessingFile}
                    className="px-5 py-2 rounded-md bg-[#0B2545] hover:bg-[#07111F] text-white text-xs font-semibold inline-flex items-center gap-2 cursor-pointer disabled:opacity-60"
                  >
                    {isSaving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                    <span>Save Live Photo</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </SiteMediaContext.Provider>
  );
}
