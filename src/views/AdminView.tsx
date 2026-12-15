/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import {
  Trash2,
  ShieldCheck,
  RefreshCw,
  Newspaper,
  Image as ImageIcon,
  Download,
  Plus,
  Edit3,
  Copy,
  Lock,
  Mail,
  LogOut,
  Users,
  Upload,
  Images,
  X,
  UserPlus,
  CloudUpload,
  ShieldAlert,
  Camera,
  KeyRound,
  CheckCircle2
} from 'lucide-react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  sendEmailVerification,
  updatePassword,
  reauthenticateWithCredential,
  EmailAuthProvider,
  signOut,
  User
} from 'firebase/auth';
import {
  InquirySubmission,
  BlogArticle,
  GalleryItem,
  TeamMember,
  PageId,
  ApprovedAdminRecord,
  DownloadRequestRecord
} from '../types';
import { EDITORIAL_MEDIA } from '../data';
import {
  auth,
  googleAuthProvider,
  BOOTSTRAPPED_ADMIN_EMAILS,
  isBootstrappedAdminEmail
} from '../lib/firebase';
import {
  checkIsApprovedAdmin,
  fetchPublicArticles,
  fetchPublicGallery,
  fetchPublicTeam,
  fetchAlbumPhotos,
  fetchArticlePhotos,
  fetchInquiriesCloud,
  updateInquiryStatusCloud,
  deleteInquiryCloud,
  fetchDownloadRequestsCloud,
  deleteDownloadRequestCloud,
  upsertTeamMemberCloud,
  deleteTeamMemberCloud,
  upsertGalleryAlbumCloud,
  deleteGalleryAlbumCloud,
  upsertArticleCloud,
  deleteArticleCloud,
  fetchApprovedAdminsCloud,
  addApprovedAdminCloud,
  removeApprovedAdminCloud,
  seedDefaultsToCloud
} from '../lib/firestoreStore';
import { SITE_IMAGE_SLOTS } from '../lib/siteMediaCatalog';
import AdminSiteMediaTab from '../components/AdminSiteMediaTab';
import { compressImageFile, compressImageFiles } from '../utils/imageUpload';
import { sanitizeEmailForMailto, sanitizeImageUrl, sanitizePhoneForTel } from '../utils/sanitize';

type AdminTab = 'inquiries' | 'media' | 'team' | 'portfolio' | 'news' | 'access';

interface BulkGalleryDraft {
  id: string;
  dataUrl: string;
  title: string;
  description: string;
  category: GalleryItem['category'];
  location: string;
}

