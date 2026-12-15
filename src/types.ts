/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type PageId =
  | 'home'
  | 'services'
  | 'hospitality'
  | 'education'
  | 'advisory'
  | 'about'
  | 'projects'
  | 'gallery'
  | 'blog'
  | 'contact'
  | 'admin'
  | 'waec'
  | 'training'
  | 'partners'
  | 'downloads'
  | 'privacy'
  | 'terms'
  | 'cookies'
  | 'refunds'
  | 'accessibility';

export interface ServicePillar {
  id: string;
  title: string;
  shortDescription: string;
  iconName: string;
  imageUrl?: string;
  details: string[];
}

export interface HospitalityService {
  id: string;
  title: string;
  tagline: string;
  description: string;
  features: string[];
  specs: string[];
  imageUrl: string;
}

export interface HospitalityEquipmentCategory {
  id: string;
  slotId: string;
  title: string;
  subtitle: string;
  description: string;
  items: string[];
  imageUrl: string;
  imageAlt: string;
  imageFit?: 'cover' | 'contain';
}

export interface HospitalityMaintenancePillar {
  id: string;
  code: string;
  slotId: string;
  title: string;
  tagline: string;
  summary: string;
  supportedSystems: string[];
  maintenanceScope: string[];
  imageUrl: string;
  imageAlt: string;
  imageFit?: 'cover' | 'contain';
}

export interface HospitalityBrochure {
  id: string;
  title: string;
  subtitle: string;
  pagesLabel: string;
  summary: string;
  highlights: string[];
  filePath: string;
  downloadFilename: string;
}

export interface TrainingProgram {
  id: string;
  title: string;
  description: string;
  duration: string;
  targetAudience: string;
  curriculum: string[];
  imageUrl?: string;
}

export interface ProjectEvent {
  id: string;
  title: string;
  category: 'hospitality' | 'academic' | 'corporate' | 'youth' | 'technology';
  location: string;
  description: string;
  year: string;
  imageUrl?: string;
}

export interface Partnership {
  id: string;
  name: string;
  role: string;
  description: string;
  logoPlaceholder: string;
}

export interface SchoolTransformationService {
  code: string;
  title: string;
  summary: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'training' | 'hospitality' | 'youth' | 'school';
  location: string;
  description: string;
  imageUrl?: string;
  galleryImages?: string[];
  photoCount?: number;
  isCloudSynced?: boolean;
}

export interface BlogArticle {
  id: string;
  title: string;
  category: 'Ed-Tech' | 'Cybersecurity' | 'Corporate Leadership' | 'Hospitality Tech';
  author: string;
  date: string;
  summary: string;
  content: string;
  imageUrl?: string;
  galleryImages?: string[];
  photoCount?: number;
  isCloudSynced?: boolean;
}

export interface DownloadItem {
  id: string;
  title: string;
  category: 'Corporate' | 'Educational' | 'Hospitality' | 'Schedules';
  fileSize: string;
  description: string;
  filePath: string;
  downloadFilename?: string;
}

export interface InquirySubmission {
  id: string;
  timestamp: string;
  createdAtMs?: number;
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  serviceCategory: string;
  message: string;
  status: 'New' | 'Contacted' | 'Closed';
  source?: 'modal' | 'contact_page' | 'chat_offline';
  privacyAccepted?: boolean;
  privacyNoticeVersion?: string;
  marketingOptIn?: boolean;
  consentSource?: string;
  consentWording?: string;
  guardianConfirmed?: boolean;
}

export interface DownloadRequestRecord {
  id: string;
  name: string;
  email: string;
  requestedDocument?: string;
  timestamp: string;
  createdAtMs?: number;
  privacyAccepted?: boolean;
  privacyNoticeVersion?: string;
  marketingOptIn?: boolean;
  consentSource?: string;
  consentWording?: string;
}

export interface ApprovedAdminRecord {
  email: string;
  label: string;
  addedBy: string;
  timestamp: string;
}

export interface TeamMember {
  id: string;
  department: string;
  name: string;
  role: string;
  bio: string;
  imageUrl?: string;
  tier: 'directorate' | 'team';
  order?: number;
  isCloudSynced?: boolean;
}

export type SiteImageAspectMode = 'default' | 'landscape' | 'wide' | 'portrait' | 'square' | 'auto';
export type SiteImageObjectPosition = 'center' | 'top' | 'bottom';

export interface SiteImageOverride {
  slotId: string;
  imageUrl: string;
  aspectMode: SiteImageAspectMode;
  objectPosition: SiteImageObjectPosition;
  alt?: string;
  updatedBy?: string;
  updatedAtLabel?: string;
}

export interface SiteImageSlotDefinition {
  slotId: string;
  label: string;
  pageGroup: 'Homepage' | 'Education & Assessment' | 'Corporate Advisory' | 'Projects & Youth' | 'Hospitality Solutions' | 'About & Solutions';
  defaultImageUrl: string;
  defaultAlt: string;
  defaultAspectClass: string;
  recommendedNote: string;
}
