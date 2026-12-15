/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp,
  Timestamp
} from 'firebase/firestore';
import {
  db,
  auth,
  BOOTSTRAPPED_ADMIN_EMAIL,
  isBootstrappedAdminEmail,
  OperationType,
  handleFirestoreError
} from './firebase';
import {
  BlogArticle,
  GalleryItem,
  InquirySubmission,
  TeamMember,
  ApprovedAdminRecord,
  DownloadRequestRecord,
  SiteImageOverride,
  SiteImageAspectMode,
  SiteImageObjectPosition
} from '../types';
import { BLOG_ARTICLES, GALLERY_ITEMS, TEAM_MEMBERS, EDITORIAL_MEDIA } from '../data';
import { sanitizeImageUrl } from '../utils/sanitize';
import {
  PRIVACY_NOTICE_VERSION,
  INQUIRY_CONSENT_WORDING,
  RESOURCE_BRIEF_CONSENT_WORDING
} from './privacy';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SAFE_ID_REGEX = /^[a-zA-Z0-9_-]{1,128}$/;

export function buildApiUrl(apiPath: string): string {
  const base = ((import.meta as unknown as { env?: Record<string, string> }).env?.VITE_API_BASE_URL || '')
    .trim()
    .replace(/\/+$/, '');
  return base ? `${base}${apiPath}` : apiPath;
}

function generateValidId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 10);
  const candidate = `${prefix}_${Date.now()}_${rand}`.replace(/[^a-zA-Z0-9_-]/g, '');
  return candidate.slice(0, 120);
}

function normalizeCloudImageUrl(raw: string | undefined, maxLen = 350000): string {
  const safe = sanitizeImageUrl(raw, '');
  if (!safe) return '';
  // Firestore rules allow '', https://..., /..., or verified raster data URI
  if (
    !(
      safe.startsWith('https://') ||
      safe.startsWith('/') ||
      /^data:image\/(jpeg|jpg|png|webp|gif);base64,[A-Za-z0-9+/=]+$/i.test(safe)
    )
  ) {
    return '';
  }
  if (safe.length > maxLen) return '';
  return safe;
}

function formatFirestoreTimestamp(ts: unknown): string {
  if (ts instanceof Timestamp) {
    return ts.toDate().toLocaleString();
  }
  if (ts && typeof ts === 'object' && 'toDate' in ts && typeof (ts as Timestamp).toDate === 'function') {
    return (ts as Timestamp).toDate().toLocaleString();
  }
  return new Date().toLocaleString();
}

export function notifyCloudContentUpdated(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event('cisl-content-updated'));
  }
}

// ============================================================================
// ADMIN AUTHORIZATION VERIFICATION (Server-Enforced via Firestore Rules)
// ============================================================================
export async function checkIsApprovedAdmin(email: string | null | undefined, emailVerified?: boolean): Promise<boolean> {
  if (!email || !emailVerified) return false;
  const normalized = email.trim().toLowerCase();
  if (isBootstrappedAdminEmail(normalized)) return true;

  try {
    const snap = await getDoc(doc(db, 'approvedAdmins', normalized));
    return snap.exists();
  } catch {
    return false;
  }
}

// ============================================================================
// PUBLIC CMS READS (Bounded Queries + Graceful Baseline Fallback)
// ============================================================================
function isLegacyPlaceholderTeamDoc(member: Pick<TeamMember, 'id' | 'name'>): boolean {
  return (
    (member.id === 'dir-management' && member.name === 'Executive Director') ||
    (member.id === 'dir-it' && member.name === 'Chief Technology Officer') ||
    (member.id === 'dir-edu' && member.name === 'International Exams Specialist')
  );
}