export default function AdminView({
  setActivePage
}: {
  setActivePage?: (page: PageId) => void;
}) {
  const [activeTab, setActiveTab] = useState<AdminTab>('inquiries');

  // Firebase Auth & Server-Enforced Admin Role State
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isApprovedAdmin, setIsApprovedAdmin] = useState(false);
  const [isCheckingAccess, setIsCheckingAccess] = useState(false);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [authError, setAuthError] = useState('');
  const [authInfo, setAuthInfo] = useState('');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [isVerifyingAction, setIsVerifyingAction] = useState(false);

  // In-app Password Change Prompt (for Email/Password admins using temporary passwords)
  const [showPasswordChangeModal, setShowPasswordChangeModal] = useState(false);
  const [dismissedPasswordBanner, setDismissedPasswordBanner] = useState(false);
  const [currentPasswordInput, setCurrentPasswordInput] = useState('');
  const [newPasswordInput, setNewPasswordInput] = useState('');
  const [confirmPasswordInput, setConfirmPasswordInput] = useState('');
  const [passwordChangeNotice, setPasswordChangeNotice] = useState<{ type: 'error' | 'success'; message: string } | null>(null);
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);

  // Cloud Data States
  const [isLoadingData, setIsLoadingData] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [articles, setArticles] = useState<BlogArticle[]>([]);
  const [portfolio, setPortfolio] = useState<GalleryItem[]>([]);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [inquiries, setInquiries] = useState<InquirySubmission[]>([]);
  const [downloadRequests, setDownloadRequests] = useState<DownloadRequestRecord[]>([]);
  const [approvedAdmins, setApprovedAdmins] = useState<ApprovedAdminRecord[]>([]);
  const [cloudStatus, setCloudStatus] = useState({ team: false, gallery: false, articles: false });

  const [inquiryFilter, setInquiryFilter] = useState<'All' | 'New' | 'Contacted' | 'Closed'>('All');

  // Article Form State
  const [editingArticleId, setEditingArticleId] = useState<string | null>(null);
  const [articleForm, setArticleForm] = useState<Partial<BlogArticle>>({
    title: '',
    category: 'Ed-Tech',
    author: 'Editorial Desk',
    date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
    summary: '',
    content: '',
    imageUrl: '',
    galleryImages: []
  });
  const [isArticleFormOpen, setIsArticleFormOpen] = useState(false);

  // Portfolio Form State
  const [editingPortfolioId, setEditingPortfolioId] = useState<string | null>(null);
  const [portfolioForm, setPortfolioForm] = useState<Partial<GalleryItem>>({
    title: '',
    category: 'school',
    location: 'Port Harcourt, Rivers State',
    description: '',
    imageUrl: '',
    galleryImages: []
  });
  const [isPortfolioFormOpen, setIsPortfolioFormOpen] = useState(false);

  // Bulk Gallery Uploader State
  const [isBulkGalleryOpen, setIsBulkGalleryOpen] = useState(false);
  const [bulkQueue, setBulkQueue] = useState<BulkGalleryDraft[]>([]);
  const [bulkCategory, setBulkCategory] = useState<GalleryItem['category']>('school');
  const [bulkLocation, setBulkLocation] = useState('Port Harcourt, Rivers State');
  const [bulkMode, setBulkMode] = useState<'individual' | 'album'>('individual');
  const [bulkAlbumTitle, setBulkAlbumTitle] = useState('');
  const [bulkAlbumDescription, setBulkAlbumDescription] = useState('');
  const [isUploadingImages, setIsUploadingImages] = useState(false);

  // Team Member Form State
  const [editingMemberId, setEditingMemberId] = useState<string | null>(null);
  const [memberForm, setMemberForm] = useState<Partial<TeamMember>>({
    name: '',
    department: '',
    role: '',
    bio: '',
    imageUrl: '',
    tier: 'team',
    order: 10
  });
  const [isMemberFormOpen, setIsMemberFormOpen] = useState(false);

  // Admin Access Form State
  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [newAdminLabel, setNewAdminLabel] = useState('');

  // Inline Delete Confirmation & Feedback
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [copiedNotice, setCopiedNotice] = useState(false);
  const [formNotice, setFormNotice] = useState<{ type: 'error' | 'success'; message: string } | null>(null);

  const showNotice = (type: 'error' | 'success', message: string) => {
    setFormNotice({ type, message });
    setTimeout(() => {
      setFormNotice((prev) => (prev?.message === message ? null : prev));
    }, 4500);
  };

  // Subscribe to Firebase Auth readiness
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      setAuthReady(true);
      if (!firebaseUser) {
        setIsApprovedAdmin(false);
        setIsCheckingAccess(false);
        return;
      }

      setIsCheckingAccess(true);
      try {
        const approved = await checkIsApprovedAdmin(firebaseUser.email, firebaseUser.emailVerified);
        setIsApprovedAdmin(approved);
      } catch {
        setIsApprovedAdmin(false);
      } finally {
        setIsCheckingAccess(false);
      }
    });
    return () => unsubscribe();
  }, []);

  // Load cloud collections only after verified admin authorization succeeds
  const loadAdminCloudData = useCallback(async () => {
    if (!authReady || !user || !isApprovedAdmin) return;
    setIsLoadingData(true);
    try {
      const [teamRes, galleryRes, articlesRes, inqList, dwnList, adminList] = await Promise.all([
        fetchPublicTeam(),
        fetchPublicGallery(),
        fetchPublicArticles(),
        fetchInquiriesCloud(),
        fetchDownloadRequestsCloud(),
        fetchApprovedAdminsCloud()
      ]);

      setTeamMembers(teamRes.items);
      setPortfolio(galleryRes.items);
      setArticles(articlesRes.items);
      setCloudStatus({
        team: teamRes.fromCloud,
        gallery: galleryRes.fromCloud,
        articles: articlesRes.fromCloud
      });
      setInquiries(inqList);
      setDownloadRequests(dwnList);
      setApprovedAdmins(adminList);
    } catch (err: any) {
      showNotice(
        'error',
        err?.message && !String(err.message).startsWith('{')
          ? err.message
          : 'Could not load cloud records. Please refresh and try again.'
      );
    } finally {
      setIsLoadingData(false);
    }
  }, [authReady, user, isApprovedAdmin]);

  useEffect(() => {
    loadAdminCloudData();
  }, [loadAdminCloudData]);

  // Resolve any Google redirect sign-in result cleanly on mount
  useEffect(() => {
    getRedirectResult(auth).catch((err: any) => {
      const code = err?.code || '';
      if (code === 'auth/unauthorized-domain') {
        const host = typeof window !== 'undefined' ? window.location.hostname : 'this domain';
        setAuthError(
          `Domain "${host}" is not yet authorized in Firebase Authentication. Add "${host}" under Firebase Console → Authentication → Settings → Authorized domains, then retry.`
        );
      } else if (code && code !== 'auth/popup-closed-by-user') {
        setAuthError(`Google sign-in could not be completed (${code}). Please try again.`);
      }
    });
  }, []);

  const formatGoogleAuthError = (err: any): string => {
    const code = err?.code || '';
    const host = typeof window !== 'undefined' ? window.location.hostname : 'this domain';
    if (code === 'auth/unauthorized-domain') {
      return `Domain "${host}" is not yet authorized in Firebase Authentication. Add "${host}" (and "www.cisl.africa") under Firebase Console → Authentication → Settings → Authorized domains, then retry.`;
    }
    if (code === 'auth/popup-closed-by-user') {
      return 'Sign-in popup was closed before completing authentication.';
    }
    if (code === 'auth/popup-blocked' || code === 'auth/cancelled-popup-request') {
      return 'Your browser blocked the Google sign-in popup (common in Brave/Safari). Allow popups or use "Sign in via full-page redirect" below.';
    }
    if (code === 'auth/operation-not-allowed') {
      return 'Google Sign-In is not enabled for this Firebase project. Enable Google under Firebase Console → Authentication → Sign-in method.';
    }
    return code
      ? `Google sign-in could not be completed (${code}). If you are using Brave, try "Sign in via full-page redirect" below or verify "${host}" is in Firebase Authorized domains.`
      : 'Google sign-in could not be completed. Please try again.';
  };

  const handleGoogleSignIn = async () => {
    setAuthError('');
    setAuthInfo('');
    setIsSigningIn(true);
    try {
      await signInWithPopup(auth, googleAuthProvider);
    } catch (err: any) {
      setAuthError(formatGoogleAuthError(err));
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleGoogleRedirectSignIn = async () => {
    setAuthError('');
    setAuthInfo('');
    setIsSigningIn(true);
    try {
      await signInWithRedirect(auth, googleAuthProvider);
    } catch (err: any) {
      setAuthError(formatGoogleAuthError(err));
      setIsSigningIn(false);
    }
  };

  const handleEmailPasswordSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthInfo('');
    const email = loginEmail.trim().toLowerCase();
    if (!email || !loginPassword) {
      setAuthError('Please enter both your approved admin email and password.');
      return;
    }
    setIsSigningIn(true);
    try {
      await signInWithEmailAndPassword(auth, email, loginPassword);
      setLoginPassword('');
    } catch (err: any) {
      const code = err?.code || '';
      if (
        code === 'auth/invalid-credential' ||
        code === 'auth/wrong-password' ||
        code === 'auth/user-not-found'
      ) {
        setAuthError(
          'Invalid email or password. Ensure this admin account has been created in Firebase Authentication, or use Google Sign-In.'
        );
      } else if (code === 'auth/too-many-requests') {
        setAuthError('Too many sign-in attempts. Please wait a moment or reset your password.');
      } else {
        setAuthError('Email sign-in could not be completed. Please verify your details and try again.');
      }
    } finally {
      setIsSigningIn(false);
    }
  };

  const handlePasswordResetRequest = async () => {
    setAuthError('');
    setAuthInfo('');
    const email = loginEmail.trim().toLowerCase();
    if (!email || !email.includes('@')) {
      setAuthError('Enter your approved admin email above first, then click Forgot password.');
      return;
    }
    setIsSigningIn(true);
    try {
      await sendPasswordResetEmail(auth, email);
      setAuthInfo(`Password reset link sent to ${email}. Check your inbox and spam folder.`);
    } catch {
      setAuthInfo(`If ${email} has an Email/Password login configured, a reset link has been sent.`);
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleSendVerificationEmail = async () => {
    if (!auth.currentUser) return;
    setIsVerifyingAction(true);
    setAuthError('');
    setAuthInfo('');
    try {
      await sendEmailVerification(auth.currentUser);
      setAuthInfo(
        `Verification link sent to ${auth.currentUser.email}. Open the email, click the link, then return here and click "I've Verified — Continue".`
      );
    } catch (err: any) {
      setAuthError(
        err?.code === 'auth/too-many-requests'
          ? 'A verification email was just sent. Please check your inbox and wait a minute before requesting another.'
          : 'Could not send verification email. Please try again shortly.'
      );
    } finally {
      setIsVerifyingAction(false);
    }
  };

  const handleRefreshEmailVerification = async () => {
    if (!auth.currentUser) return;
    setIsVerifyingAction(true);
    setAuthError('');
    try {
      await auth.currentUser.reload();
      await auth.currentUser.getIdToken(true);
      const refreshed = auth.currentUser;
      setUser(refreshed);
      if (refreshed.emailVerified) {
        const approved = await checkIsApprovedAdmin(refreshed.email, refreshed.emailVerified);
        setIsApprovedAdmin(approved);
      } else {
        setAuthError('Your email is still not marked verified. Please click the verification link in your inbox first.');
      }
    } catch {
      setAuthError('Could not refresh session. Please sign out and sign back in.');
    } finally {
      setIsVerifyingAction(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordChangeNotice(null);
    if (!auth.currentUser || !auth.currentUser.email) return;
    if (!currentPasswordInput) {
      setPasswordChangeNotice({ type: 'error', message: 'Please enter your current password.' });
      return;
    }
    if (newPasswordInput.length < 8) {
      setPasswordChangeNotice({
        type: 'error',
        message: 'Your new personal password must be at least 8 characters long.'
      });
      return;
    }
    if (newPasswordInput !== confirmPasswordInput) {
      setPasswordChangeNotice({ type: 'error', message: 'New password and confirmation do not match.' });
      return;
    }

    setIsUpdatingPassword(true);
    try {
      const cred = EmailAuthProvider.credential(auth.currentUser.email, currentPasswordInput);
      await reauthenticateWithCredential(auth.currentUser, cred);
      await updatePassword(auth.currentUser, newPasswordInput);
      setCurrentPasswordInput('');
      setNewPasswordInput('');
      setConfirmPasswordInput('');
      setDismissedPasswordBanner(true);
      setPasswordChangeNotice({
        type: 'success',
        message: 'Password updated successfully. Your account now uses your personal password.'
      });
      showNotice('success', 'Administrator password updated securely.');
    } catch (err: any) {
      const code = err?.code || '';
      if (code === 'auth/wrong-password' || code === 'auth/invalid-credential') {
        setPasswordChangeNotice({ type: 'error', message: 'Current password is incorrect.' });
      } else if (code === 'auth/weak-password') {
        setPasswordChangeNotice({ type: 'error', message: 'Please choose a stronger password.' });
      } else {
        setPasswordChangeNotice({
          type: 'error',
          message: 'Could not update password. Please sign out, sign back in, and try again.'
        });
      }
    } finally {
      setIsUpdatingPassword(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setIsApprovedAdmin(false);
      setInquiries([]);
      setDownloadRequests([]);
      setApprovedAdmins([]);
      setShowPasswordChangeModal(false);
    } catch {
      // Ignore sign-out errors
    }
  };

  const handleSeedDefaults = async () => {
    setIsSaving(true);
    try {
      const res = await seedDefaultsToCloud();
      await loadAdminCloudData();
      const total = res.teamSeeded + res.gallerySeeded + res.articlesSeeded;
      showNotice(
        'success',
        total > 0
          ? `Synced ${res.teamSeeded} team profiles, ${res.gallerySeeded} gallery items, and ${res.articlesSeeded} articles to Firestore.`
          : 'All cloud collections already contain published items.'
      );
    } catch {
      showNotice('error', 'Failed to sync default content to Firestore.');
    } finally {
      setIsSaving(false);
    }
  };

  // =========================================================================
  // ARTICLE HANDLERS
  // =========================================================================
  const handleArticleCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploadingImages(true);
    try {
      const processed = await compressImageFile(file, 960, 0.78, 310000);
      setArticleForm((prev) => ({ ...prev, imageUrl: processed.dataUrl }));
      showNotice('success', 'Article cover image verified and compressed for cloud publishing.');
    } catch (err: any) {
      showNotice('error', err?.message || 'Could not process the selected cover image.');
    } finally {
      setIsUploadingImages(false);
      e.target.value = '';
    }
  };

  const handleArticleGalleryUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setIsUploadingImages(true);
    try {
      const processed = await compressImageFiles(files, 880, 0.75, 310000);
      setArticleForm((prev) => ({
        ...prev,
        galleryImages: [...(prev.galleryImages || []), ...processed.map((p) => p.dataUrl)].slice(0, 25)
      }));
      showNotice('success', `Added ${processed.length} image(s) to the article gallery.`);
    } catch (err: any) {
      showNotice('error', err?.message || 'Could not process one or more selected gallery images.');
    } finally {
      setIsUploadingImages(false);
      e.target.value = '';
    }
  };

  const handleSaveArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!articleForm.title?.trim() || !articleForm.summary?.trim() || !articleForm.content?.trim()) {
      showNotice('error', 'Please complete title, summary, and body text.');
      return;
    }

    if (articleForm.imageUrl && !sanitizeImageUrl(articleForm.imageUrl)) {
      showNotice('error', 'Invalid cover image URL. Only https:// or uploaded raster images are allowed.');
      return;
    }

    setIsSaving(true);
    try {
      await upsertArticleCloud(
        {
          id: editingArticleId || undefined,
          title: articleForm.title,
          category: (articleForm.category as BlogArticle['category']) || 'Ed-Tech',
          author: articleForm.author || 'Editorial Desk',
          date:
            articleForm.date ||
            new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
          summary: articleForm.summary,
          content: articleForm.content,
          imageUrl: sanitizeImageUrl(articleForm.imageUrl, '') || EDITORIAL_MEDIA.corporateAdvisory,
          galleryImages: articleForm.galleryImages || []
        },
        Boolean(editingArticleId)
      );
      await loadAdminCloudData();
      setIsArticleFormOpen(false);
      setEditingArticleId(null);
      showNotice('success', 'Article published live across all visitors and devices.');
    } catch {
      showNotice('error', 'Failed to publish article to cloud storage. Check image size or HTTPS URL.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleEditArticle = async (art: BlogArticle) => {
    setEditingArticleId(art.id);
    setArticleForm({ ...art, galleryImages: art.galleryImages || [] });
    setIsArticleFormOpen(true);
    setFormNotice(null);
    if (art.isCloudSynced && (art.photoCount || 0) > 0) {
      const photos = await fetchArticlePhotos(art.id);
      setArticleForm((prev) => ({ ...prev, galleryImages: photos }));
    }
  };

  const handleDeleteArticle = async (id: string) => {
    if (confirmDeleteId !== id) {
      setConfirmDeleteId(id);
      return;
    }
    setIsSaving(true);
    try {
      await deleteArticleCloud(id);
      await loadAdminCloudData();
      setConfirmDeleteId(null);
      showNotice('success', 'Article removed from cloud database.');
    } catch {
      showNotice('error', 'Could not delete article. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  // =========================================================================
  // GALLERY HANDLERS
  // =========================================================================
  const handlePortfolioCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploadingImages(true);
    try {
      const processed = await compressImageFile(file, 960, 0.78, 310000);
      setPortfolioForm((prev) => ({ ...prev, imageUrl: processed.dataUrl }));
      showNotice('success', 'Project cover image verified and compressed for cloud publishing.');
    } catch (err: any) {
      showNotice('error', err?.message || 'Could not process the selected cover image.');
    } finally {
      setIsUploadingImages(false);
      e.target.value = '';
    }
  };

  const handlePortfolioAlbumUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setIsUploadingImages(true);
    try {
      const processed = await compressImageFiles(files, 880, 0.75, 310000);
      setPortfolioForm((prev) => ({
        ...prev,
        galleryImages: [...(prev.galleryImages || []), ...processed.map((p) => p.dataUrl)].slice(0, 25)
      }));
      showNotice('success', `Added ${processed.length} photo(s) to this project album.`);
    } catch (err: any) {
      showNotice('error', err?.message || 'Could not process selected album photos.');
    } finally {
      setIsUploadingImages(false);
      e.target.value = '';
    }
  };

  const handleBulkFilesSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setIsUploadingImages(true);
    try {
      const processed = await compressImageFiles(files, 880, 0.75, 310000);
      const drafts: BulkGalleryDraft[] = processed.map((p, idx) => ({
        id: `draft_${Date.now()}_${idx}`,
        dataUrl: p.dataUrl,
        title: bulkAlbumTitle.trim() ? `${bulkAlbumTitle.trim()} (${bulkQueue.length + idx + 1})` : p.fileName,
        description: bulkAlbumDescription.trim() || `Project gallery photograph documented in ${bulkLocation}.`,
        category: bulkCategory,
        location: bulkLocation.trim() || 'Port Harcourt, Rivers State'
      }));
      setBulkQueue((prev) => [...prev, ...drafts].slice(0, 25));
      showNotice('success', `${processed.length} photo(s) queued. Customize titles and descriptions below.`);
    } catch (err: any) {
      showNotice('error', err?.message || 'Could not process one or more selected images.');
    } finally {
      setIsUploadingImages(false);
      e.target.value = '';
    }
  };

  const handleApplySharedBulkDefaults = () => {
    setBulkQueue((prev) =>
      prev.map((item, idx) => ({
        ...item,
        category: bulkCategory,
        location: bulkLocation.trim() || item.location,
        title: bulkAlbumTitle.trim() ? `${bulkAlbumTitle.trim()} (${idx + 1})` : item.title,
        description: bulkAlbumDescription.trim() || item.description
      }))
    );
    showNotice('success', 'Applied shared defaults to all queued photos.');
  };

  const handlePublishBulkGallery = async (e: React.FormEvent) => {
    e.preventDefault();
    if (bulkQueue.length === 0) {
      showNotice('error', 'Please choose at least one image to upload.');
      return;
    }

    setIsSaving(true);
    try {
      if (bulkMode === 'album') {
        await upsertGalleryAlbumCloud(
          {
            title: bulkAlbumTitle.trim() || `${bulkCategory.toUpperCase()} Photo Gallery (${bulkQueue.length} Photos)`,
            category: bulkCategory,
            location: bulkLocation.trim() || 'Port Harcourt, Rivers State',
            description:
              bulkAlbumDescription.trim() ||
              `Curated photo gallery featuring ${bulkQueue.length} documented photos from ${bulkLocation}.`,
            imageUrl: bulkQueue[0].dataUrl,
            galleryImages: bulkQueue.slice(1).map((img) => img.dataUrl)
          },
          false
        );
      } else {
        for (let idx = 0; idx < bulkQueue.length; idx++) {
          const img = bulkQueue[idx];
          await upsertGalleryAlbumCloud(
            {
              title: img.title.trim() || `Gallery Photo ${idx + 1}`,
              category: img.category,
              location: img.location.trim() || 'Port Harcourt, Rivers State',
              description: img.description.trim() || `Project gallery photograph documented in ${img.location}.`,
              imageUrl: img.dataUrl,
              galleryImages: []
            },
            false
          );
        }
      }

      const publishedCount = bulkQueue.length;
      await loadAdminCloudData();
      setBulkQueue([]);
      setBulkAlbumTitle('');
      setBulkAlbumDescription('');
      setIsBulkGalleryOpen(false);
      showNotice(
        'success',
        bulkMode === 'album'
          ? `Published cloud photo album with ${publishedCount} images!`
          : `Published ${publishedCount} gallery cards to cloud storage!`
      );
    } catch {
      showNotice('error', 'Failed to publish gallery items to Firestore. Please try fewer photos per batch.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleSavePortfolio = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!portfolioForm.title?.trim() || !portfolioForm.description?.trim()) {
      showNotice('error', 'Please complete title and description.');
      return;
    }

    if (portfolioForm.imageUrl && !sanitizeImageUrl(portfolioForm.imageUrl)) {
      showNotice('error', 'Invalid cover image URL. Only https:// or uploaded raster images are allowed.');
      return;
    }

    setIsSaving(true);
    try {
      await upsertGalleryAlbumCloud(
        {
          id: editingPortfolioId || undefined,
          title: portfolioForm.title,
          category: (portfolioForm.category as GalleryItem['category']) || 'school',
          location: portfolioForm.location || 'Port Harcourt, Rivers State',
          description: portfolioForm.description,
          imageUrl: sanitizeImageUrl(portfolioForm.imageUrl, '') || EDITORIAL_MEDIA.educationCbt,
          galleryImages: portfolioForm.galleryImages || []
        },
        Boolean(editingPortfolioId)
      );
      await loadAdminCloudData();
      setIsPortfolioFormOpen(false);
      setEditingPortfolioId(null);
      showNotice('success', 'Gallery album saved live across all devices.');
    } catch {
      showNotice('error', 'Failed to save gallery item to Firestore.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleEditPortfolio = async (item: GalleryItem) => {
    setEditingPortfolioId(item.id);
    setPortfolioForm({ ...item, galleryImages: item.galleryImages || [] });
    setIsPortfolioFormOpen(true);
    setIsBulkGalleryOpen(false);
    setFormNotice(null);
    if (item.isCloudSynced && (item.photoCount || 0) > 0) {
      const photos = await fetchAlbumPhotos(item.id);
      setPortfolioForm((prev) => ({ ...prev, galleryImages: photos }));
    }
  };

  const handleDeletePortfolio = async (id: string) => {
    if (confirmDeleteId !== id) {
      setConfirmDeleteId(id);
      return;
    }
    setIsSaving(true);
    try {
      await deleteGalleryAlbumCloud(id);
      await loadAdminCloudData();
      setConfirmDeleteId(null);
      showNotice('success', 'Gallery album deleted from cloud storage.');
    } catch {
      showNotice('error', 'Could not delete gallery item.');
    } finally {
      setIsSaving(false);
    }
  };

  // =========================================================================
  // TEAM DIRECTORY HANDLERS
  // =========================================================================
  const handleTeamPhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploadingImages(true);
    try {
      const processed = await compressImageFile(file, 560, 0.82, 260000);
      setMemberForm((prev) => ({ ...prev, imageUrl: processed.dataUrl }));
      showNotice('success', 'Portrait image verified and ready to save.');
    } catch (err: any) {
      showNotice('error', err?.message || 'Unsupported or invalid portrait image file.');
    } finally {
      setIsUploadingImages(false);
      e.target.value = '';
    }
  };

  const handleSaveMember = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!memberForm.name?.trim() || !memberForm.department?.trim() || !memberForm.bio?.trim()) {
      showNotice('error', 'Please enter name, department/title, and bio.');
      return;
    }

    if (memberForm.imageUrl && !sanitizeImageUrl(memberForm.imageUrl)) {
      showNotice('error', 'Invalid portrait URL. Only https:// or uploaded raster images are allowed.');
      return;
    }

    setIsSaving(true);
    try {
      await upsertTeamMemberCloud(
        {
          id: editingMemberId || undefined,
          name: memberForm.name,
          department: memberForm.department,
          role: memberForm.role || 'Specialist',
          bio: memberForm.bio,
          imageUrl: sanitizeImageUrl(memberForm.imageUrl, ''),
          tier: memberForm.tier || 'team',
          order: memberForm.order ?? teamMembers.length
        },
        Boolean(editingMemberId)
      );
      await loadAdminCloudData();
      setIsMemberFormOpen(false);
      setEditingMemberId(null);
      showNotice('success', 'Team member profile saved live to cloud directory.');
    } catch {
      showNotice('error', 'Failed to save team member profile.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleEditMember = (member: TeamMember) => {
    setEditingMemberId(member.id);
    setMemberForm(member);
    setIsMemberFormOpen(true);
    setFormNotice(null);
  };

  const handleDeleteMember = async (id: string) => {
    if (confirmDeleteId !== id) {
      setConfirmDeleteId(id);
      return;
    }
    setIsSaving(true);
    try {
      await deleteTeamMemberCloud(id);
      await loadAdminCloudData();
      setConfirmDeleteId(null);
      showNotice('success', 'Team member removed.');
    } catch {
      showNotice('error', 'Could not remove team member.');
    } finally {
      setIsSaving(false);
    }
  };

  // =========================================================================
  // CONSULTATION LEADS & DOWNLOAD REQUEST HANDLERS
  // =========================================================================
  const handleUpdateInquiryStatus = async (id: string, newStatus: 'New' | 'Contacted' | 'Closed') => {
    try {
      await updateInquiryStatusCloud(id, newStatus);
      setInquiries((prev) => prev.map((inq) => (inq.id === id ? { ...inq, status: newStatus } : inq)));
      showNotice('success', `Lead status updated to ${newStatus}.`);
    } catch {
      showNotice('error', 'Could not update lead status.');
    }
  };

  const handleDeleteInquiry = async (id: string) => {
    if (confirmDeleteId !== id) {
      setConfirmDeleteId(id);
      return;
    }
    try {
      await deleteInquiryCloud(id);
      setInquiries((prev) => prev.filter((i) => i.id !== id));
      setConfirmDeleteId(null);
      showNotice('success', 'Enquiry deleted.');
    } catch {
      showNotice('error', 'Could not delete enquiry.');
    }
  };

  const handleDeleteDownloadRequest = async (id: string) => {
    try {
      await deleteDownloadRequestCloud(id);
      setDownloadRequests((prev) => prev.filter((d) => d.id !== id));
      showNotice('success', 'Brief request record removed.');
    } catch {
      showNotice('error', 'Could not remove brief request record.');
    }
  };

  const RETENTION_WINDOW_MS = 365 * 24 * 60 * 60 * 1000;
  const isOverRetentionWindow = (createdAtMs?: number) =>
    typeof createdAtMs === 'number' && createdAtMs > 0 && Date.now() - createdAtMs > RETENTION_WINDOW_MS;

  const handleExportRecordDsar = (record: unknown, filenamePrefix: string) => {
    try {
      const payload = {
        exportedAt: new Date().toISOString(),
        controller: 'Clear Impact Services Limited (CISL Africa)',
        purpose: 'Data Subject Access / Portability Export (NDPA 2023 / UK & EU GDPR)',
        record
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${filenamePrefix}-dsar.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      showNotice('success', `Exported DSAR record (${filenamePrefix}-dsar.json).`);
    } catch {
      showNotice('error', 'Could not export DSAR JSON record.');
    }
  };

  // =========================================================================
  // APPROVED ADMIN ALLOWLIST HANDLERS
  // =========================================================================
  const handleAddApprovedAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAdminEmail.trim()) {
      showNotice('error', 'Please enter a valid Google email address.');
      return;
    }
    setIsSaving(true);
    try {
      await addApprovedAdminCloud(newAdminEmail, newAdminLabel || 'CISL Staff Admin');
      await loadAdminCloudData();
      setNewAdminEmail('');
      setNewAdminLabel('');
      showNotice('success', 'Approved administrator email added.');
    } catch (err: any) {
      showNotice('error', err?.message || 'Could not add approved administrator.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleRemoveApprovedAdmin = async (email: string) => {
    if (confirmDeleteId !== `adm_${email}`) {
      setConfirmDeleteId(`adm_${email}`);
      return;
    }
    setIsSaving(true);
    try {
      await removeApprovedAdminCloud(email);
      await loadAdminCloudData();
      setConfirmDeleteId(null);
      showNotice('success', `Revoked admin access for ${email}.`);
    } catch (err: any) {
      showNotice('error', err?.message || 'Could not revoke admin access.');
    } finally {
      setIsSaving(false);
    }
  };

  // =========================================================================
  // JSON EXPORT HELPERS
  // =========================================================================
  const handleExportDataJson = () => {
    const bundle = {
      exportedAt: new Date().toISOString(),
      articles,
      portfolio,
      teamMembers,
      inquiriesCount: inquiries.length
    };

    const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cisl-cloud-export-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCopyJson = () => {
    const bundle = {
      exportedAt: new Date().toISOString(),
      articles,
      portfolio,
      teamMembers
    };
    navigator.clipboard.writeText(JSON.stringify(bundle, null, 2));
    setCopiedNotice(true);
    setTimeout(() => setCopiedNotice(false), 3000);
  };

  const filteredInquiries =
    inquiryFilter === 'All' ? inquiries : inquiries.filter((i) => i.status === inquiryFilter);

  const anyCollectionUnseeded = !cloudStatus.team || !cloudStatus.gallery || !cloudStatus.articles;
  const usesPasswordProvider = Boolean(
    user?.providerData?.some((p) => p.providerId === 'password')
  );
  const totalApprovedCount =
    BOOTSTRAPPED_ADMIN_EMAILS.length +
    approvedAdmins.filter((a) => !isBootstrappedAdminEmail(a.email)).length;

  const inputClass =
    'w-full text-xs rounded-md px-3 py-2.5 border border-[#D7CFC2] bg-[#FAF8F4] text-[#0B2545] placeholder-[#6B7A8E] focus:border-[#0B2545] outline-none';

  return (
    <div className="animate-fade-in font-sans text-[#0B2545] bg-[#FAF8F4] min-h-screen">
      {/* Purposeful Navy Header Band */}
      <section className="bg-[#0B2545] text-white py-12 sm:py-14 border-b border-[#183862]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-2">
          <span className="text-xs font-semibold tracking-wide text-[#EF5A3F] block">
            Internal Content Management &amp; Leads Desk
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
            CISL Africa Administration
          </h1>
          <p className="text-sm text-slate-300 max-w-2xl">
            Cloud-synced management for consultation leads, every site photograph, Executive Management &amp; Key Team Member profiles, project gallery albums, insights articles, and approved administrator accounts.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 text-left">
        {/* Auth Readiness / Sign-In / Email Verification / Unauthorized Gate */}
        {!authReady || isCheckingAccess ? (
          <div className="max-w-md mx-auto my-10 p-10 rounded-lg border border-[#E4DDD1] bg-white text-center space-y-3">
            <RefreshCw className="w-6 h-6 text-[#EF5A3F] mx-auto animate-spin" />
            <p className="text-sm font-medium text-[#334660]">Verifying administrator session...</p>
          </div>
        ) : !user ? (
          <div className="max-w-md mx-auto my-6 p-8 sm:p-10 rounded-lg border border-[#E4DDD1] bg-white shadow-sm space-y-6 text-left">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-md bg-[#0B2545] text-[#EF5A3F] flex items-center justify-center mx-auto">
                <Lock className="w-6 h-6" />
              </div>
              <h2 className="font-display text-2xl font-semibold text-[#0B2545]">
                Administrator Sign-In
              </h2>
              <p className="text-xs text-[#4A5A70] leading-relaxed">
                Sign in with an approved CISL account using Google Sign-In or your Firebase Email &amp; Password credentials.
              </p>
            </div>

            {authError && (
              <div className="p-3 rounded-md bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
                {authError}
              </div>
            )}

            {authInfo && (
              <div className="p-3 rounded-md bg-emerald-50 border border-emerald-200 text-xs text-[#087A55] font-medium">
                {authInfo}
              </div>
            )}

            <div className="space-y-2">
              <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={isSigningIn}
                className="w-full bg-[#0B2545] hover:bg-[#07111F] disabled:opacity-50 text-white font-semibold text-sm py-3 px-5 rounded-md transition-colors cursor-pointer flex items-center justify-center gap-2.5"
              >
                <ShieldCheck className="w-4 h-4 text-[#EF5A3F]" />
                <span>{isSigningIn ? 'Signing in...' : 'Continue with Google'}</span>
              </button>
              <button
                type="button"
                onClick={handleGoogleRedirectSignIn}
                disabled={isSigningIn}
                className="w-full text-[11px] font-medium text-[#4A5A70] hover:text-[#0B2545] py-1 cursor-pointer transition-colors"
              >
                Popup blocked (Brave / Safari)? Sign in via full-page redirect
              </button>
            </div>

            <div className="relative flex items-center">
              <div className="flex-grow border-t border-[#E4DDD1]" />
              <span className="px-3 text-[11px] font-medium text-[#4A5A70]">
                or sign in with email &amp; password
              </span>
              <div className="flex-grow border-t border-[#E4DDD1]" />
            </div>

            <form onSubmit={handleEmailPasswordSignIn} className="space-y-3.5">
              <div>
                <label
                  htmlFor="admin-email"
                  className="block text-xs font-semibold text-[#0B2545] mb-1"
                >
                  Approved Admin Email
                </label>
                <input
                  id="admin-email"
                  type="email"
                  autoComplete="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="info@cisl.africa"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label htmlFor="admin-password" className="text-xs font-semibold text-[#0B2545]">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={handlePasswordResetRequest}
                    disabled={isSigningIn}
                    className="text-[11px] font-semibold text-[#EF5A3F] hover:text-[#D9482E] cursor-pointer"
                  >
                    Forgot password?
                  </button>
                </div>
                <input
                  id="admin-password"
                  type="password"
                  autoComplete="current-password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Enter your password"
                  className={inputClass}
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isSigningIn}
                className="w-full border border-[#0B2545] bg-[#FAF8F4] hover:bg-[#0B2545] text-[#0B2545] hover:text-white disabled:opacity-50 font-semibold text-sm py-2.5 px-5 rounded-md transition-colors cursor-pointer"
              >
                {isSigningIn ? 'Signing in...' : 'Sign in with Email'}
              </button>
            </form>
          </div>
        ) : !user.emailVerified ? (
          <div className="max-w-md mx-auto my-6 p-8 sm:p-10 rounded-lg border border-amber-200 bg-white shadow-sm space-y-5 text-center">
            <div className="w-12 h-12 rounded-md bg-amber-50 text-amber-700 flex items-center justify-center mx-auto">
              <Mail className="w-6 h-6" />
            </div>
            <div className="space-y-1.5">
              <h2 className="font-display text-xl font-semibold text-[#0B2545]">
                One-Time Email Verification Required
              </h2>
              <p className="text-xs text-[#4A5A70] leading-relaxed">
                Signed in as <span className="font-semibold text-[#0B2545]">{user.email}</span>. For security, Firestore requires your email address to be verified once before unlocking admin controls.
              </p>
            </div>

            {authError && (
              <div className="p-3 rounded-md bg-red-50 border border-red-200 text-xs text-red-700 text-left">
                {authError}
              </div>
            )}
            {authInfo && (
              <div className="p-3 rounded-md bg-emerald-50 border border-emerald-200 text-xs text-[#087A55] text-left">
                {authInfo}
              </div>
            )}

            <div className="flex flex-col gap-2.5 pt-1">
              <button
                type="button"
                disabled={isVerifyingAction}
                onClick={handleSendVerificationEmail}
                className="w-full bg-[#0B2545] hover:bg-[#07111F] disabled:opacity-50 text-white font-semibold text-xs px-5 py-3 rounded-md cursor-pointer"
              >
                {isVerifyingAction ? 'Working...' : 'Send Verification Email'}
              </button>
              <button
                type="button"
                disabled={isVerifyingAction}
                onClick={handleRefreshEmailVerification}
                className="w-full bg-[#C23B22] hover:bg-[#A32F1A] disabled:opacity-50 text-white font-semibold text-xs px-5 py-3 rounded-md cursor-pointer"
              >
                I&apos;ve Verified — Continue to Admin
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="text-xs font-semibold text-[#4A5A70] hover:text-[#0B2545] pt-1 cursor-pointer"
              >
                Sign out and switch account
              </button>
            </div>
          </div>
        ) : !isApprovedAdmin ? (
          <div className="max-w-md mx-auto my-6 p-8 sm:p-10 rounded-lg border border-red-200 bg-white shadow-sm space-y-5 text-center">
            <div className="w-12 h-12 rounded-md bg-red-50 text-red-600 flex items-center justify-center mx-auto">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div className="space-y-1.5">
              <h2 className="font-display text-xl font-semibold text-[#0B2545]">
                Access Not Authorized
              </h2>
              <p className="text-xs text-[#4A5A70] leading-relaxed">
                Signed in as <span className="font-semibold text-[#0B2545]">{user.email}</span>, which is not on the approved CISL administrator allowlist.
              </p>
            </div>
            <div className="flex items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleLogout}
                className="bg-[#0B2545] hover:bg-[#07111F] text-white font-semibold text-xs px-5 py-2.5 rounded-md cursor-pointer"
              >
                Sign Out &amp; Switch Account
              </button>
              {setActivePage && (
                <button
                  type="button"
                  onClick={() => setActivePage('home')}
                  className="border border-[#D7CFC2] hover:border-[#0B2545] text-[#0B2545] font-semibold text-xs px-5 py-2.5 rounded-md cursor-pointer"
                >
                  Return Home
                </button>
              )}
            </div>
          </div>
        ) : (
          /* Authenticated Approved Administrator Workspace */
          <div className="space-y-8 animate-fade-in">
            {/* Temporary Password Prompt Banner for Email/Password Admins */}
            {usesPasswordProvider && !dismissedPasswordBanner && (
              <div className="p-4 sm:p-5 rounded-lg border border-amber-300 bg-amber-50/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <KeyRound className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <p className="text-sm font-semibold text-[#0B2545]">
                      Signing in with a temporary password?
                    </p>
                    <p className="text-xs text-[#4A5A70]">
                      Update your account to a personal password now so only you have access.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setPasswordChangeNotice(null);
                      setShowPasswordChangeModal(true);
                    }}
                    className="bg-[#0B2545] hover:bg-[#07111F] text-white text-xs font-semibold px-4 py-2 rounded-md cursor-pointer"
                  >
                    Change Password Now
                  </button>
                  <button
                    type="button"
                    onClick={() => setDismissedPasswordBanner(true)}
                    className="text-xs font-medium text-[#4A5A70] hover:text-[#0B2545] px-2.5 py-2 cursor-pointer"
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            )}

            {/* Top Bar */}
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-6 rounded-lg border border-[#E4DDD1] bg-white">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#087A55]">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Verified Admin: {user.email}</span>
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#0B2545] tracking-tight">
                  Cloud CMS, Site Photos &amp; Consultation Leads
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs">
                {anyCollectionUnseeded && (
                  <button
                    type="button"
                    onClick={handleSeedDefaults}
                    disabled={isSaving}
                    className="bg-[#C23B22] hover:bg-[#A32F1A] disabled:opacity-50 text-white font-semibold px-3.5 py-2 rounded-md transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <CloudUpload className="w-3.5 h-3.5" />
                    <span>Sync Default Content to Cloud</span>
                  </button>
                )}

                {usesPasswordProvider && (
                  <button
                    type="button"
                    onClick={() => {
                      setPasswordChangeNotice(null);
                      setShowPasswordChangeModal(true);
                    }}
                    className="bg-[#FAF8F4] hover:bg-[#EFE9DD] border border-[#D7CFC2] text-[#0B2545] font-semibold px-3 py-2 rounded-md transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <KeyRound className="w-3.5 h-3.5 text-[#EF5A3F]" />
                    <span>Change Password</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={loadAdminCloudData}
                  disabled={isLoadingData}
                  className="bg-[#FAF8F4] hover:bg-[#EFE9DD] border border-[#D7CFC2] text-[#0B2545] font-semibold px-3 py-2 rounded-md transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isLoadingData ? 'animate-spin' : ''}`} />
                  <span>Refresh</span>
                </button>

                <button
                  type="button"
                  onClick={handleExportDataJson}
                  className="bg-[#0B2545] hover:bg-[#13335C] text-white font-semibold px-3.5 py-2 rounded-md transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export JSON</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyJson}
                  className="bg-[#FAF8F4] hover:bg-[#EFE9DD] border border-[#D7CFC2] text-[#0B2545] font-semibold px-3 py-2 rounded-md transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{copiedNotice ? 'Copied!' : 'Copy JSON'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="p-2 rounded-md border border-[#E4DDD1] text-[#4A5A70] hover:text-red-600 hover:border-red-200 hover:bg-red-50 transition-colors cursor-pointer"
                  title="Sign Out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Segmented Navigation Tabs */}
            <div className="flex flex-wrap gap-2 p-1.5 rounded-lg bg-[#EFE9DD] border border-[#E4DDD1]">
              {[
                { id: 'inquiries', label: `Consultation Leads (${inquiries.length})`, icon: <Mail className="w-4 h-4" /> },
                { id: 'media', label: `Site Photos (${SITE_IMAGE_SLOTS.length})`, icon: <Camera className="w-4 h-4" /> },
                { id: 'team', label: `Team Directory (${teamMembers.length})`, icon: <Users className="w-4 h-4" /> },
                { id: 'portfolio', label: `Gallery (${portfolio.length})`, icon: <ImageIcon className="w-4 h-4" /> },
                { id: 'news', label: `Insights (${articles.length})`, icon: <Newspaper className="w-4 h-4" /> },
                { id: 'access', label: `Admin Access (${totalApprovedCount})`, icon: <ShieldCheck className="w-4 h-4" /> }
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as AdminTab)}
                  className={`px-4 py-2 rounded-md text-xs font-semibold transition-colors flex items-center gap-2 cursor-pointer whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'bg-[#0B2545] text-white'
                      : 'text-[#334660] hover:text-[#0B2545] hover:bg-white/70'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>

            {/* In-App Change Password Modal */}
            {showPasswordChangeModal && (
              <div
                className="fixed inset-0 z-50 bg-[#07111F]/70 backdrop-blur-xs flex items-center justify-center p-4"
                role="dialog"
                aria-modal="true"
                aria-label="Change administrator password"
              >
                <div className="bg-white border border-[#E4DDD1] rounded-lg shadow-2xl w-full max-w-md overflow-hidden">
                  <div className="px-6 py-4 bg-[#0B2545] text-white flex items-center justify-between">
                    <div>
                      <p className="text-xs font-medium text-[#EF5A3F]">Account Security</p>
                      <h3 className="font-display text-lg font-semibold text-white">
                        Change Your Password
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowPasswordChangeModal(false)}
                      className="p-1.5 rounded-md text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer"
                      aria-label="Close password modal"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <form onSubmit={handleChangePassword} className="p-6 space-y-4">
                    {passwordChangeNotice && (
                      <div
                        className={`p-3 rounded-md text-xs font-medium border flex items-start gap-2 ${
                          passwordChangeNotice.type === 'error'
                            ? 'bg-red-50 text-red-700 border-red-200'
                            : 'bg-emerald-50 text-[#087A55] border-emerald-200'
                        }`}
                      >
                        {passwordChangeNotice.type === 'success' && (
                          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                        )}
                        <span>{passwordChangeNotice.message}</span>
                      </div>
                    )}

                    <div>
                      <label className="block text-xs font-semibold text-[#0B2545] mb-1">
                        Current (or Temporary) Password
                      </label>
                      <input
                        type="password"
                        autoComplete="current-password"
                        value={currentPasswordInput}
                        onChange={(e) => setCurrentPasswordInput(e.target.value)}
                        className={inputClass}
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#0B2545] mb-1">
                        New Personal Password (min 8 characters)
                      </label>
                      <input
                        type="password"
                        autoComplete="new-password"
                        minLength={8}
                        value={newPasswordInput}
                        onChange={(e) => setNewPasswordInput(e.target.value)}
                        className={inputClass}
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#0B2545] mb-1">
                        Confirm New Password
                      </label>
                      <input
                        type="password"
                        autoComplete="new-password"
                        minLength={8}
                        value={confirmPasswordInput}
                        onChange={(e) => setConfirmPasswordInput(e.target.value)}
                        className={inputClass}
                        required
                      />
                    </div>

                    <div className="pt-2 flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setShowPasswordChangeModal(false)}
                        className="px-4 py-2 rounded-md border border-[#D7CFC2] text-xs font-semibold text-[#4A5A70] cursor-pointer"
                      >
                        Close
                      </button>
                      <button
                        type="submit"
                        disabled={isUpdatingPassword}
                        className="px-5 py-2 rounded-md bg-[#0B2545] hover:bg-[#07111F] disabled:opacity-50 text-white text-xs font-semibold cursor-pointer"
                      >
                        {isUpdatingPassword ? 'Updating...' : 'Save New Password'}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {formNotice && (
              <div
                className={`p-4 rounded-md text-xs font-semibold border ${
                  formNotice.type === 'error'
                    ? 'bg-red-50 text-red-700 border-red-200'
                    : 'bg-emerald-50 text-[#087A55] border-emerald-200'
                }`}
              >
                {formNotice.message}
              </div>
            )}

            {/* ============================================================= */}
            {/* TAB 2: SITE PHOTOS DRAG-AND-DROP MANAGER                      */}
            {/* ============================================================= */}
            {activeTab === 'media' && (
              <AdminSiteMediaTab setActivePage={setActivePage} showNotice={showNotice} />
            )}

            {/* ============================================================= */}
            {/* TAB 1: CONSULTATION LEADS & RESOURCE UNLOCKS                  */}
            {/* ============================================================= */}
            {activeTab === 'inquiries' && (
              <div className="space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="font-display font-bold text-lg text-[#0B2545]">
                      Incoming Consultation Enquiries
                    </h3>
                    <p className="text-xs text-[#4A5A70]">
                      Shared across all devices from the Make an Enquiry modal, Contact page, and after-hours desk. Email alerts route to info@cisl.africa via Zoho Mail SMTP when ZOHO_SMTP_USER and ZOHO_SMTP_PASS are configured.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {(['All', 'New', 'Contacted', 'Closed'] as const).map((status) => (
                      <button
                        key={status}
                        type="button"
                        onClick={() => setInquiryFilter(status)}
                        className={`px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer border transition-colors ${
                          inquiryFilter === status
                            ? 'bg-[#0B2545] text-white border-[#0B2545]'
                            : 'bg-white text-[#334660] border-[#D7CFC2] hover:border-[#0B2545]'
                        }`}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </div>

                {filteredInquiries.length === 0 ? (
                  <div className="p-10 rounded-lg border border-dashed border-[#D7CFC2] bg-white text-center space-y-2">
                    <Mail className="w-7 h-7 text-[#4A5A70] mx-auto" />
                    <p className="text-sm text-[#4A5A70]">
                      No consultation enquiries in this view yet.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {filteredInquiries.map((inq) => {
                      const mailtoHref = sanitizeEmailForMailto(inq.email);
                      const telHref = inq.phone ? sanitizePhoneForTel(inq.phone) : '';
                      const overRetention = isOverRetentionWindow(inq.createdAtMs);
                      return (
                        <div
                          key={inq.id}
                          className="p-5 sm:p-6 rounded-lg border border-[#E4DDD1] bg-white space-y-4"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                            <div className="space-y-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-display font-bold text-base text-[#0B2545]">
                                  {inq.fullName}
                                </span>
                                <span className="text-xs text-[#4A5A70]">· {inq.organization}</span>
                                <span
                                  className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                                    inq.status === 'New'
                                      ? 'bg-[#C23B22]/10 text-[#C23B22]'
                                      : inq.status === 'Contacted'
                                        ? 'bg-amber-100 text-amber-800'
                                        : 'bg-emerald-100 text-[#087A55]'
                                  }`}
                                >
                                  {inq.status}
                                </span>
                                {overRetention && (
                                  <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-amber-100 text-amber-900 border border-amber-300">
                                    &gt; 12 mo retention · Review / Delete
                                  </span>
                                )}
                              </div>
                              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#4A5A70] tabular-nums">
                                <span className="font-semibold text-[#C23B22]">{inq.serviceCategory}</span>
                                <span>{inq.timestamp}</span>
                                <span className="text-[11px]">Ref: {inq.id}</span>
                              </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-2 shrink-0">
                              <select
                                aria-label={`Status for ${inq.fullName}`}
                                value={inq.status}
                                onChange={(e) =>
                                  handleUpdateInquiryStatus(
                                    inq.id,
                                    e.target.value as InquirySubmission['status']
                                  )
                                }
                                className="text-xs font-semibold rounded-md px-2.5 py-1.5 border border-[#D7CFC2] bg-[#FAF8F4] text-[#0B2545] cursor-pointer"
                              >
                                <option value="New">New</option>
                                <option value="Contacted">Contacted</option>
                                <option value="Closed">Closed</option>
                              </select>

                              <button
                                type="button"
                                onClick={() => handleExportRecordDsar(inq, `enquiry-${inq.id}`)}
                                className="px-2.5 py-1.5 rounded-md text-xs font-semibold cursor-pointer border border-[#D7CFC2] text-[#0B2545] hover:bg-[#FAF8F4] transition-colors inline-flex items-center gap-1"
                                title="Export Data Subject Access record (JSON)"
                              >
                                <Download className="w-3.5 h-3.5" />
                                <span>DSAR</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => handleDeleteInquiry(inq.id)}
                                className={`px-2.5 py-1.5 rounded-md text-xs font-semibold cursor-pointer border transition-colors ${
                                  confirmDeleteId === inq.id
                                    ? 'bg-red-600 text-white border-red-600'
                                    : 'border-[#E4DDD1] text-red-700 hover:bg-red-50'
                                }`}
                              >
                                {confirmDeleteId === inq.id ? 'Confirm Delete' : 'Delete'}
                              </button>
                            </div>
                          </div>

                          <p className="text-sm text-[#334660] bg-[#FAF8F4] border border-[#EEE8DE] rounded-md p-4 leading-relaxed whitespace-pre-wrap">
                            {inq.message}
                          </p>

                          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
                            {mailtoHref ? (
                              <a
                                href={mailtoHref}
                                className="font-semibold text-[#0B2545] hover:text-[#C23B22] underline"
                              >
                                Email: {inq.email}
                              </a>
                            ) : (
                              <span className="text-[#4A5A70]">Email: {inq.email}</span>
                            )}
                            {inq.phone ? (
                              telHref ? (
                                <a
                                  href={telHref}
                                  className="font-semibold text-[#0B2545] hover:text-[#C23B22] underline"
                                >
                                  Phone / WhatsApp: {inq.phone}
                                </a>
                              ) : (
                                <span className="text-[#4A5A70]">Phone: {inq.phone}</span>
                              )
                            ) : (
                              <span className="text-[#4A5A70]">Phone: Not provided</span>
                            )}
                          </div>

                          {/* Verifiable Consent & Privacy Audit Strip */}
                          <div className="pt-3 border-t border-[#EEE8DE] flex flex-wrap items-center gap-2 text-[11px] text-[#4A5A70]">
                            <span className="px-2 py-0.5 rounded bg-[#FAF8F4] border border-[#E4DDD1] font-medium text-[#0B2545]">
                              {inq.privacyAccepted
                                ? `Privacy Notice: ${inq.privacyNoticeVersion || 'Accepted'}`
                                : 'Legacy pre-consent record'}
                            </span>
                            <span
                              className={`px-2 py-0.5 rounded border font-medium ${
                                inq.marketingOptIn
                                  ? 'bg-emerald-50 border-emerald-200 text-[#087A55]'
                                  : 'bg-[#FAF8F4] border-[#E4DDD1] text-[#4A5A70]'
                              }`}
                            >
                              {inq.marketingOptIn ? 'Updates: Opted In' : 'Updates: Service Reply Only'}
                            </span>
                            {inq.consentSource && (
                              <span className="px-2 py-0.5 rounded bg-[#FAF8F4] border border-[#E4DDD1]">
                                Source: {inq.consentSource}
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Official Brief & Resource Requests */}
                <div className="pt-6 border-t border-[#E4DDD1] space-y-4">
                  <div>
                    <h4 className="font-display font-bold text-base text-[#0B2545]">
                      Official Brief &amp; Resource Requests ({downloadRequests.length})
                    </h4>
                    <p className="text-xs text-[#4A5A70]">
                      Visitors who requested official programme or technical briefs by email, with recorded consent preferences and 12-month retention tracking.
                    </p>
                  </div>

                  {downloadRequests.length === 0 ? (
                    <p className="text-xs text-[#4A5A70] italic">No official brief requests logged yet.</p>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {downloadRequests.map((req) => {
                        const overRetention = isOverRetentionWindow(req.createdAtMs);
                        return (
                          <div
                            key={req.id}
                            className="p-4 rounded-lg border border-[#E4DDD1] bg-white flex items-start justify-between gap-3"
                          >
                            <div className="min-w-0 space-y-1">
                              <p className="text-sm font-bold text-[#0B2545] truncate">{req.name}</p>
                              <p className="text-xs text-[#4A5A70] truncate">{req.email}</p>
                              {req.requestedDocument && (
                                <p className="text-xs font-medium text-[#C23B22] truncate">
                                  Brief: {req.requestedDocument}
                                </p>
                              )}
                              <div className="flex flex-wrap items-center gap-1.5 pt-1 text-[11px] text-[#4A5A70]">
                                <span className="tabular-nums">{req.timestamp}</span>
                                <span>·</span>
                                <span>
                                  {req.marketingOptIn ? 'Updates: Opted In' : 'One-off Delivery Only'}
                                </span>
                                {req.privacyNoticeVersion && (
                                  <>
                                    <span>·</span>
                                    <span>Notice {req.privacyNoticeVersion}</span>
                                  </>
                                )}
                                {overRetention && (
                                  <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 font-semibold">
                                    &gt; 12 mo
                                  </span>
                                )}
                              </div>
                            </div>
                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                onClick={() => handleExportRecordDsar(req, `brief-request-${req.id}`)}
                                className="p-2 rounded-md text-[#4A5A70] hover:text-[#0B2545] hover:bg-[#FAF8F4] cursor-pointer"
                                title="Export DSAR JSON"
                                aria-label={`Export DSAR JSON for ${req.name}`}
                              >
                                <Download className="w-4 h-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteDownloadRequest(req.id)}
                                className="p-2 rounded-md text-[#4A5A70] hover:text-red-700 hover:bg-red-50 cursor-pointer"
                                title="Delete record"
                                aria-label={`Delete brief request for ${req.name}`}
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* ============================================================= */}
            {/* TAB 2: TEAM DIRECTORY                                         */}
            {/* ============================================================= */}
            {activeTab === 'team' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="font-display font-bold text-lg text-[#0B2545]">
                      Executive Management &amp; Key Team Directory
                    </h3>
                    <p className="text-xs text-[#4A5A70]">
                      Add or update executive management leaders, key team members, roles, biographies, and verified portrait photographs.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingMemberId(null);
                      setMemberForm({
                        name: '',
                        department: '',
                        role: '',
                        bio: '',
                        imageUrl: '',
                        tier: 'team',
                        order: teamMembers.length
                      });
                      setIsMemberFormOpen(true);
                    }}
                    className="bg-[#C23B22] hover:bg-[#A32F1A] text-white font-semibold text-xs uppercase tracking-wider py-2.5 px-4 rounded-md transition-colors flex items-center gap-1.5 cursor-pointer self-start"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Team Member
                  </button>
                </div>

                {isMemberFormOpen && (
                  <form
                    onSubmit={handleSaveMember}
                    className="p-6 rounded-lg border border-[#E4DDD1] bg-white space-y-5 shadow-sm"
                  >
                    <div className="flex items-center justify-between border-b border-[#EEE8DE] pb-3">
                      <h4 className="font-display font-bold text-base text-[#0B2545]">
                        {editingMemberId ? 'Edit Team Profile' : 'New Team Member'}
                      </h4>
                      <button
                        type="button"
                        onClick={() => setIsMemberFormOpen(false)}
                        className="text-xs text-[#4A5A70] hover:text-[#0B2545] cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4A5A70] mb-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          value={memberForm.name || ''}
                          onChange={(e) => setMemberForm({ ...memberForm, name: e.target.value })}
                          placeholder="e.g. Dr. Chinedu Okafor"
                          maxLength={120}
                          className={inputClass}
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4A5A70] mb-1">
                          Department / Directorate *
                        </label>
                        <input
                          type="text"
                          value={memberForm.department || ''}
                          onChange={(e) => setMemberForm({ ...memberForm, department: e.target.value })}
                          placeholder="e.g. Management Directorate"
                          maxLength={100}
                          className={inputClass}
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4A5A70] mb-1">
                          Role / Title *
                        </label>
                        <input
                          type="text"
                          value={memberForm.role || ''}
                          onChange={(e) => setMemberForm({ ...memberForm, role: e.target.value })}
                          placeholder="e.g. Executive Director"
                          maxLength={120}
                          className={inputClass}
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4A5A70] mb-1">
                          Directory Tier
                        </label>
                        <select
                          value={memberForm.tier || 'team'}
                          onChange={(e) =>
                            setMemberForm({ ...memberForm, tier: e.target.value as TeamMember['tier'] })
                          }
                          className={inputClass}
                        >
                          <option value="directorate">CISL — Executive Management</option>
                          <option value="team">CISL — Key Team Members</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4A5A70] mb-1">
                          Display Order
                        </label>
                        <input
                          type="number"
                          min={0}
                          max={10000}
                          value={memberForm.order ?? 10}
                          onChange={(e) => setMemberForm({ ...memberForm, order: Number(e.target.value) })}
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center p-4 rounded-md border border-[#E4DDD1] bg-[#FAF8F4]">
                      <div className="sm:col-span-3 flex items-center justify-center">
                        {memberForm.imageUrl ? (
                          <img
                            src={memberForm.imageUrl}
                            alt="Portrait Preview"
                            className="w-28 h-28 rounded-md object-cover object-top border border-[#D7CFC2]"
                          />
                        ) : (
                          <div className="w-28 h-28 rounded-md bg-[#EFE9DD] border border-[#D7CFC2] flex items-center justify-center text-xs text-[#4A5A70] text-center p-2">
                            No Portrait
                          </div>
                        )}
                      </div>
                      <div className="sm:col-span-9 space-y-2.5">
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#0B2545]">
                          Portrait Photo (JPG / PNG / WebP)
                        </label>
                        <div className="flex flex-wrap items-center gap-2">
                          <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-[#0B2545] hover:bg-[#13335C] text-white text-xs font-semibold cursor-pointer">
                            <Upload className="w-3.5 h-3.5 text-[#EF5A3F]" />
                            <span>{isUploadingImages ? 'Processing...' : 'Upload Portrait'}</span>
                            <input
                              type="file"
                              accept="image/jpeg,image/png,image/webp,image/gif"
                              onChange={handleTeamPhotoUpload}
                              className="hidden"
                            />
                          </label>
                          {memberForm.imageUrl && (
                            <button
                              type="button"
                              onClick={() => setMemberForm({ ...memberForm, imageUrl: '' })}
                              className="text-xs text-red-600 hover:underline px-2 py-1 cursor-pointer"
                            >
                              Remove Photo
                            </button>
                          )}
                        </div>
                        <input
                          type="url"
                          value={memberForm.imageUrl?.startsWith('data:') ? '' : memberForm.imageUrl || ''}
                          onChange={(e) => setMemberForm({ ...memberForm, imageUrl: e.target.value })}
                          placeholder="Or paste an https:// portrait URL"
                          className="w-full text-xs rounded-md p-2 border border-[#D7CFC2] bg-white text-[#0B2545]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4A5A70] mb-1">
                        Biography *
                      </label>
                      <textarea
                        rows={3}
                        value={memberForm.bio || ''}
                        onChange={(e) => setMemberForm({ ...memberForm, bio: e.target.value })}
                        maxLength={1000}
                        className={inputClass}
                        required
                      />
                    </div>

                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setIsMemberFormOpen(false)}
                        className="px-4 py-2 rounded-md border border-[#D7CFC2] text-xs font-semibold text-[#4A5A70] cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={isSaving}
                        className="bg-[#0B2545] hover:bg-[#07111F] disabled:opacity-50 text-white text-xs font-semibold px-5 py-2.5 rounded-md cursor-pointer"
                      >
                        {isSaving ? 'Saving to Cloud...' : 'Save Team Member'}
                      </button>
                    </div>
                  </form>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {teamMembers.map((member) => (
                    <div
                      key={member.id}
                      className="p-5 rounded-lg border border-[#E4DDD1] bg-white flex flex-col justify-between space-y-4"
                    >
                      <div className="flex items-start gap-3.5">
                        {member.imageUrl ? (
                          <img
                            src={member.imageUrl}
                            alt={member.name}
                            className="w-14 h-14 rounded-md object-cover object-top border border-[#E4DDD1] shrink-0"
                          />
                        ) : (
                          <div className="w-14 h-14 rounded-md bg-[#0B2545] text-white flex items-center justify-center font-display font-bold text-sm shrink-0">
                            {member.name
                              .split(' ')
                              .map((w) => w[0])
                              .join('')
                              .slice(0, 2)
                              .toUpperCase()}
                          </div>
                        )}
                        <div className="min-w-0 space-y-0.5">
                          <span className="text-[11px] font-semibold text-[#EF5A3F] block truncate">
                            {member.tier === 'directorate' ? 'Directorate' : 'Team'} · {member.department}
                          </span>
                          <h4 className="font-display font-bold text-sm text-[#0B2545] truncate">
                            {member.name}
                          </h4>
                          <p className="text-xs font-medium text-[#087A55] truncate">{member.role}</p>
                        </div>
                      </div>

                      <p className="text-xs text-[#4A5A70] line-clamp-3 leading-relaxed">{member.bio}</p>

                      <div className="flex items-center justify-between pt-3 border-t border-[#EEE8DE] text-xs">
                        <button
                          type="button"
                          onClick={() => handleEditMember(member)}
                          className="inline-flex items-center gap-1 font-semibold text-[#0B2545] hover:text-[#EF5A3F] cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" /> Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteMember(member.id)}
                          className={`px-2.5 py-1 rounded text-xs font-semibold cursor-pointer ${
                            confirmDeleteId === member.id
                              ? 'bg-red-600 text-white'
                              : 'text-red-600 hover:bg-red-50'
                          }`}
                        >
                          {confirmDeleteId === member.id ? 'Confirm Delete' : 'Delete'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ============================================================= */}
            {/* TAB 3: GALLERY MANAGEMENT                                     */}
            {/* ============================================================= */}
            {activeTab === 'portfolio' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="font-display font-bold text-lg text-[#0B2545]">
                      Project Gallery &amp; Multi-Image Albums
                    </h3>
                    <p className="text-xs text-[#4A5A70]">
                      Publish single highlights or batch-upload entire photo albums stored in Firestore subcollections.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setIsBulkGalleryOpen((prev) => !prev);
                        setIsPortfolioFormOpen(false);
                      }}
                      className="bg-[#0B2545] hover:bg-[#13335C] text-white font-semibold text-xs uppercase tracking-wider py-2.5 px-4 rounded-md transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <Images className="w-3.5 h-3.5 text-[#EF5A3F]" /> Bulk Upload Gallery
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingPortfolioId(null);
                        setPortfolioForm({
                          title: '',
                          category: 'school',
                          location: 'Port Harcourt, Rivers State',
                          description: '',
                          imageUrl: '',
                          galleryImages: []
                        });
                        setIsPortfolioFormOpen(true);
                        setIsBulkGalleryOpen(false);
                      }}
                      className="bg-[#C23B22] hover:bg-[#A32F1A] text-white font-semibold text-xs uppercase tracking-wider py-2.5 px-4 rounded-md transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" /> New Gallery Item
                    </button>
                  </div>
                </div>

                {/* Bulk Multi-Image Uploader */}
                {isBulkGalleryOpen && (
                  <form
                    onSubmit={handlePublishBulkGallery}
                    className="p-6 rounded-lg border border-[#E4DDD1] bg-white space-y-5 shadow-sm"
                  >
                    <div className="flex items-center justify-between border-b border-[#EEE8DE] pb-3">
                      <h4 className="font-display font-bold text-base text-[#0B2545]">
                        Batch Multi-Image Gallery Uploader
                      </h4>
                      <button
                        type="button"
                        onClick={() => setIsBulkGalleryOpen(false)}
                        className="text-xs text-[#4A5A70] hover:text-[#0B2545] cursor-pointer"
                      >
                        Close
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4A5A70] mb-1">
                          Publish Mode
                        </label>
                        <select
                          value={bulkMode}
                          onChange={(e) => setBulkMode(e.target.value as 'individual' | 'album')}
                          className={inputClass}
                        >
                          <option value="album">Single Multi-Photo Album</option>
                          <option value="individual">Individual Gallery Cards</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4A5A70] mb-1">
                          Category
                        </label>
                        <select
                          value={bulkCategory}
                          onChange={(e) => setBulkCategory(e.target.value as GalleryItem['category'])}
                          className={inputClass}
                        >
                          <option value="school">EdTech &amp; STEM</option>
                          <option value="training">Executive Cohorts</option>
                          <option value="youth">Youth &amp; Innovation</option>
                          <option value="hospitality">Hospitality &amp; Smart Locks</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4A5A70] mb-1">
                          Location
                        </label>
                        <input
                          type="text"
                          value={bulkLocation}
                          onChange={(e) => setBulkLocation(e.target.value)}
                          maxLength={160}
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4A5A70] mb-1">
                          Album / Shared Title
                        </label>
                        <input
                          type="text"
                          value={bulkAlbumTitle}
                          onChange={(e) => setBulkAlbumTitle(e.target.value)}
                          placeholder="e.g. Rivers State STEM Challenge 2026"
                          maxLength={160}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4A5A70] mb-1">
                          Album / Shared Description
                        </label>
                        <input
                          type="text"
                          value={bulkAlbumDescription}
                          onChange={(e) => setBulkAlbumDescription(e.target.value)}
                          placeholder="Brief context for these photographs"
                          maxLength={1500}
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 p-4 rounded-md border border-dashed border-[#D7CFC2] bg-[#FAF8F4]">
                      <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#0B2545] hover:bg-[#13335C] text-white text-xs font-semibold cursor-pointer">
                        <Upload className="w-4 h-4 text-[#EF5A3F]" />
                        <span>{isUploadingImages ? 'Processing Photos...' : 'Select Multiple Images (up to 25)'}</span>
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp,image/gif"
                          multiple
                          onChange={handleBulkFilesSelect}
                          className="hidden"
                        />
                      </label>
                      {bulkQueue.length > 0 && (
                        <>
                          <button
                            type="button"
                            onClick={handleApplySharedBulkDefaults}
                            className="text-xs font-semibold text-[#0B2545] hover:text-[#EF5A3F] cursor-pointer"
                          >
                            Apply Shared Defaults
                          </button>
                          <button
                            type="button"
                            onClick={() => setBulkQueue([])}
                            className="text-xs font-semibold text-red-600 hover:underline cursor-pointer"
                          >
                            Clear Queue ({bulkQueue.length})
                          </button>
                        </>
                      )}
                    </div>

                    {bulkQueue.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {bulkQueue.map((draft) => (
                          <div
                            key={draft.id}
                            className="p-3 rounded-md border border-[#E4DDD1] bg-[#FAF8F4] space-y-2 relative"
                          >
                            <button
                              type="button"
                              onClick={() => setBulkQueue((prev) => prev.filter((d) => d.id !== draft.id))}
                              className="absolute top-2 right-2 p-1 rounded-full bg-black/70 text-white hover:bg-red-600 cursor-pointer"
                            >
                              <X className="w-3 h-3" />
                            </button>
                            <img
                              src={draft.dataUrl}
                              alt={draft.title}
                              className="w-full aspect-[16/10] object-cover rounded border border-[#D7CFC2]"
                            />
                            {bulkMode === 'individual' && (
                              <>
                                <input
                                  type="text"
                                  value={draft.title}
                                  onChange={(e) =>
                                    setBulkQueue((prev) =>
                                      prev.map((d) => (d.id === draft.id ? { ...d, title: e.target.value } : d))
                                    )
                                  }
                                  className="w-full text-xs rounded p-1.5 border border-[#D7CFC2] bg-white"
                                  placeholder="Photo title"
                                />
                                <input
                                  type="text"
                                  value={draft.description}
                                  onChange={(e) =>
                                    setBulkQueue((prev) =>
                                      prev.map((d) => (d.id === draft.id ? { ...d, description: e.target.value } : d))
                                    )
                                  }
                                  className="w-full text-xs rounded p-1.5 border border-[#D7CFC2] bg-white"
                                  placeholder="Photo description"
                                />
                              </>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="flex justify-end">
                      <button
                        type="submit"
                        disabled={isSaving || bulkQueue.length === 0}
                        className="bg-[#C23B22] hover:bg-[#A32F1A] disabled:opacity-50 text-white text-xs font-semibold px-6 py-2.5 rounded-md cursor-pointer"
                      >
                        {isSaving ? 'Publishing to Cloud...' : `Publish ${bulkQueue.length} Photo(s)`}
                      </button>
                    </div>
                  </form>
                )}

                {/* Single Album Create/Edit Form */}
                {isPortfolioFormOpen && (
                  <form
                    onSubmit={handleSavePortfolio}
                    className="p-6 rounded-lg border border-[#E4DDD1] bg-white space-y-5 shadow-sm"
                  >
                    <div className="flex items-center justify-between border-b border-[#EEE8DE] pb-3">
                      <h4 className="font-display font-bold text-base text-[#0B2545]">
                        {editingPortfolioId ? 'Edit Gallery Album' : 'New Gallery Album'}
                      </h4>
                      <button
                        type="button"
                        onClick={() => setIsPortfolioFormOpen(false)}
                        className="text-xs text-[#4A5A70] hover:text-[#0B2545] cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4A5A70] mb-1">
                          Title *
                        </label>
                        <input
                          type="text"
                          value={portfolioForm.title || ''}
                          onChange={(e) => setPortfolioForm({ ...portfolioForm, title: e.target.value })}
                          maxLength={160}
                          className={inputClass}
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4A5A70] mb-1">
                          Category
                        </label>
                        <select
                          value={portfolioForm.category || 'school'}
                          onChange={(e) =>
                            setPortfolioForm({
                              ...portfolioForm,
                              category: e.target.value as GalleryItem['category']
                            })
                          }
                          className={inputClass}
                        >
                          <option value="school">EdTech &amp; STEM</option>
                          <option value="training">Executive Cohorts</option>
                          <option value="youth">Youth &amp; Innovation</option>
                          <option value="hospitality">Hospitality &amp; Smart Locks</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4A5A70] mb-1">
                          Location *
                        </label>
                        <input
                          type="text"
                          value={portfolioForm.location || ''}
                          onChange={(e) => setPortfolioForm({ ...portfolioForm, location: e.target.value })}
                          maxLength={160}
                          className={inputClass}
                          required
                        />
                      </div>
                    </div>

                    {/* Cover Image */}
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center p-4 rounded-md border border-[#E4DDD1] bg-[#FAF8F4]">
                      <div className="sm:col-span-3">
                        {portfolioForm.imageUrl ? (
                          <img
                            src={portfolioForm.imageUrl}
                            alt="Cover Preview"
                            className="w-full aspect-[16/10] rounded-md object-cover border border-[#D7CFC2]"
                          />
                        ) : (
                          <div className="w-full aspect-[16/10] rounded-md bg-[#EFE9DD] border border-[#D7CFC2] flex items-center justify-center text-xs text-[#4A5A70]">
                            No Cover
                          </div>
                        )}
                      </div>
                      <div className="sm:col-span-9 space-y-2.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-[#0B2545] hover:bg-[#13335C] text-white text-xs font-semibold cursor-pointer">
                            <Upload className="w-3.5 h-3.5 text-[#EF5A3F]" />
                            <span>{isUploadingImages ? 'Processing...' : 'Upload Cover Photo'}</span>
                            <input
                              type="file"
                              accept="image/jpeg,image/png,image/webp,image/gif"
                              onChange={handlePortfolioCoverUpload}
                              className="hidden"
                            />
                          </label>
                        </div>
                        <input
                          type="url"
                          value={portfolioForm.imageUrl?.startsWith('data:') ? '' : portfolioForm.imageUrl || ''}
                          onChange={(e) => setPortfolioForm({ ...portfolioForm, imageUrl: e.target.value })}
                          placeholder="Or paste an https:// cover image URL"
                          className="w-full text-xs rounded-md p-2 border border-[#D7CFC2] bg-white text-[#0B2545]"
                        />
                      </div>
                    </div>

                    {/* Additional Album Photos */}
                    <div className="p-4 rounded-md border border-[#E4DDD1] bg-[#FAF8F4] space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#0B2545]">
                          Additional Album Photos ({portfolioForm.galleryImages?.length || 0}/25)
                        </span>
                        <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-[#0B2545] hover:bg-[#13335C] text-white text-xs font-semibold cursor-pointer">
                          <Images className="w-3.5 h-3.5 text-[#EF5A3F]" />
                          <span>Add Album Photos</span>
                          <input
                            type="file"
                            accept="image/jpeg,image/png,image/webp,image/gif"
                            multiple
                            onChange={handlePortfolioAlbumUpload}
                            className="hidden"
                          />
                        </label>
                      </div>
                      {portfolioForm.galleryImages && portfolioForm.galleryImages.length > 0 && (
                        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                          {portfolioForm.galleryImages.map((src, idx) => (
                            <div key={idx} className="relative aspect-[4/3] rounded overflow-hidden border border-[#D7CFC2]">
                              <img src={src} alt="" className="w-full h-full object-cover" />
                              <button
                                type="button"
                                onClick={() =>
                                  setPortfolioForm({
                                    ...portfolioForm,
                                    galleryImages: portfolioForm.galleryImages?.filter((_, i) => i !== idx)
                                  })
                                }
                                className="absolute top-1 right-1 p-1 rounded-full bg-black/75 text-white hover:bg-red-600 cursor-pointer"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4A5A70] mb-1">
                        Description *
                      </label>
                      <textarea
                        rows={3}
                        value={portfolioForm.description || ''}
                        onChange={(e) => setPortfolioForm({ ...portfolioForm, description: e.target.value })}
                        maxLength={1500}
                        className={inputClass}
                        required
                      />
                    </div>

                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setIsPortfolioFormOpen(false)}
                        className="px-4 py-2 rounded-md border border-[#D7CFC2] text-xs font-semibold text-[#4A5A70] cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={isSaving}
                        className="bg-[#0B2545] hover:bg-[#07111F] disabled:opacity-50 text-white text-xs font-semibold px-5 py-2.5 rounded-md cursor-pointer"
                      >
                        {isSaving ? 'Saving to Cloud...' : 'Save Gallery Album'}
                      </button>
                    </div>
                  </form>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {portfolio.map((item) => {
                    const extra = item.photoCount ?? item.galleryImages?.length ?? 0;
                    return (
                      <div
                        key={item.id}
                        className="rounded-lg border border-[#E4DDD1] bg-white overflow-hidden flex flex-col justify-between"
                      >
                        <div>
                          <div className="aspect-[16/10] bg-[#EFE9DD] relative overflow-hidden border-b border-[#E4DDD1]">
                            {item.imageUrl && (
                              <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
                            )}
                            {extra > 0 && (
                              <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded bg-[#0B2545]/90 text-[10px] font-semibold text-white">
                                +{extra} photos
                              </span>
                            )}
                          </div>
                          <div className="p-4 space-y-1">
                            <span className="text-[11px] font-semibold text-[#EF5A3F] capitalize">
                              {item.category} · {item.location}
                            </span>
                            <h4 className="font-display font-bold text-sm text-[#0B2545] line-clamp-1">
                              {item.title}
                            </h4>
                            <p className="text-xs text-[#4A5A70] line-clamp-2">{item.description}</p>
                          </div>
                        </div>
                        <div className="px-4 py-3 border-t border-[#EEE8DE] flex items-center justify-between text-xs">
                          <button
                            type="button"
                            onClick={() => handleEditPortfolio(item)}
                            className="inline-flex items-center gap-1 font-semibold text-[#0B2545] hover:text-[#EF5A3F] cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" /> Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeletePortfolio(item.id)}
                            className={`px-2.5 py-1 rounded text-xs font-semibold cursor-pointer ${
                              confirmDeleteId === item.id
                                ? 'bg-red-600 text-white'
                                : 'text-red-600 hover:bg-red-50'
                            }`}
                          >
                            {confirmDeleteId === item.id ? 'Confirm Delete' : 'Delete'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ============================================================= */}
            {/* TAB 4: INSIGHTS & ARTICLES                                    */}
            {/* ============================================================= */}
            {activeTab === 'news' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="font-display font-bold text-lg text-[#0B2545]">
                      Published News &amp; Insights Articles
                    </h3>
                    <p className="text-xs text-[#4A5A70]">
                      Publish articles with cover photography and optional multi-image galleries synced to Firestore.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingArticleId(null);
                      setArticleForm({
                        title: '',
                        category: 'Ed-Tech',
                        author: 'Editorial Desk',
                        date: new Date().toLocaleDateString('en-US', {
                          month: 'long',
                          day: 'numeric',
                          year: 'numeric'
                        }),
                        summary: '',
                        content: '',
                        imageUrl: '',
                        galleryImages: []
                      });
                      setIsArticleFormOpen(true);
                    }}
                    className="bg-[#C23B22] hover:bg-[#A32F1A] text-white font-semibold text-xs uppercase tracking-wider py-2.5 px-4 rounded-md transition-colors flex items-center gap-1.5 cursor-pointer self-start"
                  >
                    <Plus className="w-3.5 h-3.5" /> New Article
                  </button>
                </div>

                {isArticleFormOpen && (
                  <form
                    onSubmit={handleSaveArticle}
                    className="p-6 rounded-lg border border-[#E4DDD1] bg-white space-y-5 shadow-sm"
                  >
                    <div className="flex items-center justify-between border-b border-[#EEE8DE] pb-3">
                      <h4 className="font-display font-bold text-base text-[#0B2545]">
                        {editingArticleId ? 'Edit Article & Images' : 'Compose New Article'}
                      </h4>
                      <button
                        type="button"
                        onClick={() => setIsArticleFormOpen(false)}
                        className="text-xs text-[#4A5A70] hover:text-[#0B2545] cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4A5A70] mb-1">
                          Title *
                        </label>
                        <input
                          type="text"
                          value={articleForm.title || ''}
                          onChange={(e) => setArticleForm({ ...articleForm, title: e.target.value })}
                          maxLength={200}
                          className={inputClass}
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4A5A70] mb-1">
                          Category
                        </label>
                        <select
                          value={articleForm.category || 'Ed-Tech'}
                          onChange={(e) =>
                            setArticleForm({ ...articleForm, category: e.target.value as BlogArticle['category'] })
                          }
                          className={inputClass}
                        >
                          <option value="Ed-Tech">Ed-Tech</option>
                          <option value="Corporate Leadership">Corporate Leadership</option>
                          <option value="Cybersecurity">Cybersecurity</option>
                          <option value="Hospitality Tech">Hospitality Tech</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4A5A70] mb-1">
                          Author / Division
                        </label>
                        <input
                          type="text"
                          value={articleForm.author || ''}
                          onChange={(e) => setArticleForm({ ...articleForm, author: e.target.value })}
                          maxLength={120}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4A5A70] mb-1">
                          Publication Date
                        </label>
                        <input
                          type="text"
                          value={articleForm.date || ''}
                          onChange={(e) => setArticleForm({ ...articleForm, date: e.target.value })}
                          maxLength={60}
                          className={inputClass}
                        />
                      </div>
                    </div>

                    {/* Cover Image */}
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center p-4 rounded-md border border-[#E4DDD1] bg-[#FAF8F4]">
                      <div className="sm:col-span-3">
                        {articleForm.imageUrl ? (
                          <img
                            src={articleForm.imageUrl}
                            alt="Cover Preview"
                            className="w-full aspect-[16/10] rounded-md object-cover border border-[#D7CFC2]"
                          />
                        ) : (
                          <div className="w-full aspect-[16/10] rounded-md bg-[#EFE9DD] border border-[#D7CFC2] flex items-center justify-center text-xs text-[#4A5A70]">
                            No Cover
                          </div>
                        )}
                      </div>
                      <div className="sm:col-span-9 space-y-2.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-[#0B2545] hover:bg-[#13335C] text-white text-xs font-semibold cursor-pointer">
                            <Upload className="w-3.5 h-3.5 text-[#EF5A3F]" />
                            <span>{isUploadingImages ? 'Processing...' : 'Upload Cover Photo'}</span>
                            <input
                              type="file"
                              accept="image/jpeg,image/png,image/webp,image/gif"
                              onChange={handleArticleCoverUpload}
                              className="hidden"
                            />
                          </label>
                        </div>
                        <input
                          type="url"
                          value={articleForm.imageUrl?.startsWith('data:') ? '' : articleForm.imageUrl || ''}
                          onChange={(e) => setArticleForm({ ...articleForm, imageUrl: e.target.value })}
                          placeholder="Or paste an https:// cover image URL"
                          className="w-full text-xs rounded-md p-2 border border-[#D7CFC2] bg-white text-[#0B2545]"
                        />
                      </div>
                    </div>

                    {/* Article Gallery */}
                    <div className="p-4 rounded-md border border-[#E4DDD1] bg-[#FAF8F4] space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#0B2545]">
                          Article Photo Gallery ({articleForm.galleryImages?.length || 0}/25)
                        </span>
                        <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-[#0B2545] hover:bg-[#13335C] text-white text-xs font-semibold cursor-pointer">
                          <Images className="w-3.5 h-3.5 text-[#EF5A3F]" />
                          <span>Add Gallery Photos</span>
                          <input
                            type="file"
                            accept="image/jpeg,image/png,image/webp,image/gif"
                            multiple
                            onChange={handleArticleGalleryUpload}
                            className="hidden"
                          />
                        </label>
                      </div>
                      {articleForm.galleryImages && articleForm.galleryImages.length > 0 && (
                        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                          {articleForm.galleryImages.map((imgSrc, idx) => (
                            <div key={idx} className="relative aspect-[4/3] rounded overflow-hidden border border-[#D7CFC2]">
                              <img src={imgSrc} alt="" className="w-full h-full object-cover" />
                              <button
                                type="button"
                                onClick={() =>
                                  setArticleForm({
                                    ...articleForm,
                                    galleryImages: articleForm.galleryImages?.filter((_, i) => i !== idx)
                                  })
                                }
                                className="absolute top-1 right-1 p-1 rounded-full bg-black/75 text-white hover:bg-red-600 cursor-pointer"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4A5A70] mb-1">
                        Summary *
                      </label>
                      <textarea
                        rows={2}
                        value={articleForm.summary || ''}
                        onChange={(e) => setArticleForm({ ...articleForm, summary: e.target.value })}
                        maxLength={600}
                        className={inputClass}
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4A5A70] mb-1">
                        Body Text *
                      </label>
                      <textarea
                        rows={6}
                        value={articleForm.content || ''}
                        onChange={(e) => setArticleForm({ ...articleForm, content: e.target.value })}
                        maxLength={20000}
                        className={inputClass}
                        required
                      />
                    </div>

                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setIsArticleFormOpen(false)}
                        className="px-4 py-2 rounded-md border border-[#D7CFC2] text-xs font-semibold text-[#4A5A70] cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={isSaving}
                        className="bg-[#0B2545] hover:bg-[#07111F] disabled:opacity-50 text-white text-xs font-semibold px-5 py-2.5 rounded-md cursor-pointer"
                      >
                        {isSaving ? 'Publishing...' : 'Publish Article'}
                      </button>
                    </div>
                  </form>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {articles.map((art) => (
                    <div
                      key={art.id}
                      className="rounded-lg border border-[#E4DDD1] bg-white overflow-hidden flex flex-col justify-between"
                    >
                      <div>
                        <div className="aspect-[16/10] bg-[#EFE9DD] border-b border-[#E4DDD1] overflow-hidden">
                          {art.imageUrl && (
                            <img src={art.imageUrl} alt={art.title} className="w-full h-full object-cover" />
                          )}
                        </div>
                        <div className="p-4 space-y-1.5">
                          <span className="text-[11px] font-semibold text-[#EF5A3F]">
                            {art.category} · {art.date}
                          </span>
                          <h4 className="font-display font-bold text-sm text-[#0B2545] line-clamp-2">
                            {art.title}
                          </h4>
                          <p className="text-xs text-[#4A5A70] line-clamp-2">{art.summary}</p>
                        </div>
                      </div>
                      <div className="px-4 py-3 border-t border-[#EEE8DE] flex items-center justify-between text-xs">
                        <button
                          type="button"
                          onClick={() => handleEditArticle(art)}
                          className="inline-flex items-center gap-1 font-semibold text-[#0B2545] hover:text-[#EF5A3F] cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" /> Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteArticle(art.id)}
                          className={`px-2.5 py-1 rounded text-xs font-semibold cursor-pointer ${
                            confirmDeleteId === art.id
                              ? 'bg-red-600 text-white'
                              : 'text-red-600 hover:bg-red-50'
                          }`}
                        >
                          {confirmDeleteId === art.id ? 'Confirm Delete' : 'Delete'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ============================================================= */}
            {/* TAB 6: APPROVED ADMIN ACCESS ALLOWLIST                        */}
            {/* ============================================================= */}
            {activeTab === 'access' && (
              <div className="space-y-6 max-w-3xl">
                <div>
                  <h3 className="font-display font-semibold text-lg text-[#0B2545]">
                    Approved Administrator Accounts
                  </h3>
                  <p className="text-xs text-[#4A5A70] leading-relaxed">
                    Only verified accounts listed here can sign into /admin, read consultation leads, or edit live website photos and content. All three core CISL accounts work with both Google Sign-In and Firebase Email/Password authentication.
                  </p>
                </div>

                <form
                  onSubmit={handleAddApprovedAdmin}
                  className="p-5 rounded-lg border border-[#E4DDD1] bg-white space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#0B2545] mb-1">
                        Administrator Email Address *
                      </label>
                      <input
                        type="email"
                        value={newAdminEmail}
                        onChange={(e) => setNewAdminEmail(e.target.value)}
                        placeholder="colleague@cisl.africa or gmail.com"
                        maxLength={254}
                        className={inputClass}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0B2545] mb-1">
                        Staff Name / Role Label
                      </label>
                      <input
                        type="text"
                        value={newAdminLabel}
                        onChange={(e) => setNewAdminLabel(e.target.value)}
                        placeholder="e.g. Operations Manager"
                        maxLength={100}
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    disabled={isSaving}
                    className="bg-[#0B2545] hover:bg-[#07111F] disabled:opacity-50 text-white text-xs font-semibold px-5 py-2.5 rounded-md inline-flex items-center gap-2 cursor-pointer"
                  >
                    <UserPlus className="w-4 h-4 text-[#EF5A3F]" />
                    <span>Approve Admin Email</span>
                  </button>
                </form>

                <div className="space-y-3">
                  {/* Built-in Core CISL Admin Accounts */}
                  {BOOTSTRAPPED_ADMIN_EMAILS.map((coreEmail) => (
                    <div
                      key={coreEmail}
                      className="p-4 rounded-lg border border-[#087A55]/30 bg-white flex items-center justify-between gap-4"
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#0B2545]">{coreEmail}</p>
                        <p className="text-xs text-[#087A55] font-medium">
                          Core CISL Administrator (Protected in security rules)
                        </p>
                      </div>
                      <span className="text-xs font-semibold text-[#087A55]">
                        Core Admin
                      </span>
                    </div>
                  ))}

                  {approvedAdmins
                    .filter((a) => !isBootstrappedAdminEmail(a.email))
                    .map((admin) => (
                      <div
                        key={admin.email}
                        className="p-4 rounded-lg border border-[#E4DDD1] bg-white flex items-center justify-between gap-4"
                      >
                        <div>
                          <p className="text-sm font-semibold text-[#0B2545]">{admin.email}</p>
                          <p className="text-xs text-[#4A5A70]">
                            {admin.label} · Added by {admin.addedBy}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveApprovedAdmin(admin.email)}
                          className={`px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer ${
                            confirmDeleteId === `adm_${admin.email}`
                              ? 'bg-red-600 text-white'
                              : 'border border-[#E4DDD1] text-red-600 hover:bg-red-50'
                          }`}
                        >
                          {confirmDeleteId === `adm_${admin.email}` ? 'Confirm Revoke' : 'Revoke'}
                        </button>
                      </div>
                    ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
