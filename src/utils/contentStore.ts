/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BlogArticle, GalleryItem, TeamMember } from '../types';
import { BLOG_ARTICLES, GALLERY_ITEMS, TEAM_MEMBERS, EDITORIAL_MEDIA } from '../data';

const ARTICLES_STORAGE_KEY = 'cisl_admin_articles';
const PORTFOLIO_STORAGE_KEY = 'cisl_admin_portfolio';
const TEAM_STORAGE_KEY = 'cisl_admin_team';

function migrateLegacyImageUrl(url: string | undefined, fallback: string): string {
  if (!url || url.includes('images.unsplash.com')) {
    return fallback;
  }
  return url;
}

export function getStoredArticles(): BlogArticle[] {
  try {
    const raw = localStorage.getItem(ARTICLES_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.map((art: BlogArticle, idx: number) => ({
          ...art,
          imageUrl: migrateLegacyImageUrl(
            art.imageUrl,
            BLOG_ARTICLES[idx % BLOG_ARTICLES.length]?.imageUrl || EDITORIAL_MEDIA.heroEnterprise
          )
        }));
      }
    }
  } catch (err) {
    console.warn('Failed to parse stored articles from localStorage', err);
  }
  return BLOG_ARTICLES;
}

function notifyContentUpdated(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event('cisl-content-updated'));
  }
}

export function saveStoredArticles(articles: BlogArticle[]): boolean {
  try {
    localStorage.setItem(ARTICLES_STORAGE_KEY, JSON.stringify(articles));
    notifyContentUpdated();
    return true;
  } catch (err) {
    console.warn('Failed to save articles to localStorage', err);
    return false;
  }
}

export function getStoredPortfolio(): GalleryItem[] {
  try {
    const raw = localStorage.getItem(PORTFOLIO_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.map((item: GalleryItem, idx: number) => ({
          ...item,
          imageUrl: migrateLegacyImageUrl(
            item.imageUrl,
            GALLERY_ITEMS[idx % GALLERY_ITEMS.length]?.imageUrl || EDITORIAL_MEDIA.heroEnterprise
          )
        }));
      }
    }
  } catch (err) {
    console.warn('Failed to parse stored portfolio from localStorage', err);
  }
  return GALLERY_ITEMS;
}

export function saveStoredPortfolio(items: GalleryItem[]): boolean {
  try {
    localStorage.setItem(PORTFOLIO_STORAGE_KEY, JSON.stringify(items));
    notifyContentUpdated();
    return true;
  } catch (err) {
    console.warn('Failed to save portfolio to localStorage', err);
    return false;
  }
}

export function getStoredTeamMembers(): TeamMember[] {
  try {
    const raw = localStorage.getItem(TEAM_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (err) {
    console.warn('Failed to parse stored team members from localStorage', err);
  }
  return TEAM_MEMBERS;
}

export function saveStoredTeamMembers(members: TeamMember[]): boolean {
  try {
    localStorage.setItem(TEAM_STORAGE_KEY, JSON.stringify(members));
    notifyContentUpdated();
    return true;
  } catch (err) {
    console.warn('Failed to save team members to localStorage', err);
    return false;
  }
}

export function resetContentToDefault(): void {
  try {
    localStorage.removeItem(ARTICLES_STORAGE_KEY);
    localStorage.removeItem(PORTFOLIO_STORAGE_KEY);
    localStorage.removeItem(TEAM_STORAGE_KEY);
    notifyContentUpdated();
  } catch (err) {
    console.warn('Failed to reset content', err);
  }
}
