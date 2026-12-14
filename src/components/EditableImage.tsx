/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Camera, Upload, Loader2, Image as ImageIcon } from 'lucide-react';
import {
  useSiteMedia,
  getAspectClass,
  getObjectPositionClass
} from './SiteMediaContext';
import { SITE_IMAGE_SLOT_MAP } from '../lib/siteMediaCatalog';

interface EditableImageProps {
  slotId: string;
  fallbackSrc?: string;
  fallbackAlt?: string;
  alt?: string;
  defaultAspectClass?: string;
  containerClassName?: string;
  className?: string;
  imgClassName?: string;
  objectFit?: 'cover' | 'contain';
}

export default function EditableImage({
  slotId,
  fallbackSrc,
  fallbackAlt,
  alt: altProp,
  defaultAspectClass,
  containerClassName = '',
  className = '',
  imgClassName = '',
  objectFit = 'cover'
}: EditableImageProps) {
  const {
    overrides,
    isApprovedAdmin,
    isPhotoEditMode,
    openSlotEditor,
    quickReplaceSlotFile
  } = useSiteMedia();

  const [isDragOver, setIsDragOver] = useState(false);
  const [isQuickUploading, setIsQuickUploading] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const slotDef = SITE_IMAGE_SLOT_MAP[slotId];
  const override = overrides[slotId];

  const src = override?.imageUrl || fallbackSrc || slotDef?.defaultImageUrl || '';
  const alt = override?.alt || fallbackAlt || altProp || slotDef?.defaultAlt || 'Clear Impact Services Limited';
  const baseAspect = defaultAspectClass ?? slotDef?.defaultAspectClass ?? 'aspect-[4/3]';
  const aspectClass = getAspectClass(override?.aspectMode, baseAspect);
  const objectPosClass = getObjectPositionClass(override?.objectPosition);
  const isAutoRatio = override?.aspectMode === 'auto';
  const fitClass = objectFit === 'contain' ? 'object-contain' : 'object-cover';

  const canEdit = isApprovedAdmin && isPhotoEditMode;

  const handleDrop = async (e: React.DragEvent) => {
    if (!canEdit) return;
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (!file) return;
    setIsQuickUploading(true);
    try {
      await quickReplaceSlotFile(slotId, file);
      setImgFailed(false);
    } catch (err) {
      console.error('Quick photo replace failed:', err);
      openSlotEditor(slotId);
    } finally {
      setIsQuickUploading(false);
    }
  };

  return (
    <div
      onDragOver={(e) => {
        if (!canEdit) return;
        e.preventDefault();
        e.stopPropagation();
        setIsDragOver(true);
      }}
      onDragLeave={(e) => {
        if (!canEdit) return;
        e.stopPropagation();
        setIsDragOver(false);
      }}
      onDrop={handleDrop}
      className={`relative overflow-hidden ${aspectClass} ${containerClassName} ${className} ${
        canEdit
          ? isDragOver
            ? 'ring-2 ring-[#EF5A3F] ring-offset-2'
            : 'ring-2 ring-dashed ring-[#EF5A3F]/75 hover:ring-[#EF5A3F]'
          : ''
      }`}
    >
      {src && !imgFailed ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`${
            isAutoRatio
              ? `w-full h-auto block ${fitClass}`
              : `w-full h-full ${fitClass} ${objectPosClass}`
          } ${imgClassName}`}
        />
      ) : (
        <div className="w-full h-full min-h-[180px] flex flex-col items-center justify-center gap-2 bg-[#EFE9DD] text-[#4A5A70] p-4 text-center">
          <ImageIcon className="w-6 h-6 opacity-60" />
          <span className="text-xs font-medium">{alt}</span>
        </div>
      )}

      {/* Admin Live-Page Edit Overlay (Completely absent from DOM for public visitors) */}
      {canEdit && (
        <div
          className={`absolute inset-0 transition-colors flex flex-col items-center justify-center p-4 ${
            isDragOver
              ? 'bg-[#0B2545]/80'
              : isQuickUploading
                ? 'bg-[#0B2545]/75'
                : 'bg-[#0B2545]/20 hover:bg-[#0B2545]/55'
          }`}
        >
          {isQuickUploading ? (
            <div className="bg-white text-[#0B2545] px-4 py-2 rounded-md shadow-lg text-xs font-semibold inline-flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin text-[#C23B22]" />
              <span>Saving photo...</span>
            </div>
          ) : isDragOver ? (
            <div className="bg-[#C23B22] text-white px-4 py-2.5 rounded-md shadow-lg text-xs font-semibold inline-flex items-center gap-2">
              <Upload className="w-4 h-4" />
              <span>Drop photo to replace now</span>
            </div>
          ) : (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                openSlotEditor(slotId);
              }}
              className="bg-[#0B2545]/95 hover:bg-[#C23B22] text-white text-xs font-semibold px-3.5 py-2 rounded-md shadow-lg transition-colors cursor-pointer inline-flex items-center gap-2"
            >
              <Camera className="w-3.5 h-3.5" />
              <span>Replace / Frame Photo</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