export async function fetchPublicTeam(): Promise<{ items: TeamMember[]; fromCloud: boolean }> {
  const path = 'team';
  try {
    const q = query(
      collection(db, path),
      where('tier', 'in', ['directorate', 'team']),
      limit(50)
    );
    const snap = await getDocs(q);
    if (snap.empty) {
      return { items: TEAM_MEMBERS, fromCloud: false };
    }
    const cloudItems: TeamMember[] = snap.docs
      .map((d) => {
        const data = d.data();
        const rawImageUrl = sanitizeImageUrl(data.imageUrl, '');
        let resolvedImageUrl = rawImageUrl;
        if (
          rawImageUrl.includes('Ifeoma_Ferdy-Iheagwam_-_Director_f8c70b8b.jpeg') ||
          rawImageUrl.includes('Ifeoma_Ferdy-Iheagwam_-_Director_portrait.jpeg')
        ) {
          resolvedImageUrl = '/assets/aistudio/Ifeoma_Ferdy-Iheagwam_-_Director_portrait_hd.jpeg';
        } else if (rawImageUrl.includes('Glory_Tariebi_Samuel_-_Head_Hospitality_Solutions_4bc4ccd8.jpeg')) {
          resolvedImageUrl = '/assets/aistudio/Glory_Tariebi_Samuel_-_Head_Hospitality_Solutions_portrait.jpeg';
        }
        return {
          id: d.id,
          department: String(data.department || ''),
          name: String(data.name || ''),
          role: String(data.role || ''),
          bio: String(data.bio || ''),
          tier: (data.tier === 'directorate' ? 'directorate' : 'team') as TeamMember['tier'],
          order: typeof data.order === 'number' ? data.order : 999,
          imageUrl: resolvedImageUrl,
          isCloudSynced: true
        };
      })
      .filter((m) => !isLegacyPlaceholderTeamDoc(m))
      .sort((a, b) => (a.order ?? 999) - (b.order ?? 999));

    if (cloudItems.length === 0) {
      return { items: TEAM_MEMBERS, fromCloud: false };
    }

    return { items: cloudItems, fromCloud: true };
  } catch (err) {
    console.warn('Could not load cloud team directory, using baseline:', err);
    return { items: TEAM_MEMBERS, fromCloud: false };
  }
}

export async function fetchPublicGallery(): Promise<{ items: GalleryItem[]; fromCloud: boolean }> {
  const path = 'gallery';
  try {
    const q = query(
      collection(db, path),
      where('category', 'in', ['training', 'hospitality', 'youth', 'school']),
      limit(50)
    );
    const snap = await getDocs(q);
    if (snap.empty) {
      return { items: GALLERY_ITEMS, fromCloud: false };
    }
    const legacyPracticePattern =
      /(hero_cisl_enterprise|module_hospitality_lock|module_education_cbt|module_corporate_advisory|project_teen_talent|gallery_exec_workshop|gallery_youth_arena|gallery_hotel_pms|skyscraper-418189|teamwork-4338944)/i;
    const defaultGalleryById = new Map(GALLERY_ITEMS.map((item) => [item.id, item]));
    const defaultGalleryByCategory = new Map(GALLERY_ITEMS.map((item) => [item.category, item]));
    const flagshipCuratedIds = new Set(['gal-stem-2025', 'gal-nusa-2024']);

    const cloudItems: GalleryItem[] = snap.docs
      .map((d) => {
        const data = d.data();
        const createdMs = data.createdAt instanceof Timestamp ? data.createdAt.toMillis() : 0;
        const category = (['training', 'hospitality', 'youth', 'school'].includes(data.category)
          ? data.category
          : 'school') as GalleryItem['category'];
        const baselineMatch = defaultGalleryById.get(d.id);
        const fallbackImg =
          baselineMatch?.imageUrl ||
          defaultGalleryByCategory.get(category)?.imageUrl ||
          EDITORIAL_MEDIA.galleryStemLab;
        const rawUrl = typeof data.imageUrl === 'string' ? data.imageUrl : '';
        const shouldUseUniqueGalleryPhoto = !rawUrl || legacyPracticePattern.test(rawUrl);
        const cloudPhotoCount = typeof data.photoCount === 'number' ? data.photoCount : 0;
        const fallbackAlbumImages =
          cloudPhotoCount === 0 && baselineMatch?.galleryImages?.length
            ? baselineMatch.galleryImages
            : [];
        return {
          id: d.id,
          title: String(data.title || ''),
          category,
          location: String(data.location || ''),
          description: String(data.description || ''),
          imageUrl: shouldUseUniqueGalleryPhoto
            ? fallbackImg
            : sanitizeImageUrl(rawUrl, fallbackImg),
          photoCount: cloudPhotoCount > 0 ? cloudPhotoCount : fallbackAlbumImages.length,
          galleryImages: fallbackAlbumImages,
          isCloudSynced: true,
          _createdMs: createdMs
        };
      })
      .sort((a, b) => b._createdMs - a._createdMs)
      .map(({ _createdMs: _unused, ...rest }) => rest);

    const existingIds = new Set(cloudItems.map((item) => item.id));
    const missingFlagship = GALLERY_ITEMS.filter(
      (item) => flagshipCuratedIds.has(item.id) && !existingIds.has(item.id)
    );

    return { items: [...missingFlagship, ...cloudItems], fromCloud: true };
  } catch (err) {
    console.warn('Could not load cloud gallery, using baseline:', err);
    return { items: GALLERY_ITEMS, fromCloud: false };
  }
}

