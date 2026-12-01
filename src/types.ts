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
  | 'downloads';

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

export interface GalleryItem {
  id: string;
  title: string;
  category: 'training' | 'hospitality' | 'youth' | 'school';
  location: string;
  description: string;
  imageUrl?: string;
  galleryImages?: string[];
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
}

export interface DownloadItem {
  id: string;
  title: string;
  category: 'Corporate' | 'Educational' | 'Hospitality' | 'Schedules';
  fileSize: string;
  description: string;
  filePath: string;
}

export interface InquirySubmission {
  id: string;
  timestamp: string;
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  serviceCategory: string;
  message: string;
  status: 'New' | 'Contacted' | 'Closed';
}

export interface TeamMember {
  id: string;
  department: string;
  name: string;
  role: string;
  bio: string;
  imageUrl?: string;
  tier: 'directorate' | 'team';
}
