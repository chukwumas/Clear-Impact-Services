/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const PRIVACY_NOTICE_VERSION = '2026-12-10-v1';
export const POLICY_LAST_UPDATED_LABEL = 'December 10, 2026';

export const INQUIRY_CONSENT_WORDING =
  'I confirm I am at least 18 years old (or an authorized parent, guardian, or institutional representative) and acknowledge that Clear Impact Services Limited will process this enquiry under its Privacy Policy.';

export const RESOURCE_BRIEF_CONSENT_WORDING =
  'I request the selected CISL programme brief by email and acknowledge that Clear Impact Services Limited will process my details under its Privacy Policy.';

export const MARKETING_OPT_IN_LABEL =
  'Optional: Send me occasional CISL Africa programme updates, training calendars, and institutional briefs (you may withdraw consent at any time).';

export const PRIVACY_PREFS_STORAGE_KEY = 'cisl_privacy_preferences_v1';
export const PRIVACY_PREFS_EVENT = 'cisl-privacy-preferences-changed';
export const OPEN_PRIVACY_MODAL_EVENT = 'cisl-open-privacy-preferences';

export interface PrivacyPreferences {
  version: string;
  essential: true;
  aiAssistantEnabled: boolean;
  decisionMade: boolean;
  updatedAt: string;
}

export const DEFAULT_PRIVACY_PREFERENCES: PrivacyPreferences = {
  version: PRIVACY_NOTICE_VERSION,
  essential: true,
  aiAssistantEnabled: true,
  decisionMade: false,
  updatedAt: ''
};

export function loadPrivacyPreferences(): PrivacyPreferences {
  if (typeof window === 'undefined') return DEFAULT_PRIVACY_PREFERENCES;
  try {
    const raw = window.localStorage.getItem(PRIVACY_PREFS_STORAGE_KEY);
    if (!raw) return DEFAULT_PRIVACY_PREFERENCES;
    const parsed = JSON.parse(raw) as Partial<PrivacyPreferences>;
    return {
      version: typeof parsed.version === 'string' ? parsed.version : PRIVACY_NOTICE_VERSION,
      essential: true,
      aiAssistantEnabled:
        typeof parsed.aiAssistantEnabled === 'boolean' ? parsed.aiAssistantEnabled : true,
      decisionMade: Boolean(parsed.decisionMade),
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : ''
    };
  } catch {
    return DEFAULT_PRIVACY_PREFERENCES;
  }
}

export function savePrivacyPreferences(
  prefs: Pick<PrivacyPreferences, 'aiAssistantEnabled'>
): PrivacyPreferences {
  const next: PrivacyPreferences = {
    version: PRIVACY_NOTICE_VERSION,
    essential: true,
    aiAssistantEnabled: prefs.aiAssistantEnabled,
    decisionMade: true,
    updatedAt: new Date().toISOString()
  };
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(PRIVACY_PREFS_STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new CustomEvent(PRIVACY_PREFS_EVENT, { detail: next }));
    } catch {
      // Ignore storage errors in restricted private browsing modes
    }
  }
  return next;
}

export function triggerOpenPrivacyPreferences(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(OPEN_PRIVACY_MODAL_EVENT));
  }
}