export async function fetchAlbumPhotos(albumId: string): Promise<string[]> {
  if (!SAFE_ID_REGEX.test(albumId)) return [];
  const path = `gallery/${albumId}/photos`;
  try {
    const q = query(
      collection(db, path),
      where('albumId', '==', albumId),
      limit(25)
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => ({
        order: typeof d.data().order === 'number' ? d.data().order : 0,
        imageUrl: sanitizeImageUrl(d.data().imageUrl, '')
      }))
      .filter((p) => Boolean(p.imageUrl))
      .sort((a, b) => a.order - b.order)
      .map((p) => p.imageUrl);
  } catch (err) {
    console.warn('Could not load album subcollection photos:', err);
    return [];
  }
}

export async function fetchPublicArticles(): Promise<{ items: BlogArticle[]; fromCloud: boolean }> {
  const path = 'articles';
  try {
    const q = query(
      collection(db, path),
      where('category', 'in', ['Ed-Tech', 'Cybersecurity', 'Corporate Leadership', 'Hospitality Tech']),
      limit(50)
    );
    const snap = await getDocs(q);
    if (snap.empty) {
      return { items: BLOG_ARTICLES, fromCloud: false };
    }
    const items: BlogArticle[] = snap.docs
      .map((d) => {
        const data = d.data();
        const createdMs = data.createdAt instanceof Timestamp ? data.createdAt.toMillis() : 0;
        const rawImg = sanitizeImageUrl(data.imageUrl, EDITORIAL_MEDIA.galleryExecRow);
        const resolvedImg =
          (d.id === 'blog-3' || data.category === 'Cybersecurity') &&
          /hero_cisl_enterprise/i.test(rawImg)
            ? EDITORIAL_MEDIA.galleryExecRow
            : rawImg;
        return {
          id: d.id,
          title: String(data.title || ''),
          category: ([
            'Ed-Tech',
            'Cybersecurity',
            'Corporate Leadership',
            'Hospitality Tech'
          ].includes(data.category)
            ? data.category
            : 'Ed-Tech') as BlogArticle['category'],
          author: String(data.author || 'CISL Editorial Desk'),
          date: String(data.date || ''),
          summary: String(data.summary || ''),
          content: String(data.content || ''),
          imageUrl: resolvedImg,
          photoCount: typeof data.photoCount === 'number' ? data.photoCount : 0,
          galleryImages: [],
          isCloudSynced: true,
          _createdMs: createdMs
        };
      })
      .sort((a, b) => b._createdMs - a._createdMs)
      .map(({ _createdMs: _unused, ...rest }) => rest);
    return { items, fromCloud: true };
  } catch (err) {
    console.warn('Could not load cloud articles, using baseline:', err);
    return { items: BLOG_ARTICLES, fromCloud: false };
  }
}

export async function fetchArticlePhotos(articleId: string): Promise<string[]> {
  if (!SAFE_ID_REGEX.test(articleId)) return [];
  const path = `articles/${articleId}/photos`;
  try {
    const q = query(
      collection(db, path),
      where('articleId', '==', articleId),
      limit(25)
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => ({
        order: typeof d.data().order === 'number' ? d.data().order : 0,
        imageUrl: sanitizeImageUrl(d.data().imageUrl, '')
      }))
      .filter((p) => Boolean(p.imageUrl))
      .sort((a, b) => a.order - b.order)
      .map((p) => p.imageUrl);
  } catch (err) {
    console.warn('Could not load article subcollection photos:', err);
    return [];
  }
}

const VALID_ASPECT_MODES: SiteImageAspectMode[] = ['default', 'landscape', 'wide', 'portrait', 'square', 'auto'];
const VALID_OBJECT_POSITIONS: SiteImageObjectPosition[] = ['center', 'top', 'bottom'];

export async function fetchPublicSiteImages(): Promise<Record<string, SiteImageOverride>> {
  const path = 'siteImages';
  try {
    const q = query(
      collection(db, path),
      where('aspectMode', 'in', VALID_ASPECT_MODES),
      limit(100)
    );
    const snap = await getDocs(q);
    const overrides: Record<string, SiteImageOverride> = {};
    for (const d of snap.docs) {
      const data = d.data();
      const imageUrl = sanitizeImageUrl(data.imageUrl, '');
      if (!imageUrl) continue;
      const aspectMode = VALID_ASPECT_MODES.includes(data.aspectMode)
        ? (data.aspectMode as SiteImageAspectMode)
        : 'default';
      const objectPosition = VALID_OBJECT_POSITIONS.includes(data.objectPosition)
        ? (data.objectPosition as SiteImageObjectPosition)
        : 'center';
      overrides[d.id] = {
        slotId: d.id,
        imageUrl,
        aspectMode,
        objectPosition,
        alt: typeof data.alt === 'string' && data.alt.trim() ? data.alt.trim() : undefined,
        updatedBy: typeof data.updatedBy === 'string' ? data.updatedBy : undefined,
        updatedAtLabel: data.updatedAt ? formatFirestoreTimestamp(data.updatedAt) : undefined
      };
    }
    return overrides;
  } catch (err) {
    console.warn('Could not load cloud site image overrides, using defaults:', err);
    return {};
  }
}

