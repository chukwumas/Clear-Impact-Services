/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ProcessedImage {
  dataUrl: string;
  fileName: string;
}

export function compressImageFile(
  file: File,
  maxDimension = 960,
  quality = 0.8
): Promise<ProcessedImage> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error(`Failed to read ${file.name}`));
    reader.onload = (event) => {
      const img = new Image();
      img.onerror = () => reject(new Error(`Invalid image file: ${file.name}`));
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let { width, height } = img;
        if (width > maxDimension || height > maxDimension) {
          if (width > height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas context unavailable'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL('image/jpeg', quality);
        const baseName = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' ').trim();
        resolve({
          dataUrl,
          fileName: baseName || 'Gallery Photo',
        });
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  });
}

export async function compressImageFiles(
  files: FileList | File[],
  maxDimension = 960,
  quality = 0.8
): Promise<ProcessedImage[]> {
  const list = Array.from(files).filter((f) => f.type.startsWith('image/'));
  const results = await Promise.all(list.map((f) => compressImageFile(f, maxDimension, quality)));
  return results;
}
