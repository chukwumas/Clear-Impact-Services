/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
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
  ArrowRight,
  LogOut,
  Users,
  Upload,
  Images,
  X
} from 'lucide-react';
import { InquirySubmission, BlogArticle, GalleryItem, TeamMember, PageId } from '../types';
import { EDITORIAL_MEDIA } from '../data';
import {
  getStoredArticles,
  saveStoredArticles,
  getStoredPortfolio,
  saveStoredPortfolio,
  getStoredTeamMembers,
  saveStoredTeamMembers,
  resetContentToDefault
} from '../utils/contentStore';
import { compressImageFile, compressImageFiles } from '../utils/imageUpload';

type AdminTab = 'news' | 'portfolio' | 'team' | 'inquiries';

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
  const [activeTab, setActiveTab] = useState<AdminTab>('team');
  const [passcode, setPasscode] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authError, setAuthError] = useState('');

  // Content states
  const [articles, setArticles] = useState<BlogArticle[]>([]);
  const [portfolio, setPortfolio] = useState<GalleryItem[]>([]);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [inquiries, setInquiries] = useState<InquirySubmission[]>([]);
  const [inquiryFilter, setInquiryFilter] = useState<'All' | 'New' | 'Contacted' | 'Closed'>('All');

  // Article form state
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

  // Portfolio form state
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

  // Bulk gallery uploader state
  const [isBulkGalleryOpen, setIsBulkGalleryOpen] = useState(false);
  const [bulkQueue, setBulkQueue] = useState<BulkGalleryDraft[]>([]);
  const [bulkCategory, setBulkCategory] = useState<GalleryItem['category']>('school');
  const [bulkLocation, setBulkLocation] = useState('Port Harcourt, Rivers State');
  const [bulkMode, setBulkMode] = useState<'individual' | 'album'>('individual');
  const [bulkAlbumTitle, setBulkAlbumTitle] = useState('');
  const [bulkAlbumDescription, setBulkAlbumDescription] = useState('');
  const [isUploadingImages, setIsUploadingImages] = useState(false);

  // Inline delete confirmation state (avoids browser confirm() inside iframe)
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Team member form state
  const [editingMemberId, setEditingMemberId] = useState<string | null>(null);
  const [memberForm, setMemberForm] = useState<Partial<TeamMember>>({
    name: '',
    department: '',
    role: '',
    bio: '',
    imageUrl: '',
    tier: 'team'
  });
  const [isMemberFormOpen, setIsMemberFormOpen] = useState(false);

  // Copy indicator
  const [copiedNotice, setCopiedNotice] = useState(false);
  const [formNotice, setFormNotice] = useState<{ type: 'error' | 'success'; message: string } | null>(null);

  const AUDIT_PASSCODE = 'clearimpact2026';
  const ALT_PASSCODE = 'cisl-admin-2026';

  useEffect(() => {
    setArticles(getStoredArticles());
    setPortfolio(getStoredPortfolio());
    setTeamMembers(getStoredTeamMembers());

    const storedInquiries = localStorage.getItem('clear_impact_inquiries');
    if (storedInquiries) {
      try {
        setInquiries(JSON.parse(storedInquiries));
      } catch {
        setInquiries([]);
      }
    }
  }, []);

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = passcode.trim().toLowerCase();
    if (clean === AUDIT_PASSCODE || clean === ALT_PASSCODE) {
      setIsAuthenticated(true);
      setAuthError('');
    } else {
      setAuthError('Authentication failed: Invalid administrator passcode credentials.');
    }
  };

  const handleArticleCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploadingImages(true);
    try {
      const processed = await compressImageFile(file, 1000, 0.8);
      setArticleForm((prev) => ({ ...prev, imageUrl: processed.dataUrl }));
      setFormNotice({ type: 'success', message: 'Article cover image uploaded and ready to save.' });
    } catch {
      setFormNotice({ type: 'error', message: 'Could not process the selected cover image.' });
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
      const processed = await compressImageFiles(files, 900, 0.78);
      setArticleForm((prev) => ({
        ...prev,
        galleryImages: [...(prev.galleryImages || []), ...processed.map((p) => p.dataUrl)]
      }));
      setFormNotice({ type: 'success', message: `Added ${processed.length} image(s) to the article gallery.` });
    } catch {
      setFormNotice({ type: 'error', message: 'Could not process one or more selected gallery images.' });
    } finally {
      setIsUploadingImages(false);
      e.target.value = '';
    }
  };

  const handleSaveArticle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!articleForm.title || !articleForm.summary || !articleForm.content) {
      setFormNotice({ type: 'error', message: 'Please complete all required fields.' });
      return;
    }

    let updated: BlogArticle[];
    if (editingArticleId) {
      updated = articles.map((a) =>
        a.id === editingArticleId
          ? ({
              ...a,
              ...articleForm,
              imageUrl: articleForm.imageUrl || a.imageUrl || EDITORIAL_MEDIA.corporateAdvisory
            } as BlogArticle)
          : a
      );
    } else {
      const newArticle: BlogArticle = {
        id: 'art_' + Date.now(),
        title: articleForm.title || 'Untitled Article',
        category: (articleForm.category as BlogArticle['category']) || 'Ed-Tech',
        author: articleForm.author || 'Editorial Team',
        date:
          articleForm.date ||
          new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
        summary: articleForm.summary || '',
        content: articleForm.content || '',
        imageUrl: articleForm.imageUrl || EDITORIAL_MEDIA.corporateAdvisory,
        galleryImages: articleForm.galleryImages || []
      };
      updated = [newArticle, ...articles];
    }

    if (!saveStoredArticles(updated)) {
      setFormNotice({
        type: 'error',
        message: 'Browser storage is full. Please remove unused photos or click Export JSON to save a backup.'
      });
      return;
    }
    setArticles(updated);
    setIsArticleFormOpen(false);
    setEditingArticleId(null);
    setFormNotice({ type: 'success', message: 'Article saved and published live!' });
    setTimeout(() => setFormNotice(null), 3000);
  };

  const handleEditArticle = (art: BlogArticle) => {
    setEditingArticleId(art.id);
    setArticleForm({ ...art, galleryImages: art.galleryImages || [] });
    setIsArticleFormOpen(true);
    setFormNotice(null);
  };

  const handleDeleteArticle = (id: string) => {
    if (confirmDeleteId !== id) {
      setConfirmDeleteId(id);
      return;
    }
    const updated = articles.filter((a) => a.id !== id);
    setArticles(updated);
    saveStoredArticles(updated);
    setConfirmDeleteId(null);
    setFormNotice({ type: 'success', message: 'Article removed.' });
    setTimeout(() => setFormNotice(null), 3000);
  };

  const handlePortfolioCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploadingImages(true);
    try {
      const processed = await compressImageFile(file, 1000, 0.8);
      setPortfolioForm((prev) => ({ ...prev, imageUrl: processed.dataUrl }));
      setFormNotice({ type: 'success', message: 'Project cover image uploaded and ready to save.' });
    } catch {
      setFormNotice({ type: 'error', message: 'Could not process the selected cover image.' });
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
      const processed = await compressImageFiles(files, 900, 0.78);
      setPortfolioForm((prev) => ({
        ...prev,
        galleryImages: [...(prev.galleryImages || []), ...processed.map((p) => p.dataUrl)]
      }));
      setFormNotice({ type: 'success', message: `Added ${processed.length} photo(s) to this project album.` });
    } catch {
      setFormNotice({ type: 'error', message: 'Could not process selected album photos.' });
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
      const processed = await compressImageFiles(files, 900, 0.78);
      const drafts: BulkGalleryDraft[] = processed.map((p, idx) => ({
        id: `draft_${Date.now()}_${idx}`,
        dataUrl: p.dataUrl,
        title: bulkAlbumTitle.trim() ? `${bulkAlbumTitle.trim()} (${bulkQueue.length + idx + 1})` : p.fileName,
        description: bulkAlbumDescription.trim() || `Project gallery photograph documented in ${bulkLocation}.`,
        category: bulkCategory,
        location: bulkLocation.trim() || 'Port Harcourt, Rivers State'
      }));
      setBulkQueue((prev) => [...prev, ...drafts]);
      setFormNotice({
        type: 'success',
        message: `${processed.length} photo(s) queued. Add or customize titles and descriptions below.`
      });
    } catch {
      setFormNotice({ type: 'error', message: 'Could not process one or more selected images.' });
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
    setFormNotice({ type: 'success', message: 'Applied shared defaults to all queued photos.' });
    setTimeout(() => setFormNotice(null), 2500);
  };

  const handlePublishBulkGallery = (e: React.FormEvent) => {
    e.preventDefault();
    if (bulkQueue.length === 0) {
      setFormNotice({ type: 'error', message: 'Please choose at least one image to upload.' });
      return;
    }

    let updated: GalleryItem[];
    if (bulkMode === 'album') {
      const albumItem: GalleryItem = {
        id: 'port_album_' + Date.now(),
        title: bulkAlbumTitle.trim() || `${bulkCategory.toUpperCase()} Photo Gallery (${bulkQueue.length} Photos)`,
        category: bulkCategory,
        location: bulkLocation.trim() || 'Port Harcourt, Rivers State',
        description:
          bulkAlbumDescription.trim() ||
          `Curated photo gallery featuring ${bulkQueue.length} documented photos from ${bulkLocation}.`,
        imageUrl: bulkQueue[0].dataUrl,
        galleryImages: bulkQueue.slice(1).map((img) => img.dataUrl)
      };
      updated = [albumItem, ...portfolio];
    } else {
      const timestamp = Date.now();
      const newItems: GalleryItem[] = bulkQueue.map((img, idx) => ({
        id: `port_${timestamp}_${idx}`,
        title: img.title.trim() || `Gallery Photo ${idx + 1}`,
        category: img.category,
        location: img.location.trim() || 'Port Harcourt, Rivers State',
        description: img.description.trim() || `Project gallery photograph documented in ${img.location}.`,
        imageUrl: img.dataUrl,
        galleryImages: []
      }));
      updated = [...newItems, ...portfolio];
    }

    if (!saveStoredPortfolio(updated)) {
      setFormNotice({
        type: 'error',
        message:
          'Gallery exceeds browser local storage capacity (~5 MB). Try uploading fewer photos per batch or exporting JSON first.'
      });
      return;
    }

    setPortfolio(updated);
    setBulkQueue([]);
    setBulkAlbumTitle('');
    setBulkAlbumDescription('');
    setIsBulkGalleryOpen(false);
    setFormNotice({
      type: 'success',
      message:
        bulkMode === 'album'
          ? `Published photo album with ${bulkQueue.length} images!`
          : `Published ${bulkQueue.length} gallery cards to Media Portfolio!`
    });
    setTimeout(() => setFormNotice(null), 4000);
  };

  const handleSavePortfolio = (e: React.FormEvent) => {
    e.preventDefault();
    if (!portfolioForm.title || !portfolioForm.description) {
      setFormNotice({ type: 'error', message: 'Please complete title and description.' });
      return;
    }

    let updated: GalleryItem[];
    if (editingPortfolioId) {
      updated = portfolio.map((p) =>
        p.id === editingPortfolioId
          ? ({
              ...p,
              ...portfolioForm,
              imageUrl: portfolioForm.imageUrl || p.imageUrl || EDITORIAL_MEDIA.hospitalityLock
            } as GalleryItem)
          : p
      );
    } else {
      const newItem: GalleryItem = {
        id: 'port_' + Date.now(),
        title: portfolioForm.title || 'Untitled Project',
        category: (portfolioForm.category as GalleryItem['category']) || 'school',
        location: portfolioForm.location || 'Port Harcourt, Rivers State',
        description: portfolioForm.description || '',
        imageUrl: portfolioForm.imageUrl || EDITORIAL_MEDIA.educationCbt,
        galleryImages: portfolioForm.galleryImages || []
      };
      updated = [newItem, ...portfolio];
    }

    if (!saveStoredPortfolio(updated)) {
      setFormNotice({
        type: 'error',
        message: 'Browser storage is full. Please remove unused items or export JSON first.'
      });
      return;
    }
    setPortfolio(updated);
    setIsPortfolioFormOpen(false);
    setEditingPortfolioId(null);
    setFormNotice({ type: 'success', message: 'Portfolio item saved!' });
    setTimeout(() => setFormNotice(null), 3000);
  };

  const handleEditPortfolio = (item: GalleryItem) => {
    setEditingPortfolioId(item.id);
    setPortfolioForm({ ...item, galleryImages: item.galleryImages || [] });
    setIsPortfolioFormOpen(true);
    setIsBulkGalleryOpen(false);
    setFormNotice(null);
  };

  const handleDeletePortfolio = (id: string) => {
    if (confirmDeleteId !== id) {
      setConfirmDeleteId(id);
      return;
    }
    const updated = portfolio.filter((p) => p.id !== id);
    setPortfolio(updated);
    saveStoredPortfolio(updated);
    setConfirmDeleteId(null);
    setFormNotice({ type: 'success', message: 'Portfolio item deleted.' });
    setTimeout(() => setFormNotice(null), 3000);
  };

  const handleUpdateInquiryStatus = (id: string, newStatus: 'New' | 'Contacted' | 'Closed') => {
    const updated = inquiries.map((inq) => (inq.id === id ? { ...inq, status: newStatus } : inq));
    setInquiries(updated);
    localStorage.setItem('clear_impact_inquiries', JSON.stringify(updated));
  };

  const handleDeleteInquiry = (id: string) => {
    if (confirmDeleteId !== id) {
      setConfirmDeleteId(id);
      return;
    }
    const updated = inquiries.filter((i) => i.id !== id);
    setInquiries(updated);
    localStorage.setItem('clear_impact_inquiries', JSON.stringify(updated));
    setConfirmDeleteId(null);
  };

  const handleTeamPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const maxDim = 560;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
          setMemberForm((prev) => ({ ...prev, imageUrl: dataUrl }));
          setFormNotice({ type: 'success', message: 'Portrait image uploaded and ready to save.' });
        }
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleSaveMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!memberForm.name?.trim() || !memberForm.department?.trim() || !memberForm.bio?.trim()) {
      setFormNotice({ type: 'error', message: 'Please enter name, department/title, and bio.' });
      return;
    }

    let updated: TeamMember[];
    if (editingMemberId) {
      updated = teamMembers.map((m) =>
        m.id === editingMemberId ? ({ ...m, ...memberForm } as TeamMember) : m
      );
    } else {
      const newMember: TeamMember = {
        id: 'team_' + Date.now(),
        name: memberForm.name.trim(),
        department: memberForm.department.trim(),
        role: memberForm.role?.trim() || 'Specialist',
        bio: memberForm.bio.trim(),
        imageUrl: memberForm.imageUrl || '',
        tier: memberForm.tier || 'team'
      };
      updated = [...teamMembers, newMember];
    }

    setTeamMembers(updated);
    saveStoredTeamMembers(updated);
    setIsMemberFormOpen(false);
    setEditingMemberId(null);
    setFormNotice({ type: 'success', message: 'Team member profile saved live!' });
    setTimeout(() => setFormNotice(null), 3000);
  };

  const handleEditMember = (member: TeamMember) => {
    setEditingMemberId(member.id);
    setMemberForm(member);
    setIsMemberFormOpen(true);
    setFormNotice(null);
  };

  const handleDeleteMember = (id: string) => {
    if (confirmDeleteId !== id) {
      setConfirmDeleteId(id);
      return;
    }
    const updated = teamMembers.filter((m) => m.id !== id);
    setTeamMembers(updated);
    saveStoredTeamMembers(updated);
    setConfirmDeleteId(null);
    setFormNotice({ type: 'success', message: 'Team member removed.' });
    setTimeout(() => setFormNotice(null), 3000);
  };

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
    a.download = `cisl-data-export-${new Date().toISOString().slice(0, 10)}.json`;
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

  const handleResetDefaults = () => {
    resetContentToDefault();
    setArticles(getStoredArticles());
    setPortfolio(getStoredPortfolio());
    setTeamMembers(getStoredTeamMembers());
    setFormNotice({ type: 'success', message: 'Content baseline restored.' });
    setTimeout(() => setFormNotice(null), 3000);
  };

  const filteredInquiries =
    inquiryFilter === 'All' ? inquiries : inquiries.filter((i) => i.status === inquiryFilter);

  const inputClass =
    'w-full text-xs rounded-md px-3 py-2.5 border border-[#D7CFC2] bg-[#FAF8F4] text-[#0B2545] placeholder-[#6B7A8E] focus:border-[#0B2545] outline-none';

  return (
    <div className="animate-fade-in font-sans text-[#0B2545] bg-[#FAF8F4] min-h-screen">
      {/* Purposeful Navy Header Band */}
      <section className="bg-[#0B2545] text-white py-12 sm:py-14 border-b border-[#183862]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-2">
          <span className="font-mono text-xs uppercase tracking-widest text-[#EF5A3F] block">
            Internal Content Management &amp; Leads Desk
          </span>
          <h1 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
            CISL Africa Admin Portal
          </h1>
          <p className="text-sm text-slate-300 max-w-2xl">
            Manage Executive Directorate and team portraits, batch-upload project gallery albums, publish insights articles, and review submitted consultation enquiries.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 text-left">
        {/* Passcode Authentication Gate */}
        {!isAuthenticated ? (
          <div className="max-w-md mx-auto my-6 p-8 sm:p-10 rounded-lg border border-[#E4DDD1] bg-white shadow-sm space-y-6">
            <div className="w-12 h-12 rounded-md bg-[#0B2545] text-[#EF5A3F] flex items-center justify-center mx-auto">
              <Lock className="w-6 h-6" />
            </div>

            <div className="text-center space-y-1.5">
              <h2 className="font-display text-2xl font-bold text-[#0B2545]">
                CISL Africa Content Desk
              </h2>
              <p className="text-xs text-[#4A5A70] leading-relaxed">
                Authorized administrator passcode required to manage team profiles, gallery albums, published articles, and consultation leads.
              </p>
            </div>

            <form onSubmit={handleAuth} className="space-y-4">
              {authError && (
                <div className="p-3 rounded-md bg-red-50 border border-red-200 text-xs text-red-700 font-semibold">
                  {authError}
                </div>
              )}

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4A5A70] mb-1.5">
                  Administrator Passcode Key
                </label>
                <input
                  type="password"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="Enter administrator passcode"
                  className={inputClass}
                  autoFocus
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#EF5A3F] hover:bg-[#D9482E] text-white font-semibold text-xs uppercase tracking-wider py-3.5 rounded-md transition-colors cursor-pointer"
              >
                Unlock Administrator Portal
              </button>
            </form>
          </div>
        ) : (
          /* Authenticated Dashboard */
          <div className="space-y-8 animate-fade-in">
            {/* Top Bar with export and logout */}
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-6 rounded-lg border border-[#E4DDD1] bg-white">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#087A55]">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Authenticated Session Active</span>
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#0B2545] tracking-tight">
                  Content Management &amp; Leads Desk
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs">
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
                  onClick={() => setIsAuthenticated(false)}
                  className="p-2 rounded-md border border-[#E4DDD1] text-[#4A5A70] hover:text-red-600 hover:border-red-200 hover:bg-red-50 transition-colors cursor-pointer"
                  title="Lock Session"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Segmented Tabs */}
            <div className="flex flex-wrap gap-2 p-1.5 rounded-lg bg-[#EFE9DD] border border-[#E4DDD1] max-w-4xl">
              {[
                { id: 'team', label: `Team Directory (${teamMembers.length})`, icon: <Users className="w-4 h-4" /> },
                {
                  id: 'portfolio',
                  label: `Gallery Management (${portfolio.length})`,
                  icon: <ImageIcon className="w-4 h-4" />
                },
                { id: 'news', label: `News Articles (${articles.length})`, icon: <Newspaper className="w-4 h-4" /> },
                { id: 'inquiries', label: `Consultation Leads (${inquiries.length})`, icon: <Mail className="w-4 h-4" /> }
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as AdminTab)}
                  className={`px-4 py-2 rounded-md text-xs font-semibold tracking-wide transition-colors flex items-center gap-2 cursor-pointer ${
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

            {/* TAB 1: NEWS MANAGER */}
            {activeTab === 'news' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="font-display font-bold text-lg text-[#0B2545]">
                      Published News &amp; Insights Articles
                    </h3>
                    <p className="text-xs text-[#4A5A70]">
                      Upload a cover image and attach an entire photo gallery to any article.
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
                    className="bg-[#EF5A3F] hover:bg-[#D9482E] text-white font-semibold text-xs uppercase tracking-wider py-2.5 px-4 rounded-md transition-colors flex items-center gap-1.5 cursor-pointer self-start"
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
                          value={articleForm.title}
                          onChange={(e) => setArticleForm({ ...articleForm, title: e.target.value })}
                          placeholder="e.g. Smart Hotel Automation Rollout in Rivers State"
                          className={inputClass}
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4A5A70] mb-1">
                          Category
                        </label>
                        <select
                          value={articleForm.category}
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
                          value={articleForm.author}
                          onChange={(e) => setArticleForm({ ...articleForm, author: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4A5A70] mb-1">
                          Publication Date
                        </label>
                        <input
                          type="text"
                          value={articleForm.date}
                          onChange={(e) => setArticleForm({ ...articleForm, date: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                    </div>

                    {/* Article Cover Image Upload */}
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center p-4 rounded-md border border-[#E4DDD1] bg-[#FAF8F4]">
                      <div className="sm:col-span-3 flex items-center justify-center">
                        {articleForm.imageUrl ? (
                          <img
                            src={articleForm.imageUrl}
                            alt="Cover Preview"
                            className="w-full aspect-[16/10] rounded-md object-cover border border-[#D7CFC2]"
                          />
                        ) : (
                          <div className="w-full aspect-[16/10] rounded-md bg-[#EFE9DD] border border-[#D7CFC2] flex items-center justify-center text-xs text-[#4A5A70] text-center p-2">
                            No Cover Image
                          </div>
                        )}
                      </div>

                      <div className="sm:col-span-9 space-y-2.5">
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#0B2545]">
                          Article Cover Image (JPG / PNG / WebP)
                        </label>
                        <div className="flex flex-wrap items-center gap-2">
                          <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-[#0B2545] hover:bg-[#13335C] text-white text-xs font-semibold cursor-pointer">
                            <Upload className="w-3.5 h-3.5 text-[#EF5A3F]" />
                            <span>{isUploadingImages ? 'Processing...' : 'Upload Cover Photo'}</span>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={handleArticleCoverUpload}
                              className="hidden"
                            />
                          </label>
                          {articleForm.imageUrl && (
                            <button
                              type="button"
                              onClick={() => setArticleForm({ ...articleForm, imageUrl: '' })}
                              className="text-xs text-red-600 hover:underline px-2 py-1 cursor-pointer"
                            >
                              Remove Cover
                            </button>
                          )}
                        </div>
                        <input
                          type="url"
                          value={articleForm.imageUrl?.startsWith('data:') ? '' : articleForm.imageUrl || ''}
                          onChange={(e) => setArticleForm({ ...articleForm, imageUrl: e.target.value })}
                          placeholder="Or paste an external image URL (https://...)"
                          className="w-full text-xs rounded-md p-2 border border-[#D7CFC2] bg-white text-[#0B2545] placeholder-[#6B7A8E]"
                        />
                      </div>
                    </div>

                    {/* Article Multi-Image Gallery Upload */}
                    <div className="p-4 rounded-md border border-[#E4DDD1] bg-[#FAF8F4] space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <span className="block text-[11px] font-bold uppercase tracking-wider text-[#0B2545]">
                            Article Photo Gallery (Optional — Upload Multiple Photos)
                          </span>
                          <span className="text-[11px] text-[#4A5A70]">
                            Select multiple images at once to display a full gallery inside the article.
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-[#0B2545] hover:bg-[#13335C] text-white text-xs font-semibold cursor-pointer">
                            <Images className="w-3.5 h-3.5 text-[#EF5A3F]" />
                            <span>Add Gallery Photos (Multi-Select)</span>
                            <input
                              type="file"
                              accept="image/*"
                              multiple
                              onChange={handleArticleGalleryUpload}
                              className="hidden"
                            />
                          </label>
                          {articleForm.galleryImages && articleForm.galleryImages.length > 0 && (
                            <button
                              type="button"
                              onClick={() => setArticleForm({ ...articleForm, galleryImages: [] })}
                              className="text-xs text-red-600 hover:underline px-2 py-1 cursor-pointer"
                            >
                              Clear ({articleForm.galleryImages.length})
                            </button>
                          )}
                        </div>
                      </div>

                      {articleForm.galleryImages && articleForm.galleryImages.length > 0 && (
                        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 pt-2">
                          {articleForm.galleryImages.map((imgSrc, idx) => (
                            <div
                              key={idx}
                              className="relative aspect-[4/3] rounded-md overflow-hidden border border-[#D7CFC2] group"
                            >
                              <img src={imgSrc} alt={`Gallery ${idx + 1}`} className="w-full h-full object-cover" />
                              <button
                                type="button"
                                onClick={() =>
                                  setArticleForm({
                                    ...articleForm,
                                    galleryImages: articleForm.galleryImages?.filter((_, i) => i !== idx)
                                  })
                                }
                                className="absolute top-1 right-1 p-1 rounded-full bg-black/75 text-white hover:bg-red-600 cursor-pointer"
                                title="Remove photo"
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
                        value={articleForm.summary}
                        onChange={(e) => setArticleForm({ ...articleForm, summary: e.target.value })}
                        className={inputClass}
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4A5A70] mb-1">
                        Body Text *
                      </label>
                      <textarea
                        rows={5}
                        value={articleForm.content}
                        onChange={(e) => setArticleForm({ ...articleForm, content: e.target.value })}
                        className={inputClass}
                        required
                      />
                    </div>

                    <div className="flex justify-end gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setIsArticleFormOpen(false)}
                        className="px-4 py-2 text-xs text-[#4A5A70] hover:text-[#0B2545] rounded-md cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={isUploadingImages}
                        className="px-5 py-2 bg-[#EF5A3F] hover:bg-[#D9482E] disabled:opacity-50 text-white font-semibold text-xs uppercase tracking-wider rounded-md cursor-pointer"
                      >
                        Save &amp; Publish
                      </button>
                    </div>
                  </form>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {articles.map((art) => (
                    <div
                      key={art.id}
                      className="rounded-lg border border-[#E4DDD1] bg-white flex flex-col justify-between overflow-hidden"
                    >
                      {art.imageUrl && (
                        <div className="aspect-[16/9] bg-[#EFE9DD] relative overflow-hidden border-b border-[#E4DDD1]">
                          <img src={art.imageUrl} alt={art.title} className="w-full h-full object-cover" />
                          {art.galleryImages && art.galleryImages.length > 0 && (
                            <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded bg-[#0B2545]/85 text-[10px] font-semibold text-white flex items-center gap-1">
                              <Images className="w-3 h-3 text-[#EF5A3F]" /> +{art.galleryImages.length}
                            </span>
                          )}
                        </div>
                      )}
                      <div className="p-5 space-y-2 flex-grow">
                        <span className="font-mono text-[10px] font-bold uppercase text-[#EF5A3F]">
                          {art.category}
                        </span>
                        <h4 className="font-display font-bold text-sm text-[#0B2545] line-clamp-2">
                          {art.title}
                        </h4>
                        <p className="text-xs text-[#4A5A70] line-clamp-2">{art.summary}</p>
                      </div>

                      <div className="px-5 py-3 border-t border-[#EEE8DE] flex items-center justify-between text-xs text-[#4A5A70]">
                        <span>{art.date}</span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleEditArticle(art)}
                            className="px-2.5 py-1 rounded bg-[#FAF8F4] border border-[#D7CFC2] hover:bg-[#0B2545] hover:text-white hover:border-[#0B2545] text-[#0B2545] text-[11px] font-semibold cursor-pointer flex items-center gap-1 transition-colors"
                          >
                            <Edit3 className="w-3.5 h-3.5" /> Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteArticle(art.id)}
                            className={`p-1 rounded cursor-pointer ${
                              confirmDeleteId === art.id
                                ? 'bg-red-600 text-white px-2 text-[11px] font-semibold'
                                : 'text-[#4A5A70] hover:text-red-600'
                            }`}
                          >
                            {confirmDeleteId === art.id ? 'Confirm?' : <Trash2 className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 2: GALLERY MANAGEMENT */}
            {activeTab === 'portfolio' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="font-display font-bold text-lg text-[#0B2545]">
                      Gallery Management &amp; Media Portfolio
                    </h3>
                    <p className="text-xs text-[#4A5A70]">
                      Upload multiple images at once, add custom titles and descriptions per photo, and publish live to the Gallery view.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {setActivePage && (
                      <button
                        type="button"
                        onClick={() => setActivePage('gallery')}
                        className="bg-white hover:bg-[#EFE9DD] border border-[#D7CFC2] text-[#0B2545] font-semibold text-xs py-2.5 px-3.5 rounded-md transition-colors flex items-center gap-1.5 cursor-pointer"
                      >
                        <span>View Gallery Page</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setIsBulkGalleryOpen(!isBulkGalleryOpen);
                        setIsPortfolioFormOpen(false);
                      }}
                      className="bg-[#0B2545] hover:bg-[#13335C] text-white font-semibold text-xs uppercase tracking-wider py-2.5 px-4 rounded-md transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <Images className="w-3.5 h-3.5 text-[#EF5A3F]" /> Upload Multiple Images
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
                      className="bg-[#EF5A3F] hover:bg-[#D9482E] text-white font-semibold text-xs uppercase tracking-wider py-2.5 px-4 rounded-md transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add Single Project / Album
                    </button>
                  </div>
                </div>

                {/* BULK GALLERY UPLOADER PANEL */}
                {isBulkGalleryOpen && (
                  <form
                    onSubmit={handlePublishBulkGallery}
                    className="p-6 rounded-lg border border-[#E4DDD1] bg-white space-y-5 shadow-sm"
                  >
                    <div className="flex items-center justify-between border-b border-[#EEE8DE] pb-3">
                      <div>
                        <h4 className="font-display font-bold text-base text-[#0B2545]">
                          Batch Upload Multiple Gallery Photos
                        </h4>
                        <p className="text-xs text-[#4A5A70]">
                          Select multiple photos at once, then add or edit individual titles and descriptions before publishing.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setIsBulkGalleryOpen(false)}
                        className="text-xs text-[#4A5A70] hover:text-[#0B2545] cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4A5A70] mb-1">
                          Upload Mode
                        </label>
                        <select
                          value={bulkMode}
                          onChange={(e) => setBulkMode(e.target.value as 'individual' | 'album')}
                          className={inputClass}
                        >
                          <option value="individual">Separate Gallery Cards (Edit Title &amp; Desc Per Photo)</option>
                          <option value="album">Single Multi-Photo Album (1 Card, Many Photos)</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4A5A70] mb-1">
                          Default Category
                        </label>
                        <select
                          value={bulkCategory}
                          onChange={(e) => setBulkCategory(e.target.value as GalleryItem['category'])}
                          className={inputClass}
                        >
                          <option value="school">School &amp; STEM</option>
                          <option value="training">Corporate Training</option>
                          <option value="youth">Youth &amp; Talent</option>
                          <option value="hospitality">Hospitality &amp; Smart Locks</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4A5A70] mb-1">
                          Default Location
                        </label>
                        <input
                          type="text"
                          value={bulkLocation}
                          onChange={(e) => setBulkLocation(e.target.value)}
                          placeholder="e.g. Port Harcourt, Rivers State"
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
                      <div className="sm:col-span-4">
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4A5A70] mb-1">
                          {bulkMode === 'album' ? 'Album Title *' : 'Shared Title Prefix (Optional)'}
                        </label>
                        <input
                          type="text"
                          value={bulkAlbumTitle}
                          onChange={(e) => setBulkAlbumTitle(e.target.value)}
                          placeholder={
                            bulkMode === 'album' ? 'e.g. Port Harcourt Hotel Lock Installation' : 'e.g. Executive Cohort 2026'
                          }
                          className={inputClass}
                          required={bulkMode === 'album'}
                        />
                      </div>
                      <div className="sm:col-span-5">
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4A5A70] mb-1">
                          Shared Description
                        </label>
                        <input
                          type="text"
                          value={bulkAlbumDescription}
                          onChange={(e) => setBulkAlbumDescription(e.target.value)}
                          placeholder="Optional default description for uploaded photos..."
                          className={inputClass}
                        />
                      </div>
                      <div className="sm:col-span-3">
                        <button
                          type="button"
                          onClick={handleApplySharedBulkDefaults}
                          disabled={bulkQueue.length === 0}
                          className="w-full px-3 py-2.5 rounded-md bg-[#EFE9DD] hover:bg-[#E4DDD1] disabled:opacity-40 text-xs font-semibold text-[#0B2545] border border-[#D7CFC2] cursor-pointer"
                        >
                          Apply Defaults to All
                        </button>
                      </div>
                    </div>

                    <div className="p-5 rounded-lg border-2 border-dashed border-[#D7CFC2] bg-[#FAF8F4] text-center space-y-4">
                      <label className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#EF5A3F] hover:bg-[#D9482E] text-white text-xs font-semibold uppercase tracking-wider cursor-pointer">
                        <Upload className="w-4 h-4" />
                        <span>{isUploadingImages ? 'Processing Photos...' : 'Select Multiple Photos From Device'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          onChange={handleBulkFilesSelect}
                          className="hidden"
                        />
                      </label>
                      <p className="text-xs text-[#4A5A70]">
                        Select as many photos as needed at once. Customize each image&apos;s title and description below before publishing.
                      </p>

                      {bulkQueue.length > 0 && (
                        <div className="pt-3 space-y-3 text-left">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-semibold text-[#087A55]">
                              {bulkQueue.length} photo(s) ready to publish
                            </span>
                            <button
                              type="button"
                              onClick={() => setBulkQueue([])}
                              className="text-red-600 hover:underline cursor-pointer"
                            >
                              Clear Queue
                            </button>
                          </div>

                          {bulkMode === 'individual' ? (
                            <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
                              {bulkQueue.map((item, idx) => (
                                <div
                                  key={item.id}
                                  className="p-3.5 rounded-md border border-[#D7CFC2] bg-white grid grid-cols-1 sm:grid-cols-12 gap-3 items-start"
                                >
                                  <div className="sm:col-span-3 relative aspect-[16/10] rounded-md overflow-hidden border border-[#E4DDD1]">
                                    <img src={item.dataUrl} alt={item.title} className="w-full h-full object-cover" />
                                    <button
                                      type="button"
                                      onClick={() => setBulkQueue((prev) => prev.filter((_, i) => i !== idx))}
                                      className="absolute top-1.5 right-1.5 p-1 rounded-full bg-black/80 text-white hover:bg-red-600 cursor-pointer"
                                      title="Remove photo"
                                    >
                                      <X className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                  <div className="sm:col-span-9 space-y-2">
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                                      <input
                                        type="text"
                                        value={item.title}
                                        onChange={(e) =>
                                          setBulkQueue((prev) =>
                                            prev.map((q, i) => (i === idx ? { ...q, title: e.target.value } : q))
                                          )
                                        }
                                        placeholder="Photo title *"
                                        className="sm:col-span-2 text-xs rounded-md p-2 border border-[#D7CFC2] bg-[#FAF8F4] text-[#0B2545]"
                                        required
                                      />
                                      <select
                                        value={item.category}
                                        onChange={(e) =>
                                          setBulkQueue((prev) =>
                                            prev.map((q, i) =>
                                              i === idx
                                                ? { ...q, category: e.target.value as GalleryItem['category'] }
                                                : q
                                            )
                                          )
                                        }
                                        className="text-xs rounded-md p-2 border border-[#D7CFC2] bg-[#FAF8F4] text-[#0B2545]"
                                      >
                                        <option value="school">School &amp; STEM</option>
                                        <option value="training">Training</option>
                                        <option value="youth">Youth</option>
                                        <option value="hospitality">Hospitality</option>
                                      </select>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                                      <input
                                        type="text"
                                        value={item.description}
                                        onChange={(e) =>
                                          setBulkQueue((prev) =>
                                            prev.map((q, i) => (i === idx ? { ...q, description: e.target.value } : q))
                                          )
                                        }
                                        placeholder="Photo description..."
                                        className="sm:col-span-2 text-xs rounded-md p-2 border border-[#D7CFC2] bg-[#FAF8F4] text-[#0B2545]"
                                      />
                                      <input
                                        type="text"
                                        value={item.location}
                                        onChange={(e) =>
                                          setBulkQueue((prev) =>
                                            prev.map((q, i) => (i === idx ? { ...q, location: e.target.value } : q))
                                          )
                                        }
                                        placeholder="Location"
                                        className="text-xs rounded-md p-2 border border-[#D7CFC2] bg-[#FAF8F4] text-[#0B2545]"
                                      />
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                              {bulkQueue.map((item, idx) => (
                                <div
                                  key={item.id}
                                  className="relative aspect-[4/3] rounded-md overflow-hidden border border-[#D7CFC2]"
                                >
                                  <img src={item.dataUrl} alt={item.title} className="w-full h-full object-cover" />
                                  <button
                                    type="button"
                                    onClick={() => setBulkQueue((prev) => prev.filter((_, i) => i !== idx))}
                                    className="absolute top-1 right-1 p-1 rounded-full bg-black/75 text-white hover:bg-red-600 cursor-pointer"
                                  >
                                    <X className="w-3 h-3" />
                                  </button>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setIsBulkGalleryOpen(false)}
                        className="px-4 py-2 text-xs text-[#4A5A70] hover:text-[#0B2545] rounded-md cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={isUploadingImages || bulkQueue.length === 0}
                        className="px-5 py-2.5 bg-[#EF5A3F] hover:bg-[#D9482E] disabled:opacity-50 text-white font-semibold text-xs uppercase tracking-wider rounded-md cursor-pointer"
                      >
                        Publish to Gallery ({bulkQueue.length})
                      </button>
                    </div>
                  </form>
                )}

                {isPortfolioFormOpen && (
                  <form
                    onSubmit={handleSavePortfolio}
                    className="p-6 rounded-lg border border-[#E4DDD1] bg-white space-y-4 shadow-sm"
                  >
                    <div className="flex items-center justify-between border-b border-[#EEE8DE] pb-3">
                      <h4 className="font-display font-bold text-base text-[#0B2545]">
                        {editingPortfolioId ? 'Edit Project / Album' : 'New Project / Album'}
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
                          Project Title *
                        </label>
                        <input
                          type="text"
                          value={portfolioForm.title}
                          onChange={(e) => setPortfolioForm({ ...portfolioForm, title: e.target.value })}
                          className={inputClass}
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4A5A70] mb-1">
                          Category
                        </label>
                        <select
                          value={portfolioForm.category}
                          onChange={(e) =>
                            setPortfolioForm({
                              ...portfolioForm,
                              category: e.target.value as GalleryItem['category']
                            })
                          }
                          className={inputClass}
                        >
                          <option value="school">School &amp; STEM</option>
                          <option value="training">Corporate Training</option>
                          <option value="youth">Youth &amp; Talent</option>
                          <option value="hospitality">Hospitality &amp; Smart Locks</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4A5A70] mb-1">
                          Location
                        </label>
                        <input
                          type="text"
                          value={portfolioForm.location}
                          onChange={(e) => setPortfolioForm({ ...portfolioForm, location: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                    </div>

                    {/* Portfolio Cover Image Upload */}
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center p-4 rounded-md border border-[#E4DDD1] bg-[#FAF8F4]">
                      <div className="sm:col-span-3 flex items-center justify-center">
                        {portfolioForm.imageUrl ? (
                          <img
                            src={portfolioForm.imageUrl}
                            alt="Cover Preview"
                            className="w-full aspect-[16/10] rounded-md object-cover border border-[#D7CFC2]"
                          />
                        ) : (
                          <div className="w-full aspect-[16/10] rounded-md bg-[#EFE9DD] border border-[#D7CFC2] flex items-center justify-center text-xs text-[#4A5A70]">
                            No Cover Image
                          </div>
                        )}
                      </div>
                      <div className="sm:col-span-9 space-y-2">
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#0B2545]">
                          Main Cover Photo
                        </label>
                        <div className="flex flex-wrap items-center gap-2">
                          <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-[#0B2545] hover:bg-[#13335C] text-white text-xs font-semibold cursor-pointer">
                            <Upload className="w-3.5 h-3.5 text-[#EF5A3F]" />
                            <span>Upload Cover Photo</span>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={handlePortfolioCoverUpload}
                              className="hidden"
                            />
                          </label>
                          {portfolioForm.imageUrl && (
                            <button
                              type="button"
                              onClick={() => setPortfolioForm({ ...portfolioForm, imageUrl: '' })}
                              className="text-xs text-red-600 hover:underline px-2 py-1 cursor-pointer"
                            >
                              Remove
                            </button>
                          )}
                        </div>
                        <input
                          type="url"
                          value={portfolioForm.imageUrl?.startsWith('data:') ? '' : portfolioForm.imageUrl || ''}
                          onChange={(e) => setPortfolioForm({ ...portfolioForm, imageUrl: e.target.value })}
                          placeholder="Or paste an external image URL (https://...)"
                          className="w-full text-xs rounded-md p-2 border border-[#D7CFC2] bg-white text-[#0B2545] placeholder-[#6B7A8E]"
                        />
                      </div>
                    </div>

                    {/* Additional Album Photos */}
                    <div className="p-4 rounded-md border border-[#E4DDD1] bg-[#FAF8F4] space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#0B2545]">
                          Additional Album Photos (Multi-Select)
                        </span>
                        <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-[#0B2545] hover:bg-[#13335C] text-white text-xs font-semibold cursor-pointer">
                          <Images className="w-3.5 h-3.5 text-[#EF5A3F]" />
                          <span>Add Album Photos</span>
                          <input
                            type="file"
                            accept="image/*"
                            multiple
                            onChange={handlePortfolioAlbumUpload}
                            className="hidden"
                          />
                        </label>
                      </div>

                      {portfolioForm.galleryImages && portfolioForm.galleryImages.length > 0 && (
                        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                          {portfolioForm.galleryImages.map((imgSrc, idx) => (
                            <div
                              key={idx}
                              className="relative aspect-[4/3] rounded-md overflow-hidden border border-[#D7CFC2]"
                            >
                              <img src={imgSrc} alt={`Album ${idx + 1}`} className="w-full h-full object-cover" />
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
                        value={portfolioForm.description}
                        onChange={(e) => setPortfolioForm({ ...portfolioForm, description: e.target.value })}
                        className={inputClass}
                        required
                      />
                    </div>

                    <div className="flex justify-end gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setIsPortfolioFormOpen(false)}
                        className="px-4 py-2 text-xs text-[#4A5A70] hover:text-[#0B2545] rounded-md cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={isUploadingImages}
                        className="px-5 py-2 bg-[#EF5A3F] hover:bg-[#D9482E] disabled:opacity-50 text-white font-semibold text-xs uppercase tracking-wider rounded-md cursor-pointer"
                      >
                        Save Project
                      </button>
                    </div>
                  </form>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {portfolio.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-lg border border-[#E4DDD1] bg-white flex flex-col justify-between overflow-hidden"
                    >
                      {item.imageUrl && (
                        <div className="aspect-[16/9] bg-[#EFE9DD] relative overflow-hidden border-b border-[#E4DDD1]">
                          <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
                          {item.galleryImages && item.galleryImages.length > 0 && (
                            <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded bg-[#0B2545]/85 text-[10px] font-semibold text-white flex items-center gap-1">
                              <Images className="w-3 h-3 text-[#EF5A3F]" /> {item.galleryImages.length + 1} photos
                            </span>
                          )}
                        </div>
                      )}
                      <div className="p-5 space-y-2 flex-grow">
                        <span className="font-mono text-[10px] font-bold uppercase text-[#087A55]">
                          {item.category}
                        </span>
                        <h4 className="font-display font-bold text-sm text-[#0B2545] line-clamp-1">
                          {item.title}
                        </h4>
                        <p className="text-xs text-[#4A5A70] line-clamp-2">{item.description}</p>
                      </div>

                      <div className="px-5 py-3 border-t border-[#EEE8DE] flex items-center justify-between text-xs text-[#4A5A70]">
                        <span>{item.location}</span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleEditPortfolio(item)}
                            className="px-2.5 py-1 rounded bg-[#FAF8F4] border border-[#D7CFC2] hover:bg-[#0B2545] hover:text-white hover:border-[#0B2545] text-[#0B2545] text-[11px] font-semibold cursor-pointer flex items-center gap-1 transition-colors"
                          >
                            <Edit3 className="w-3.5 h-3.5" /> Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeletePortfolio(item.id)}
                            className={`p-1 rounded cursor-pointer ${
                              confirmDeleteId === item.id
                                ? 'bg-red-600 text-white px-2 text-[11px] font-semibold'
                                : 'text-[#4A5A70] hover:text-red-600'
                            }`}
                          >
                            {confirmDeleteId === item.id ? 'Confirm?' : <Trash2 className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 3: TEAM & DIRECTORS MANAGER */}
            {activeTab === 'team' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="font-display font-bold text-lg text-[#0B2545]">
                      Executive Directorate &amp; Team Members
                    </h3>
                    <p className="text-xs text-[#4A5A70]">
                      Update director names, add company employees, and upload portrait photos directly from your device.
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
                        tier: 'team'
                      });
                      setIsMemberFormOpen(true);
                    }}
                    className="bg-[#EF5A3F] hover:bg-[#D9482E] text-white font-semibold text-xs uppercase tracking-wider py-2.5 px-4 rounded-md transition-colors flex items-center gap-1.5 cursor-pointer self-start"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Team Member
                  </button>
                </div>

                {isMemberFormOpen && (
                  <form
                    onSubmit={handleSaveMember}
                    className="p-6 rounded-lg border border-[#E4DDD1] bg-white space-y-4 shadow-sm"
                  >
                    <div className="flex items-center justify-between border-b border-[#EEE8DE] pb-3">
                      <h4 className="font-display font-bold text-base text-[#0B2545]">
                        {editingMemberId ? 'Edit Director / Team Member' : 'Add New Team Member'}
                      </h4>
                      <button
                        type="button"
                        onClick={() => setIsMemberFormOpen(false)}
                        className="text-xs text-[#4A5A70] hover:text-[#0B2545] cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4A5A70] mb-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          value={memberForm.name}
                          onChange={(e) => setMemberForm({ ...memberForm, name: e.target.value })}
                          placeholder="e.g. Dr. Chinedu Okafor"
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
                          value={memberForm.department}
                          onChange={(e) => setMemberForm({ ...memberForm, department: e.target.value })}
                          placeholder="e.g. Management Directorate"
                          className={inputClass}
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4A5A70] mb-1">
                          Role / Designation
                        </label>
                        <input
                          type="text"
                          value={memberForm.role}
                          onChange={(e) => setMemberForm({ ...memberForm, role: e.target.value })}
                          placeholder="e.g. Managing Director / Operations Lead"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4A5A70] mb-1">
                          Directory Tier
                        </label>
                        <select
                          value={memberForm.tier}
                          onChange={(e) =>
                            setMemberForm({ ...memberForm, tier: e.target.value as 'directorate' | 'team' })
                          }
                          className={inputClass}
                        >
                          <option value="directorate">Executive Directorate &amp; Advisors</option>
                          <option value="team">Company Employees &amp; Team</option>
                        </select>
                      </div>
                    </div>

                    {/* Direct Portrait File Upload + URL */}
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center p-4 rounded-md border border-[#E4DDD1] bg-[#FAF8F4]">
                      <div className="sm:col-span-3 flex items-center justify-center">
                        {memberForm.imageUrl ? (
                          <img
                            src={memberForm.imageUrl}
                            alt="Preview"
                            className="w-24 h-24 rounded-md object-cover border border-[#D7CFC2]"
                          />
                        ) : (
                          <div className="w-24 h-24 rounded-md bg-[#EFE9DD] border border-[#D7CFC2] flex items-center justify-center text-xs text-[#4A5A70] text-center p-2">
                            No Photo Yet
                          </div>
                        )}
                      </div>

                      <div className="sm:col-span-9 space-y-2.5">
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#0B2545]">
                          Upload Portrait Photo (JPG / PNG)
                        </label>
                        <div className="flex flex-wrap items-center gap-2">
                          <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-[#0B2545] hover:bg-[#13335C] text-white text-xs font-semibold cursor-pointer">
                            <Upload className="w-3.5 h-3.5 text-[#EF5A3F]" />
                            <span>Choose Picture File</span>
                            <input
                              type="file"
                              accept="image/*"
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
                          placeholder="Or paste an external portrait URL (https://...)"
                          className="w-full text-xs rounded-md p-2 border border-[#D7CFC2] bg-white text-[#0B2545] placeholder-[#6B7A8E]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4A5A70] mb-1">
                        Bio &amp; Responsibilities *
                      </label>
                      <textarea
                        rows={3}
                        value={memberForm.bio}
                        onChange={(e) => setMemberForm({ ...memberForm, bio: e.target.value })}
                        placeholder="Describe executive oversight, technical responsibilities, or operational focus..."
                        className={inputClass}
                        required
                      />
                    </div>

                    <div className="flex justify-end gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setIsMemberFormOpen(false)}
                        className="px-4 py-2 text-xs text-[#4A5A70] hover:text-[#0B2545] rounded-md cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 bg-[#EF5A3F] hover:bg-[#D9482E] text-white font-semibold text-xs uppercase tracking-wider rounded-md cursor-pointer"
                      >
                        Save Profile Live
                      </button>
                    </div>
                  </form>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {teamMembers.map((member) => (
                    <div
                      key={member.id}
                      className="p-5 rounded-lg border border-[#E4DDD1] bg-white flex flex-col justify-between space-y-4"
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-16 h-16 rounded-md bg-[#FAF8F4] border border-[#E4DDD1] overflow-hidden shrink-0 flex items-center justify-center">
                          {member.imageUrl ? (
                            <img
                              src={member.imageUrl}
                              alt={member.name}
                              className="w-full h-full object-cover object-top"
                            />
                          ) : (
                            <span className="font-display font-bold text-sm text-[#EF5A3F]">
                              {member.name
                                .split(' ')
                                .map((w) => w[0])
                                .join('')
                                .slice(0, 2)
                                .toUpperCase()}
                            </span>
                          )}
                        </div>
                        <div className="space-y-1">
                          <span className="font-mono text-[10px] font-bold uppercase text-[#EF5A3F] block">
                            {member.department}
                          </span>
                          <h4 className="font-display font-bold text-sm text-[#0B2545]">{member.name}</h4>
                          <span className="text-[11px] font-medium text-[#087A55] block">
                            {member.tier === 'directorate' ? 'Executive Directorate' : 'Staff & Team'} ·{' '}
                            {member.role}
                          </span>
                        </div>
                      </div>

                      <p className="text-xs text-[#4A5A70] line-clamp-2">{member.bio}</p>

                      <div className="pt-3 border-t border-[#EEE8DE] flex items-center justify-between text-xs text-[#4A5A70]">
                        <span>{member.imageUrl ? 'Photo uploaded' : 'No photo uploaded'}</span>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => handleEditMember(member)}
                            className="px-2.5 py-1 rounded bg-[#FAF8F4] border border-[#D7CFC2] hover:bg-[#0B2545] hover:text-white hover:border-[#0B2545] text-[#0B2545] text-[11px] font-semibold transition-colors cursor-pointer flex items-center gap-1"
                          >
                            <Edit3 className="w-3.5 h-3.5" /> Edit / Upload Photo
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteMember(member.id)}
                            className={`p-1.5 rounded cursor-pointer ${
                              confirmDeleteId === member.id
                                ? 'bg-red-600 text-white px-2 text-[11px] font-semibold'
                                : 'text-[#4A5A70] hover:text-red-600'
                            }`}
                            title="Delete Member"
                          >
                            {confirmDeleteId === member.id ? 'Confirm?' : <Trash2 className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 4: INQUIRIES LEADS DESK */}
            {activeTab === 'inquiries' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <h3 className="font-display font-bold text-lg text-[#0B2545]">
                    Received Consultation Requests
                  </h3>

                  {/* Status filter */}
                  <div className="flex flex-wrap gap-1.5 text-xs">
                    {(['All', 'New', 'Contacted', 'Closed'] as const).map((f) => (
                      <button
                        key={f}
                        type="button"
                        onClick={() => setInquiryFilter(f)}
                        className={`px-3 py-1.5 rounded-md font-semibold transition-colors cursor-pointer ${
                          inquiryFilter === f
                            ? 'bg-[#0B2545] text-white'
                            : 'bg-white border border-[#E4DDD1] text-[#4A5A70] hover:text-[#0B2545]'
                        }`}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  {filteredInquiries.length === 0 ? (
                    <div className="p-8 text-center text-xs text-[#4A5A70] bg-white rounded-lg border border-[#E4DDD1]">
                      No consultation inquiries matching this filter.
                    </div>
                  ) : (
                    filteredInquiries.map((inq) => (
                      <div
                        key={inq.id}
                        className="p-5 rounded-lg border border-[#E4DDD1] bg-white flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
                      >
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2 text-xs">
                            <span className="font-bold text-[#0B2545]">{inq.fullName}</span>
                            <span className="text-[#8E9AAE]">·</span>
                            <span className="text-[#4A5A70]">{inq.organization}</span>
                            <span className="text-[#8E9AAE]">·</span>
                            <span className="text-[#EF5A3F] font-semibold">{inq.serviceCategory}</span>
                          </div>
                          <p className="text-xs text-[#334660] leading-relaxed max-w-2xl">
                            &ldquo;{inq.message}&rdquo;
                          </p>
                          <div className="text-[11px] text-[#4A5A70] pt-1 flex flex-wrap items-center gap-3">
                            <span>
                              Phone:{' '}
                              <a href={`tel:${inq.phone}`} className="hover:underline text-[#0B2545]">
                                {inq.phone}
                              </a>
                            </span>
                            <span>·</span>
                            <span>
                              Email:{' '}
                              <a href={`mailto:${inq.email}`} className="hover:underline text-[#0B2545]">
                                {inq.email}
                              </a>
                            </span>
                            <span>·</span>
                            <span>{inq.timestamp}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 self-end md:self-center">
                          <select
                            value={inq.status}
                            onChange={(e) =>
                              handleUpdateInquiryStatus(
                                inq.id,
                                e.target.value as 'New' | 'Contacted' | 'Closed'
                              )
                            }
                            className="text-xs rounded-md px-2.5 py-1.5 border border-[#D7CFC2] bg-[#FAF8F4] text-[#0B2545] font-semibold"
                          >
                            <option value="New">New</option>
                            <option value="Contacted">Contacted</option>
                            <option value="Closed">Closed</option>
                          </select>

                          <button
                            type="button"
                            onClick={() => handleDeleteInquiry(inq.id)}
                            className={`p-1.5 rounded-md cursor-pointer ${
                              confirmDeleteId === inq.id
                                ? 'bg-red-600 text-white px-2 text-[11px] font-semibold'
                                : 'text-[#4A5A70] hover:text-red-600'
                            }`}
                            title="Delete Lead"
                          >
                            {confirmDeleteId === inq.id ? 'Confirm?' : <Trash2 className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* Bottom Reset Action */}
            <div className="pt-8 border-t border-[#E4DDD1] flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-[#4A5A70]">
              <span>CISL Africa Hybrid Admin Desk</span>
              <button
                type="button"
                onClick={handleResetDefaults}
                className="text-[#4A5A70] hover:text-red-600 transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Reset Content to System Baseline
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