export async function upsertSiteImageCloud(input: {
  slotId: string;
  imageUrl: string;
  aspectMode: SiteImageAspectMode;
  objectPosition: SiteImageObjectPosition;
  alt?: string;
}): Promise<SiteImageOverride> {
  if (!SAFE_ID_REGEX.test(input.slotId) || input.slotId.length > 80) {
    throw new Error('Invalid image slot identifier.');
  }
  const normalizedUrl = normalizeCloudImageUrl(input.imageUrl, 350000);
  if (!normalizedUrl) {
    throw new Error('Image could not be saved. Please use a valid photo file or HTTPS image URL.');
  }
  const currentEmail = auth.currentUser?.email?.trim().toLowerCase();
  if (!currentEmail) {
    throw new Error('You must be signed in as an approved administrator.');
  }

  const aspectMode = VALID_ASPECT_MODES.includes(input.aspectMode) ? input.aspectMode : 'default';
  const objectPosition = VALID_OBJECT_POSITIONS.includes(input.objectPosition)
    ? input.objectPosition
    : 'center';
  const cleanAlt = (input.alt || '').trim().slice(0, 240);

  const payload: Record<string, unknown> = {
    slotId: input.slotId,
    imageUrl: normalizedUrl,
    aspectMode,
    objectPosition,
    updatedBy: currentEmail,
    updatedAt: serverTimestamp()
  };
  if (cleanAlt) {
    payload.alt = cleanAlt;
  }

  const path = `siteImages/${input.slotId}`;
  try {
    const ref = doc(db, 'siteImages', input.slotId);
    await setDoc(ref, payload);
    notifyCloudContentUpdated();
    return {
      slotId: input.slotId,
      imageUrl: normalizedUrl,
      aspectMode,
      objectPosition,
      alt: cleanAlt || undefined,
      updatedBy: currentEmail,
      updatedAtLabel: new Date().toLocaleString()
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function resetSiteImageCloud(slotId: string): Promise<void> {
  if (!SAFE_ID_REGEX.test(slotId)) throw new Error('Invalid image slot identifier.');
  try {
    await deleteDoc(doc(db, 'siteImages', slotId));
    notifyCloudContentUpdated();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `siteImages/${slotId}`);
  }
}

// ============================================================================
// PUBLIC PII-ISOLATED INTAKE (Write-Once to Firestore + Server Email Dispatch)
// ============================================================================
export interface SubmitInquiryResult {
  id: string;
  emailDispatched: boolean;
  visitorAutoReplySent: boolean;
  emailMessage: string;
}

export async function submitInquiryToCloud(input: {
  fullName: string;
  organization: string;
  email: string;
  phone?: string;
  serviceCategory: string;
  message: string;
  source: 'modal' | 'contact_page' | 'chat_offline';
  privacyAccepted: boolean;
  marketingOptIn?: boolean;
  guardianConfirmed?: boolean;
  honeypot?: string;
}): Promise<SubmitInquiryResult> {
  const fullName = input.fullName.trim().slice(0, 120);
  const organization = (input.organization.trim() || '[Individual]').slice(0, 160);
  const email = input.email.trim().slice(0, 254);
  const phone = (input.phone || '').trim().slice(0, 40);
  const serviceCategory = input.serviceCategory.trim().slice(0, 120);
  const message = input.message.trim().slice(0, 2000);
  const marketingOptIn = Boolean(input.marketingOptIn);

  if (
    !fullName ||
    !EMAIL_REGEX.test(email) ||
    (phone.length > 0 && phone.length < 5) ||
    !serviceCategory ||
    !message
  ) {
    throw new Error('Please complete all required enquiry fields with valid contact details.');
  }
  if (!input.privacyAccepted) {
    throw new Error('Please confirm the Privacy Policy notice before submitting your enquiry.');
  }

  const inquiryId = generateValidId(
    input.source === 'modal' ? 'inq' : input.source === 'chat_offline' ? 'cht' : 'con'
  );
  const path = `inquiries/${inquiryId}`;

  const firestorePayload: Record<string, unknown> = {
    fullName,
    organization,
    email,
    phone,
    serviceCategory,
    message,
    status: 'New',
    source: input.source,
    privacyAccepted: true,
    privacyNoticeVersion: PRIVACY_NOTICE_VERSION,
    marketingOptIn,
    consentSource: input.source,
    consentWording: INQUIRY_CONSENT_WORDING,
    createdAt: serverTimestamp()
  };
  if (typeof input.guardianConfirmed === 'boolean') {
    firestorePayload.guardianConfirmed = input.guardianConfirmed;
  }

  try {
    await setDoc(doc(db, 'inquiries', inquiryId), firestorePayload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }

  // Attempt server-side team alert (info@cisl.africa) + visitor no-reply confirmation
  let emailDispatched = false;
  let visitorAutoReplySent = false;
  let emailMessage =
    'Your enquiry has been securely logged with our advisory desk for follow-up.';

  try {
    const response = await fetch(buildApiUrl('/api/enquiries/notify'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        referenceId: inquiryId,
        fullName,
        organization,
        email,
        phone,
        serviceCategory,
        message,
        source: input.source,
        marketingOptIn,
        website: input.honeypot || ''
      })
    });

    const data = await response.json().catch(() => ({}));
    if (response.ok && data.emailDispatched) {
      emailDispatched = true;
      visitorAutoReplySent = Boolean(data.visitorAutoReplySent);
      emailMessage = visitorAutoReplySent
        ? `A confirmation receipt has been sent to ${email}, and our team at info@cisl.africa has been alerted.`
        : 'Our advisory desk at info@cisl.africa has been alerted and will respond promptly.';
    }
  } catch {
    // Graceful degradation on static hosting or offline API
  }

  return {
    id: inquiryId,
    emailDispatched,
    visitorAutoReplySent,
    emailMessage
  };
}

export async function submitDownloadRequestToCloud(input: {
  name: string;
  email: string;
  requestedDocument: string;
  privacyAccepted: boolean;
  marketingOptIn?: boolean;
}): Promise<string> {
  const cleanName = input.name.trim().slice(0, 120);
  const cleanEmail = input.email.trim().slice(0, 254);
  const cleanDoc = input.requestedDocument.trim().slice(0, 200);
  if (!cleanName || !EMAIL_REGEX.test(cleanEmail) || !cleanDoc) {
    throw new Error('Please provide your name, a valid email address, and select a brief.');
  }
  if (!input.privacyAccepted) {
    throw new Error('Please confirm the Privacy Policy notice before submitting your brief request.');
  }
  const requestId = generateValidId('brf');
  try {
    await setDoc(doc(db, 'downloadRequests', requestId), {
      name: cleanName,
      email: cleanEmail,
      requestedDocument: cleanDoc,
      privacyAccepted: true,
      privacyNoticeVersion: PRIVACY_NOTICE_VERSION,
      marketingOptIn: Boolean(input.marketingOptIn),
      consentSource: 'resource_library',
      consentWording: RESOURCE_BRIEF_CONSENT_WORDING,
      createdAt: serverTimestamp()
    });
    return requestId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `downloadRequests/${requestId}`);
  }
}

