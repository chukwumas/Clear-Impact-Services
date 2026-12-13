/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ProcessedImage {
  dataUrl: string;
  fileName: string;
  width: number;
  height: number;
}

const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB per image
const ALLOWED_IMAGE_EXTENSIONS = new Set(['jpg', 'jpeg', 'png', 'webp', 'gif']);
const DISALLOWED_EXECUTABLE_EXTENSIONS = new Set([
  'php', 'phtml', 'phar', 'jsp', 'jspx', 'asp', 'aspx', 'exe', 'sh', 'bat', 'cmd',
  'js', 'mjs', 'cjs', 'ts', 'html', 'htm', 'svg', 'xml', 'cgi', 'pl', 'py', 'rb'
]);

/**
 * Inspects the raw leading bytes (magic numbers) of a File to confirm it is genuinely
 * a JPEG, PNG, GIF, or WebP image rather than trusting file.type or filename alone.
 */
export async function detectRealImageType(
  file: File
): Promise<'image/jpeg' | 'image/png' | 'image/gif' | 'image/webp' | null> {
  const headerBuffer = await file.slice(0, 16).arrayBuffer();
  const bytes = new Uint8Array(headerBuffer);
  if (bytes.length < 12) return null;

  // JPEG: FF D8 FF
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return 'image/jpeg';
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a
  ) {
    return 'image/png';
  }

  // GIF87a / GIF89a
  if (
    bytes[0] === 0x47 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x38 &&
    (bytes[4] === 0x37 || bytes[4] === 0x39) &&
    bytes[5] === 0x61
  ) {
    return 'image/gif';
  }

  // WebP: RIFF....WEBP
  if (
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  ) {
    return 'image/webp';
  }

  return null;
}

/**
 * Validates file size, rejects double/executable extensions (e.g. selfie.jpg.php),
 * rejects SVG/scriptable formats, and verifies actual image magic bytes.
 */
export async function validateImageFile(file: File): Promise<void> {
  if (!file || file.size === 0) {
    throw new Error('Selected file is empty.');
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    throw new Error(`"${file.name}" exceeds the 10 MB upload limit.`);
  }

  const lowerName = file.name.toLowerCase();
  const segments = lowerName.split('.').filter(Boolean);
  const finalExt = segments.length > 1 ? segments[segments.length - 1] : '';

  if (!ALLOWED_IMAGE_EXTENSIONS.has(finalExt)) {
    throw new Error(
      `Unsupported file extension for "${file.name}". Only JPG, PNG, WebP, or GIF images are allowed.`
    );
  }

  // Reject disguised double extensions such as "selfie.jpg.php" or "avatar.php.jpg"
  for (const part of segments.slice(1)) {
    if (DISALLOWED_EXECUTABLE_EXTENSIONS.has(part)) {
      throw new Error(`Blocked potentially unsafe filename "${file.name}".`);
    }
  }

  // Verify real binary signature (magic bytes), ignoring spoofable MIME types
  const detectedType = await detectRealImageType(file);
  if (!detectedType) {
    throw new Error(
      `"${file.name}" does not match a valid JPG, PNG, WebP, or GIF file signature.`
    );
  }
}

export async function compressImageFile(
  file: File,
  maxDimension = 960,
  quality = 0.78,
  maxDataUrlChars = 310000
): Promise<ProcessedImage> {
  await validateImageFile(file);

  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error(`Invalid or corrupted image file: ${file.name}`));
    };
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('Canvas context unavailable'));
        return;
      }

      let currentMaxDim = maxDimension;
      let currentQuality = quality;
      let dataUrl = '';

      for (let attempt = 0; attempt < 5; attempt++) {
        let { width, height } = img;
        if (width <= 0 || height <= 0) {
          reject(new Error(`Invalid image dimensions: ${file.name}`));
          return;
        }
        if (width > currentMaxDim || height > currentMaxDim) {
          if (width > height) {
            height = Math.round((height * currentMaxDim) / width);
            width = currentMaxDim;
          } else {
            width = Math.round((width * currentMaxDim) / height);
            height = currentMaxDim;
          }
        }
        canvas.width = width;
        canvas.height = height;
        // Re-encoding via canvas strips embedded metadata/polyglot payloads
        ctx.drawImage(img, 0, 0, width, height);
        dataUrl = canvas.toDataURL('image/jpeg', currentQuality);
        if (dataUrl.length <= maxDataUrlChars) break;
        currentQuality = Math.max(0.42, currentQuality - 0.12);
        currentMaxDim = Math.round(currentMaxDim * 0.82);
      }

      if (dataUrl.length > maxDataUrlChars) {
        reject(new Error(`"${file.name}" could not be compressed below the cloud storage limit.`));
        return;
      }

      const baseName = file.name
        .replace(/\.[^/.]+$/, '')
        .replace(/[-_]+/g, ' ')
        .trim();
      resolve({
        dataUrl,
        fileName: baseName || 'Gallery Photo',
        width: canvas.width,
        height: canvas.height
      });
    };
    img.src = objectUrl;
  });
}

export async function compressImageFiles(
  files: FileList | File[],
  maxDimension = 900,
  quality = 0.76,
  maxDataUrlChars = 310000
): Promise<ProcessedImage[]> {
  const list = Array.from(files);
  if (list.length === 0) return [];
  const results = await Promise.all(
    list.map((f) => compressImageFile(f, maxDimension, quality, maxDataUrlChars))
  );
  return results;
}