// ============================================================================
// ADMIN-ONLY OPERATIONS (Enforced by Verified Google Auth + Firestore Rules)
// ============================================================================
function extractTimestampMs(ts: unknown): number | undefined {
  if (ts instanceof Timestamp) return ts.toMillis();
  if (ts && typeof ts === 'object' && 'toMillis' in ts && typeof (ts as Timestamp).toMillis === 'function') {
    return (ts as Timestamp).toMillis();
  }
  return undefined;
}

export async function fetchInquiriesCloud(): Promise<InquirySubmission[]> {
  const path = 'inquiries';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        timestamp: formatFirestoreTimestamp(data.createdAt),
        createdAtMs: extractTimestampMs(data.createdAt),
        fullName: String(data.fullName || ''),
        organization: String(data.organization || '[Individual]'),
        email: String(data.email || ''),
        phone: String(data.phone || ''),
        serviceCategory: String(data.serviceCategory || ''),
        message: String(data.message || ''),
        status: (['New', 'Contacted', 'Closed'].includes(data.status)
          ? data.status
          : 'New') as InquirySubmission['status'],
        source:
          data.source === 'contact_page'
            ? 'contact_page'
            : data.source === 'chat_offline'
              ? 'chat_offline'
              : 'modal',
        privacyAccepted: typeof data.privacyAccepted === 'boolean' ? data.privacyAccepted : undefined,
        privacyNoticeVersion:
          typeof data.privacyNoticeVersion === 'string' ? data.privacyNoticeVersion : undefined,
        marketingOptIn: typeof data.marketingOptIn === 'boolean' ? data.marketingOptIn : undefined,
        consentSource: typeof data.consentSource === 'string' ? data.consentSource : undefined,
        consentWording: typeof data.consentWording === 'string' ? data.consentWording : undefined,
        guardianConfirmed:
          typeof data.guardianConfirmed === 'boolean' ? data.guardianConfirmed : undefined
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateInquiryStatusCloud(
  id: string,
  status: InquirySubmission['status']
): Promise<void> {
  if (!SAFE_ID_REGEX.test(id)) throw new Error('Invalid inquiry ID.');
  const path = `inquiries/${id}`;
  try {
    await updateDoc(doc(db, 'inquiries', id), {
      status,
      updatedAt: serverTimestamp()
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteInquiryCloud(id: string): Promise<void> {
  if (!SAFE_ID_REGEX.test(id)) throw new Error('Invalid inquiry ID.');
  const path = `inquiries/${id}`;
  try {
    await deleteDoc(doc(db, 'inquiries', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchDownloadRequestsCloud(): Promise<DownloadRequestRecord[]> {
  const path = 'downloadRequests';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        name: String(data.name || ''),
        email: String(data.email || ''),
        requestedDocument: typeof data.requestedDocument === 'string' ? data.requestedDocument : undefined,
        timestamp: formatFirestoreTimestamp(data.createdAt),
        createdAtMs: extractTimestampMs(data.createdAt),
        privacyAccepted: typeof data.privacyAccepted === 'boolean' ? data.privacyAccepted : undefined,
        privacyNoticeVersion:
          typeof data.privacyNoticeVersion === 'string' ? data.privacyNoticeVersion : undefined,
        marketingOptIn: typeof data.marketingOptIn === 'boolean' ? data.marketingOptIn : undefined,
        consentSource: typeof data.consentSource === 'string' ? data.consentSource : undefined,
        consentWording: typeof data.consentWording === 'string' ? data.consentWording : undefined
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function deleteDownloadRequestCloud(id: string): Promise<void> {
  if (!SAFE_ID_REGEX.test(id)) throw new Error('Invalid request ID.');
  try {
    await deleteDoc(doc(db, 'downloadRequests', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `downloadRequests/${id}`);
  }
}

export async function upsertTeamMemberCloud(
  member: Omit<TeamMember, 'id'> & { id?: string },
  isUpdate: boolean
): Promise<string> {
  const id = member.id && SAFE_ID_REGEX.test(member.id) ? member.id : generateValidId('team');
  const path = `team/${id}`;
  const payload = {
    department: member.department.trim().slice(0, 100),
    name: member.name.trim().slice(0, 120),
    role: (member.role.trim() || 'Specialist').slice(0, 120),
    bio: (member.bio.trim() || member.role.trim() || 'Key Team Member').slice(0, 1000),
    tier: member.tier === 'directorate' ? 'directorate' : 'team',
    order: typeof member.order === 'number' ? Math.max(0, Math.min(10000, Math.round(member.order))) : 10,
    imageUrl: normalizeCloudImageUrl(member.imageUrl, 350000),
    updatedAt: serverTimestamp()
  };

  try {
    const ref = doc(db, 'team', id);
    if (isUpdate) {
      const existingSnap = await getDoc(ref);
      if (existingSnap.exists()) {
        await updateDoc(ref, payload);
      } else {
        await setDoc(ref, payload);
      }
    } else {
      await setDoc(ref, payload);
    }
    notifyCloudContentUpdated();
    return id;
  } catch (error) {
    handleFirestoreError(error, isUpdate ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

export async function deleteTeamMemberCloud(id: string): Promise<void> {
  if (!SAFE_ID_REGEX.test(id)) throw new Error('Invalid team member ID.');
  try {
    await deleteDoc(doc(db, 'team', id));
    notifyCloudContentUpdated();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `team/${id}`);
  }
}

async function syncPhotoSubcollection(
  parentCollection: 'gallery' | 'articles',
  parentId: string,
  parentIdField: 'albumId' | 'articleId',
  photoUrls: string[]
): Promise<number> {
  const subPath = `${parentCollection}/${parentId}/photos`;
  const cleaned = photoUrls
    .map((url) => normalizeCloudImageUrl(url, 400000))
    .filter(Boolean)
    .slice(0, 25);

  try {
    // Delete existing photos in subcollection before writing updated ordered list
    const existingSnap = await getDocs(
      query(collection(db, subPath), where(parentIdField, '==', parentId), limit(50))
    );
    for (const oldDoc of existingSnap.docs) {
      await deleteDoc(oldDoc.ref);
    }

    for (let i = 0; i < cleaned.length; i++) {
      const photoId = `photo_${String(i + 1).padStart(2, '0')}_${Date.now().toString(36)}`;
      await setDoc(doc(db, subPath, photoId), {
        [parentIdField]: parentId,
        imageUrl: cleaned[i],
        order: i,
        createdAt: serverTimestamp()
      });
    }
    return cleaned.length;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, subPath);
  }
}

export async function upsertGalleryAlbumCloud(
  album: Omit<GalleryItem, 'id'> & { id?: string },
  isUpdate: boolean
): Promise<string> {
  const id = album.id && SAFE_ID_REGEX.test(album.id) ? album.id : generateValidId('port');
  const path = `gallery/${id}`;
  const validPhotos = (album.galleryImages || [])
    .map((u) => normalizeCloudImageUrl(u, 400000))
    .filter(Boolean)
    .slice(0, 25);

  const baseFields = {
    title: album.title.trim().slice(0, 160),
    category: (['training', 'hospitality', 'youth', 'school'].includes(album.category)
      ? album.category
      : 'school') as GalleryItem['category'],
    location: (album.location.trim() || 'Port Harcourt, Rivers State').slice(0, 160),
    description: album.description.trim().slice(0, 1500),
    imageUrl: normalizeCloudImageUrl(album.imageUrl, 350000) || EDITORIAL_MEDIA.educationCbt,
    photoCount: validPhotos.length,
    updatedAt: serverTimestamp()
  };

  try {
    const ref = doc(db, 'gallery', id);
    const existsAlready = isUpdate && (await getDoc(ref)).exists();
    if (existsAlready) {
      await updateDoc(ref, baseFields);
    } else {
      await setDoc(ref, {
        ...baseFields,
        createdAt: serverTimestamp()
      });
    }

    // Write subcollection photos after parent document exists (Master Gate)
    if (validPhotos.length > 0 || existsAlready) {
      await syncPhotoSubcollection('gallery', id, 'albumId', validPhotos);
    }

    notifyCloudContentUpdated();
    return id;
  } catch (error) {
    handleFirestoreError(error, isUpdate ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

export async function deleteGalleryAlbumCloud(id: string): Promise<void> {
  if (!SAFE_ID_REGEX.test(id)) throw new Error('Invalid gallery ID.');
  try {
    const subPath = `gallery/${id}/photos`;
    const subSnap = await getDocs(query(collection(db, subPath), where('albumId', '==', id), limit(50)));
    for (const photoDoc of subSnap.docs) {
      await deleteDoc(photoDoc.ref);
    }
    await deleteDoc(doc(db, 'gallery', id));
    notifyCloudContentUpdated();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `gallery/${id}`);
  }
}

export async function upsertArticleCloud(
  article: Omit<BlogArticle, 'id'> & { id?: string },
  isUpdate: boolean
): Promise<string> {
  const id = article.id && SAFE_ID_REGEX.test(article.id) ? article.id : generateValidId('art');
  const path = `articles/${id}`;
  const validPhotos = (article.galleryImages || [])
    .map((u) => normalizeCloudImageUrl(u, 400000))
    .filter(Boolean)
    .slice(0, 25);

  const baseFields = {
    title: article.title.trim().slice(0, 200),
    category: ([
      'Ed-Tech',
      'Cybersecurity',
      'Corporate Leadership',
      'Hospitality Tech'
    ].includes(article.category)
      ? article.category
      : 'Ed-Tech') as BlogArticle['category'],
    author: (article.author.trim() || 'Editorial Desk').slice(0, 120),
    date: (
      article.date.trim() ||
      new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
    ).slice(0, 60),
    summary: article.summary.trim().slice(0, 600),
    content: article.content.trim().slice(0, 20000),
    imageUrl: normalizeCloudImageUrl(article.imageUrl, 350000) || EDITORIAL_MEDIA.corporateAdvisory,
    photoCount: validPhotos.length,
    updatedAt: serverTimestamp()
  };

  try {
    const ref = doc(db, 'articles', id);
    const existsAlready = isUpdate && (await getDoc(ref)).exists();
    if (existsAlready) {
      await updateDoc(ref, baseFields);
    } else {
      await setDoc(ref, {
        ...baseFields,
        createdAt: serverTimestamp()
      });
    }

    if (validPhotos.length > 0 || existsAlready) {
      await syncPhotoSubcollection('articles', id, 'articleId', validPhotos);
    }

    notifyCloudContentUpdated();
    return id;
  } catch (error) {
    handleFirestoreError(error, isUpdate ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

export async function deleteArticleCloud(id: string): Promise<void> {
  if (!SAFE_ID_REGEX.test(id)) throw new Error('Invalid article ID.');
  try {
    const subPath = `articles/${id}/photos`;
    const subSnap = await getDocs(query(collection(db, subPath), where('articleId', '==', id), limit(50)));
    for (const photoDoc of subSnap.docs) {
      await deleteDoc(photoDoc.ref);
    }
    await deleteDoc(doc(db, 'articles', id));
    notifyCloudContentUpdated();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `articles/${id}`);
  }
}

// ============================================================================
// APPROVED ADMIN ALLOWLIST MANAGEMENT
// ============================================================================
export async function fetchApprovedAdminsCloud(): Promise<ApprovedAdminRecord[]> {
  const path = 'approvedAdmins';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({
      email: d.id,
      label: String(d.data().label || 'Administrator'),
      addedBy: String(d.data().addedBy || BOOTSTRAPPED_ADMIN_EMAIL),
      timestamp: formatFirestoreTimestamp(d.data().createdAt)
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function addApprovedAdminCloud(email: string, label: string): Promise<void> {
  const normalized = email.trim().toLowerCase();
  if (!/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/.test(normalized) || normalized.length > 254) {
    throw new Error('Please enter a valid Google email address.');
  }
  const currentEmail = auth.currentUser?.email?.toLowerCase();
  if (!currentEmail) {
    throw new Error('You must be signed in as an administrator.');
  }

  try {
    await setDoc(doc(db, 'approvedAdmins', normalized), {
      email: normalized,
      label: (label.trim() || 'CISL Administrator').slice(0, 100),
      addedBy: currentEmail,
      createdAt: serverTimestamp()
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `approvedAdmins/${normalized}`);
  }
}

export async function removeApprovedAdminCloud(email: string): Promise<void> {
  const normalized = email.trim().toLowerCase();
  if (isBootstrappedAdminEmail(normalized)) {
    throw new Error('Built-in CISL administrator accounts cannot be removed.');
  }
  try {
    await deleteDoc(doc(db, 'approvedAdmins', normalized));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `approvedAdmins/${normalized}`);
  }
}

// ============================================================================
// EXPLICIT ADMIN ONE-CLICK SEEDING (Never Auto-Triggered on Public Load)
// ============================================================================
export async function seedDefaultsToCloud(): Promise<{
  teamSeeded: number;
  gallerySeeded: number;
  articlesSeeded: number;
}> {
  let teamSeeded = 0;
  let gallerySeeded = 0;
  let articlesSeeded = 0;

  const existingTeam = await getDocs(
    query(collection(db, 'team'), where('tier', 'in', ['directorate', 'team']), limit(50))
  );
  const realCloudTeamDocs = existingTeam.docs.filter(
    (d) => !isLegacyPlaceholderTeamDoc({ id: d.id, name: String(d.data().name || '') })
  );
  if (realCloudTeamDocs.length === 0) {
    for (const oldDoc of existingTeam.docs) {
      if (isLegacyPlaceholderTeamDoc({ id: oldDoc.id, name: String(oldDoc.data().name || '') })) {
        await deleteDoc(oldDoc.ref);
      }
    }
    for (let i = 0; i < TEAM_MEMBERS.length && i < 10; i++) {
      const m = TEAM_MEMBERS[i];
      await upsertTeamMemberCloud({ ...m, order: m.order ?? i + 1 }, false);
      teamSeeded++;
    }
  }

  const existingGallery = await getDocs(
    query(collection(db, 'gallery'), where('category', 'in', ['training', 'hospitality', 'youth', 'school']), limit(1))
  );
  if (existingGallery.empty) {
    for (let i = 0; i < GALLERY_ITEMS.length && i < 10; i++) {
      await upsertGalleryAlbumCloud(GALLERY_ITEMS[i], false);
      gallerySeeded++;
    }
  }

  const existingArticles = await getDocs(
    query(
      collection(db, 'articles'),
      where('category', 'in', ['Ed-Tech', 'Cybersecurity', 'Corporate Leadership', 'Hospitality Tech']),
      limit(1)
    )
  );
  if (existingArticles.empty) {
    for (let i = 0; i < BLOG_ARTICLES.length && i < 10; i++) {
      await upsertArticleCloud(BLOG_ARTICLES[i], false);
      articlesSeeded++;
    }
  }

  notifyCloudContentUpdated();
  return { teamSeeded, gallerySeeded, articlesSeeded };
}
