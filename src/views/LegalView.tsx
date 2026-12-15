/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import {
  ShieldCheck,
  FileText,
  Cookie,
  Scale,
  Accessibility,
  Mail,
  Building2,
  SlidersHorizontal,
  Lock
} from 'lucide-react';
import { PageId } from '../types';
import { CONTACT_INFO } from '../data';
import {
  POLICY_LAST_UPDATED_LABEL,
  PRIVACY_NOTICE_VERSION,
  triggerOpenPrivacyPreferences
} from '../lib/privacy';

export type LegalTab = 'privacy' | 'terms' | 'cookies' | 'refunds' | 'accessibility';

interface LegalViewProps {
  activeTab: LegalTab;
  setActivePage: (page: PageId) => void;
}

const LEGAL_TABS: { id: LegalTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'privacy', label: 'Privacy Policy', icon: ShieldCheck },
  { id: 'terms', label: 'Terms of Use', icon: FileText },
  { id: 'cookies', label: 'Cookie & Storage Policy', icon: Cookie },
  { id: 'refunds', label: 'Engagement & Refunds', icon: Scale },
  { id: 'accessibility', label: 'Accessibility & Security', icon: Accessibility }
];

export default function LegalView({ activeTab, setActivePage }: LegalViewProps) {
  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      const targetId = window.location.hash.replace('#', '');
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [activeTab]);

  return (
    <div className="animate-fade-in font-sans text-[#0B2545]">
      {/* Header Banner */}
      <section className="bg-[#0B2545] text-white py-14 sm:py-18 border-b border-[#183862]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-5">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#EF5A3F]">
            <span>Legal &amp; Trust Centre</span>
            <span className="text-slate-400">·</span>
            <span className="text-slate-300 tabular-nums">
              Last Updated: {POLICY_LAST_UPDATED_LABEL} ({PRIVACY_NOTICE_VERSION})
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white">
            Governance, Privacy &amp; Accessibility
          </h1>

          <p className="text-base text-slate-300 max-w-3xl leading-relaxed">
            Clear disclosures governing how {CONTACT_INFO.companyName} ({CONTACT_INFO.tradingName}) handles personal information, website usage, institutional engagements, browser storage, and accessibility standards across Nigeria and international visitor jurisdictions.
          </p>

          {/* Legal Section Tabs */}
          <nav aria-label="Legal documents navigation" className="flex flex-wrap gap-2 pt-2">
            {LEGAL_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActivePage(tab.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-4 py-2.5 rounded-md text-xs font-semibold transition-colors cursor-pointer inline-flex items-center gap-2 ${
                    isActive
                      ? 'bg-[#C23B22] text-white'
                      : 'bg-[#13335C] text-slate-200 hover:bg-[#1A4275]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </section>

      {/* Main Legal Prose + Controller Sidebar */}
      <section className="bg-[#FAF8F4] py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 text-left items-start">
          {/* Document Body (65-72ch reading measure) */}
          <article className="lg:col-span-8 bg-white border border-[#E4DDD1] rounded-lg p-6 sm:p-10 space-y-8 leading-relaxed text-[#24364E]">
            {activeTab === 'privacy' && (
              <div className="space-y-8 max-w-[70ch]">
                <header className="space-y-2 border-b border-[#EEE8DE] pb-6">
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#C23B22] block">
                    Data Protection Notice
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B2545]">
                    Privacy Policy
                  </h2>
                  <p className="text-xs text-[#4A5A70] tabular-nums">
                    Effective &amp; Last Updated: {POLICY_LAST_UPDATED_LABEL} · Version {PRIVACY_NOTICE_VERSION}
                  </p>
                </header>

                <section className="space-y-3">
                  <h3 className="font-display text-xl font-semibold text-[#0B2545]">
                    1. Data Controller &amp; Scope
                  </h3>
                  <p className="text-sm sm:text-base">
                    <strong>{CONTACT_INFO.companyName}</strong> (&ldquo;{CONTACT_INFO.tradingName}&rdquo;, &ldquo;CISL&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) is the data controller responsible for personal data collected through <strong>https://cisl.africa</strong> and our connected enquiry and advisory channels.
                  </p>
                  <p className="text-sm sm:text-base">
                    We operate primarily under the <strong>Nigeria Data Protection Act (NDPA) 2023</strong> and the General Application and Implementation Directive (GAID), and extend transparent privacy rights to visitors accessing our website from the United Kingdom (UK GDPR), the European Economic Area (EU GDPR), and the United States (including California CCPA/CPRA notice principles).
                  </p>
                </section>

                <section className="space-y-3">
                  <h3 className="font-display text-xl font-semibold text-[#0B2545]">
                    2. Personal Data We Collect
                  </h3>
                  <p className="text-sm sm:text-base">
                    We collect only the information you actively choose to share with us or that is technically necessary to deliver this website securely:
                  </p>
                  <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
                    <li>
                      <strong>Consultation &amp; Contact Enquiries:</strong> Full name, organization/school/hotel name (optional), email address, phone or WhatsApp number (optional), selected practice area, enquiry message, and timestamped consent records (policy version, consent wording, and whether you opted into optional updates).
                    </li>
                    <li>
                      <strong>Resource Brief Requests:</strong> Full name, work email address, the specific CISL programme brief you requested by email, and timestamped consent records.
                    </li>
                    <li>
                      <strong>AI Advisory Assistant (&ldquo;Kemi&rdquo;):</strong> Questions you type into the optional AI assistant chat window are sent to our server to generate an automated answer. We do not store interactive AI chat transcripts in our permanent lead database unless you separately submit the offline enquiry form. Please avoid entering sensitive personal, financial, or student examination records into the chat box.
                    </li>
                    <li>
                      <strong>Authorized Staff Administration:</strong> CISL staff signing into the restricted administration area authenticate via Firebase Authentication (email address and verification status).
                    </li>
                    <li>
                      <strong>Technical Security Logs:</strong> Standard server connection metadata (such as IP address for short-lived rate-limiting against spam and abuse) processed transiently in server memory. We do not deploy third-party advertising pixels, cross-site trackers, or remote font CDNs.
                    </li>
                  </ul>
                </section>

                <section className="space-y-3">
                  <h3 className="font-display text-xl font-semibold text-[#0B2545]">
                    3. Purposes &amp; Lawful Bases for Processing
                  </h3>
                  <div className="overflow-x-auto border border-[#E4DDD1] rounded-md">
                    <table className="w-full text-left text-xs sm:text-sm border-collapse">
                      <thead className="bg-[#FAF8F4] text-[#0B2545] border-b border-[#E4DDD1]">
                        <tr>
                          <th className="py-2.5 px-3 font-semibold">Activity</th>
                          <th className="py-2.5 px-3 font-semibold">Purpose</th>
                          <th className="py-2.5 px-3 font-semibold">Lawful Basis (NDPA / GDPR)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#EEE8DE]">
                        <tr>
                          <td className="py-2.5 px-3 font-medium text-[#0B2545]">Enquiries &amp; Proposal Scoping</td>
                          <td className="py-2.5 px-3">Respond to your request, send an automated receipt, and prepare offline proposals.</td>
                          <td className="py-2.5 px-3">Steps prior to entering a contract / Consent</td>
                        </tr>
                        <tr>
                          <td className="py-2.5 px-3 font-medium text-[#0B2545]">Programme Brief Requests</td>
                          <td className="py-2.5 px-3">Email the official CISL profile or technical brief you requested.</td>
                          <td className="py-2.5 px-3">Consent / Fulfilling your request</td>
                        </tr>
                        <tr>
                          <td className="py-2.5 px-3 font-medium text-[#0B2545]">Optional Programme Updates</td>
                          <td className="py-2.5 px-3">Send periodic CISL training schedules or announcements only if you ticked the optional opt-in box.</td>
                          <td className="py-2.5 px-3">Explicit, unbundled Consent (withdrawable anytime)</td>
                        </tr>
                        <tr>
                          <td className="py-2.5 px-3 font-medium text-[#0B2545]">AI Chat Assistant</td>
                          <td className="py-2.5 px-3">Answer general questions about CISL services during business hours.</td>
                          <td className="py-2.5 px-3">Consent (initiated when you send a prompt)</td>
                        </tr>
                        <tr>
                          <td className="py-2.5 px-3 font-medium text-[#0B2545]">Security &amp; Abuse Prevention</td>
                          <td className="py-2.5 px-3">Prevent automated form spam, prompt-injection abuse, and unauthorized access.</td>
                          <td className="py-2.5 px-3">Legitimate Interest / Legal Obligation</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </section>

                <section className="space-y-3">
                  <h3 className="font-display text-xl font-semibold text-[#0B2545]">
                    4. Recipients, Subprocessors &amp; International Transfers
                  </h3>
                  <p className="text-sm sm:text-base">
                    We do <strong>not</strong> sell, rent, or trade your personal information. We share data only with vetted infrastructure providers strictly required to operate our website and respond to you:
                  </p>
                  <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
                    <li>
                      <strong>Google Cloud / Firebase (Firestore &amp; Authentication):</strong> Stores public website content and encrypted enquiry/brief records in restricted collections accessible only to verified CISL administrators.
                    </li>
                    <li>
                      <strong>Google Gemini API (via CISL server proxy):</strong> Processes prompts voluntarily submitted to Kemi, our AI Advisory Assistant, strictly to generate replies.
                    </li>
                    <li>
                      <strong>Zoho Mail (Transactional SMTP Email):</strong> Delivers enquiry alert emails to <strong>{CONTACT_INFO.email}</strong> and automated no-reply confirmation receipts to visitors.
                    </li>
                    <li>
                      <strong>WhatsApp (Meta Platforms):</strong> Only engaged if you actively click an external &ldquo;WhatsApp Desk&rdquo; link, at which point WhatsApp&apos;s own privacy policy applies.
                    </li>
                  </ul>
                  <p className="text-sm sm:text-base">
                    Because these cloud providers operate infrastructure outside Nigeria (including the European Union and the United States), personal data may be transferred internationally subject to contractual data protection safeguards, encryption in transit (TLS) and at rest, and compliance with NDPA 2023 Section 41 and GDPR Chapter V transfer mechanisms.
                  </p>
                </section>

                <section className="space-y-3">
                  <h3 className="font-display text-xl font-semibold text-[#0B2545]">
                    5. Retention Periods
                  </h3>
                  <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
                    <li>
                      <strong>Enquiries &amp; Brief Requests:</strong> Retained for up to <strong>12 months</strong> for active consultation follow-up, and reviewed for deletion within <strong>24 months</strong> of last interaction unless an offline client contract or statutory accounting obligation requires longer retention.
                    </li>
                    <li>
                      <strong>Marketing / Updates Consent:</strong> Retained until you withdraw consent or unsubscribe, after which your address is removed promptly.
                    </li>
                    <li>
                      <strong>Interactive AI Chat Messages:</strong> Held only in your active browser session and processed ephemerally by our API proxy; not persisted in our customer database.
                    </li>
                  </ul>
                </section>

                <section className="space-y-3">
                  <h3 className="font-display text-xl font-semibold text-[#0B2545]">
                    6. Children &amp; Youth Programme Inquiries
                  </h3>
                  <p className="text-sm sm:text-base">
                    While CISL organizes secondary school STEM challenges and youth initiatives such as Teen Talent Arena, this website is intended for school administrators, corporate buyers, parents, and legal guardians aged 18 or older. We do not knowingly collect personal data directly online from children under 18 without verifiable parental, guardian, or school authorization. If you believe a minor has submitted personal details through our forms without authorization, contact <strong>{CONTACT_INFO.email}</strong> immediately for prompt erasure.
                  </p>
                </section>

                <section className="space-y-3">
                  <h3 className="font-display text-xl font-semibold text-[#0B2545]">
                    7. Your Data Protection Rights &amp; Complaints
                  </h3>
                  <p className="text-sm sm:text-base">
                    Subject to applicable law (NDPA 2023, UK/EU GDPR, and US state privacy statutes), you have the right to:
                  </p>
                  <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base">
                    <li>Request access to a copy of the personal data we hold about you;</li>
                    <li>Request correction of inaccurate or incomplete details;</li>
                    <li>Request erasure (&ldquo;right to be forgotten&rdquo;) or restriction of processing;</li>
                    <li>Object to processing or withdraw consent at any time without affecting prior lawful processing;</li>
                    <li>Request data portability in a structured, machine-readable format; and</li>
                    <li>Not be discriminated against for exercising your privacy rights (and note that CISL does not &ldquo;sell&rdquo; or &ldquo;share&rdquo; personal information for cross-context behavioral advertising).</li>
                  </ul>
                  <p className="text-sm sm:text-base">
                    To exercise any right, email <strong><a href={`mailto:${CONTACT_INFO.email}?subject=Data%20Privacy%20Request`} className="text-[#C23B22] underline hover:text-[#A32F1A]">{CONTACT_INFO.email}</a></strong> with &ldquo;Privacy Request&rdquo; in the subject line. We respond within <strong>30 calendar days</strong>.
                  </p>
                  <p className="text-sm sm:text-base">
                    If you are dissatisfied with our response, you may lodge a complaint with the <strong>Nigeria Data Protection Commission (NDPC)</strong> (<span className="tabular-nums">ndpc.gov.ng</span>), or, if you reside in the UK or EEA, with the <strong>UK Information Commissioner&apos;s Office (ICO)</strong> or your local EU supervisory authority.
                  </p>
                </section>
              </div>
            )}

            {activeTab === 'terms' && (
              <div className="space-y-8 max-w-[70ch]">
                <header className="space-y-2 border-b border-[#EEE8DE] pb-6">
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#C23B22] block">
                    Website &amp; Engagement Rules
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B2545]">
                    Terms of Use
                  </h2>
                  <p className="text-xs text-[#4A5A70] tabular-nums">
                    Effective &amp; Last Updated: {POLICY_LAST_UPDATED_LABEL}
                  </p>
                </header>

                <section className="space-y-3">
                  <h3 className="font-display text-xl font-semibold text-[#0B2545]">
                    1. Acceptance &amp; Eligibility
                  </h3>
                  <p className="text-sm sm:text-base">
                    By accessing or using <strong>https://cisl.africa</strong>, you agree to these Terms of Use. Submitting an enquiry or requesting programme documentation requires that you are at least 18 years old or acting as an authorized parent, guardian, or institutional representative.
                  </p>
                </section>

                <section className="space-y-3">
                  <h3 className="font-display text-xl font-semibold text-[#0B2545]">
                    2. Informational Website &amp; Offline Contract Precedence
                  </h3>
                  <p className="text-sm sm:text-base">
                    This website provides corporate information and enquiry intake for {CONTACT_INFO.companyName}. We do not process online card payments or form binding commercial contracts automatically through this site. Any procurement, software licensing, CBT installation, training delivery, or hospitality hardware supply is governed solely by a separate written Proposal, Service Level Agreement, or Contract signed offline by both parties.
                  </p>
                </section>

                <section className="space-y-3">
                  <h3 className="font-display text-xl font-semibold text-[#0B2545]">
                    3. AI Advisory Assistant Disclaimer
                  </h3>
                  <p className="text-sm sm:text-base">
                    Our optional chat assistant (&ldquo;Kemi · AI Advisory Assistant&rdquo;) uses automated artificial intelligence to provide general overview answers about CISL services. Automated replies are for preliminary convenience only, may occasionally contain inaccuracies, and do not constitute binding pricing quotes, contractual warranties, legal advice, or official examination body rulings. Always verify formal terms directly with our Port Harcourt office via <strong>{CONTACT_INFO.email}</strong>.
                  </p>
                </section>

                <section className="space-y-3">
                  <h3 className="font-display text-xl font-semibold text-[#0B2545]">
                    4. Acceptable Use
                  </h3>
                  <p className="text-sm sm:text-base">
                    You agree not to misuse this website, including attempting to bypass security controls, send automated spam submissions, probe private endpoints, inject malicious code or prompt-injection attacks into our chat service, scrape personal data, or impersonate CISL staff or partner institutions.
                  </p>
                </section>

                <section className="space-y-3">
                  <h3 className="font-display text-xl font-semibold text-[#0B2545]">
                    5. Intellectual Property &amp; Third-Party Trademarks
                  </h3>
                  <p className="text-sm sm:text-base">
                    All original text, design layouts, editorial briefings, and the CISL logo on this website are the intellectual property of {CONTACT_INFO.companyName} and are protected under the <strong>Nigeria Copyright Act 2022</strong> and applicable international treaties.
                  </p>
                  <p className="text-sm sm:text-base">
                    Third-party institutional names, emblems, and product marks referenced on this website—including WAEC, Sidmach Technologies, British Council, Cambridge Assessment, Smart-Host Cyber Security USA, and Network USA (NUSA)—remain the sole trademarks of their respective owners and are used strictly to describe CISL&apos;s channel collaboration, preparation support, or educational alignment. Nothing on this website implies ownership of third-party marks. Rights holders may contact <strong>{CONTACT_INFO.email}</strong> for immediate attribution adjustments or takedown requests.
                  </p>
                </section>

                <section className="space-y-3">
                  <h3 className="font-display text-xl font-semibold text-[#0B2545]">
                    6. Warranties, Liability &amp; Statutory Consumer Rights
                  </h3>
                  <p className="text-sm sm:text-base">
                    This informational website is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;. To the fullest extent permitted by law, CISL excludes indirect or consequential loss arising from temporary website unavailability or reliance on general website articles. Nothing in these Terms excludes or limits liability for fraud, gross negligence, or any non-excludable consumer right under the <strong>Federal Competition and Consumer Protection Act (FCCPA) 2018</strong> or other mandatory applicable law.
                  </p>
                </section>

                <section className="space-y-3">
                  <h3 className="font-display text-xl font-semibold text-[#0B2545]">
                    7. Governing Law &amp; Dispute Resolution
                  </h3>
                  <p className="text-sm sm:text-base">
                    These Terms are governed by the laws of the <strong>Federal Republic of Nigeria</strong>. Parties will first seek good-faith amicable resolution via written notice to <strong>{CONTACT_INFO.email}</strong> within 30 days, failing which disputes shall be subject to the competent courts of Rivers State, Nigeria, without prejudice to mandatory statutory consumer protections in your jurisdiction.
                  </p>
                </section>

                <section className="space-y-3">
                  <h3 className="font-display text-xl font-semibold text-[#0B2545]">
                    8. Changes to These Terms
                  </h3>
                  <p className="text-sm sm:text-base">
                    We may revise these Terms periodically to reflect service or legal updates. The &ldquo;Last Updated&rdquo; date at the top of this page indicates the current effective version.
                  </p>
                </section>
              </div>
            )}

            {activeTab === 'cookies' && (
              <div className="space-y-8 max-w-[70ch]">
                <header className="space-y-2 border-b border-[#EEE8DE] pb-6">
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#C23B22] block">
                    Browser Storage Transparency
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B2545]">
                    Cookie &amp; Local Storage Policy
                  </h2>
                  <p className="text-xs text-[#4A5A70] tabular-nums">
                    Effective &amp; Last Updated: {POLICY_LAST_UPDATED_LABEL}
                  </p>
                </header>

                <section className="space-y-3">
                  <h3 className="font-display text-xl font-semibold text-[#0B2545]">
                    1. Privacy-First Architecture (Zero Ad Trackers)
                  </h3>
                  <p className="text-sm sm:text-base">
                    {CONTACT_INFO.companyName} is intentionally engineered to respect visitor privacy. We do <strong>not</strong> load third-party advertising pixels, behavioral marketing cookies, social media tracking scripts, or external Google Fonts CDN requests. Our typography is self-hosted directly from this website.
                  </p>
                </section>

                <section className="space-y-3">
                  <h3 className="font-display text-xl font-semibold text-[#0B2545]">
                    2. Exact Storage Technologies Used
                  </h3>
                  <div className="overflow-x-auto border border-[#E4DDD1] rounded-md">
                    <table className="w-full text-left text-xs sm:text-sm border-collapse">
                      <thead className="bg-[#FAF8F4] text-[#0B2545] border-b border-[#E4DDD1]">
                        <tr>
                          <th className="py-2.5 px-3 font-semibold">Technology / Key</th>
                          <th className="py-2.5 px-3 font-semibold">Provider</th>
                          <th className="py-2.5 px-3 font-semibold">Category</th>
                          <th className="py-2.5 px-3 font-semibold">Purpose &amp; Duration</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#EEE8DE]">
                        <tr>
                          <td className="py-2.5 px-3 font-medium text-[#0B2545]">cisl_privacy_preferences_v1 (localStorage)</td>
                          <td className="py-2.5 px-3">CISL Africa (First-Party)</td>
                          <td className="py-2.5 px-3">Strictly Necessary</td>
                          <td className="py-2.5 px-3">Remembers your privacy notice selection and optional AI assistant toggle. Persists until cleared by you.</td>
                        </tr>
                        <tr>
                          <td className="py-2.5 px-3 font-medium text-[#0B2545]">firebaseLocalStorageDb (IndexedDB)</td>
                          <td className="py-2.5 px-3">Google Firebase Auth</td>
                          <td className="py-2.5 px-3">Strictly Necessary (Admin Only)</td>
                          <td className="py-2.5 px-3">Used strictly when authorized CISL administrators sign in at the staff portal to maintain a verified session token. Not used to track public visitors.</td>
                        </tr>
                        <tr>
                          <td className="py-2.5 px-3 font-medium text-[#0B2545]">Analytics / Advertising Cookies</td>
                          <td className="py-2.5 px-3">None</td>
                          <td className="py-2.5 px-3">Not Used</td>
                          <td className="py-2.5 px-3">We do not set Google Analytics, Meta Pixel, LinkedIn Insight, or third-party marketing cookies.</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </section>

                <section className="space-y-3">
                  <h3 className="font-display text-xl font-semibold text-[#0B2545]">
                    3. Managing Your Preferences
                  </h3>
                  <p className="text-sm sm:text-base">
                    You can review or change your optional feature preferences (such as enabling or disabling the Kemi AI Advisory Assistant) at any time using the button below or via the &ldquo;Privacy Preferences&rdquo; link in our footer, and you may clear browser local storage through your browser settings at any time.
                  </p>
                  <button
                    type="button"
                    onClick={triggerOpenPrivacyPreferences}
                    className="bg-[#0B2545] hover:bg-[#07111F] text-white text-sm font-semibold px-5 py-2.5 rounded-md transition-colors cursor-pointer inline-flex items-center gap-2"
                  >
                    <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
                    <span>Open Privacy Preferences</span>
                  </button>
                </section>
              </div>
            )}

            {activeTab === 'refunds' && (
              <div className="space-y-8 max-w-[70ch]">
                <header className="space-y-2 border-b border-[#EEE8DE] pb-6">
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#C23B22] block">
                    Commercial Transparency
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B2545]">
                    Service Engagement, Cancellation &amp; Refund Policy
                  </h2>
                  <p className="text-xs text-[#4A5A70] tabular-nums">
                    Effective &amp; Last Updated: {POLICY_LAST_UPDATED_LABEL}
                  </p>
                </header>

                <section className="space-y-3">
                  <h3 className="font-display text-xl font-semibold text-[#0B2545]">
                    1. Enquiry-Only Website (Offline Invoicing)
                  </h3>
                  <p className="text-sm sm:text-base">
                    {CONTACT_INFO.companyName} does not collect online card payments, subscriptions, or automated renewals through this website. Every engagement begins with an enquiry, scope review, and a formal written Proposal or Service Agreement issued directly by our Port Harcourt office.
                  </p>
                </section>

                <section className="space-y-3">
                  <h3 className="font-display text-xl font-semibold text-[#0B2545]">
                    2. Pricing &amp; Delivery Transparency
                  </h3>
                  <p className="text-sm sm:text-base">
                    Before any invoice is issued, CISL provides an itemized written quote detailing deliverables, applicable Nigerian taxes (including VAT where applicable), hardware or licensing specifications, implementation timelines, and support responsibilities.
                  </p>
                </section>

                <section className="space-y-3">
                  <h3 className="font-display text-xl font-semibold text-[#0B2545]">
                    3. Rescheduling, Cancellations &amp; Refunds
                  </h3>
                  <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
                    <li>
                      <strong>Training &amp; Executive Workshops:</strong> Clients may request cohort rescheduling or cancellation in writing in accordance with the notice window stated in their booking agreement. Unused prepaid fees for cancelled sessions where no third-party venue or examination registration costs have been incurred are eligible for credit or pro-rata refund.
                    </li>
                    <li>
                      <strong>Third-Party Exam Registrations &amp; Software Licences:</strong> Once activated or registered with third-party examination or software providers (such as WAEC E-Study seat activations or international exam body registrations), refund eligibility is governed by the respective issuing body&apos;s published rules alongside our written agreement.
                    </li>
                    <li>
                      <strong>Hospitality Hardware &amp; Smart Locks:</strong> Defective or non-conforming hardware supplied by CISL is covered by the written manufacturer and commissioning warranty specified on your invoice and by your statutory rights regarding defective goods under the <strong>Federal Competition and Consumer Protection Act (FCCPA) 2018</strong>.
                    </li>
                  </ul>
                </section>

                <section className="space-y-3">
                  <h3 className="font-display text-xl font-semibold text-[#0B2545]">
                    4. Billing &amp; Support Enquiries
                  </h3>
                  <p className="text-sm sm:text-base">
                    For any engagement, invoice, rescheduling, or refund request, email <strong><a href={`mailto:${CONTACT_INFO.email}?subject=Engagement%20or%20Billing%20Enquiry`} className="text-[#C23B22] underline hover:text-[#A32F1A]">{CONTACT_INFO.email}</a></strong> or call <strong>{CONTACT_INFO.phones[0]}</strong> (Monday – Friday, 8:00 AM – 5:00 PM WAT).
                  </p>
                </section>
              </div>
            )}

            {activeTab === 'accessibility' && (
              <div className="space-y-8 max-w-[70ch]">
                <header className="space-y-2 border-b border-[#EEE8DE] pb-6">
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#C23B22] block">
                    Inclusion, Security &amp; IP Compliance
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B2545]">
                    Accessibility Statement, Security Disclosure &amp; Copyright Notice
                  </h2>
                  <p className="text-xs text-[#4A5A70] tabular-nums">
                    Effective &amp; Last Updated: {POLICY_LAST_UPDATED_LABEL}
                  </p>
                </header>

                <section className="space-y-3">
                  <h3 className="font-display text-xl font-semibold text-[#0B2545]">
                    1. Accessibility Commitment (WCAG 2.1 Level AA)
                  </h3>
                  <p className="text-sm sm:text-base">
                    {CONTACT_INFO.companyName} is committed to making our digital portal accessible to all visitors, including people using screen readers, keyboard-only navigation, voice control, or reduced-motion settings. We design and maintain this site targeting <strong>WCAG 2.1 Level AA</strong> conformance.
                  </p>
                  <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base">
                    <li>Semantic HTML landmarks, dynamic per-page titles, and a visible-on-focus &ldquo;Skip to main content&rdquo; link;</li>
                    <li>High-contrast text and interactive controls meeting WCAG AA 4.5:1 colour contrast thresholds;</li>
                    <li>Keyboard-accessible modals and lightboxes with focus management and Escape-to-close support;</li>
                    <li>Explicitly linked form labels, autocomplete hints, and screen-reader error announcements; and</li>
                    <li>Full respect for operating-system <code className="text-xs bg-[#FAF8F4] px-1.5 py-0.5 rounded border border-[#E4DDD1]">prefers-reduced-motion</code> preferences.</li>
                  </ul>
                  <p className="text-sm sm:text-base">
                    <strong>Accessibility Feedback &amp; Accommodations:</strong> If you encounter an accessibility barrier or need any CISL brief or form in an alternative format, email <strong><a href={`mailto:${CONTACT_INFO.email}?subject=Accessibility%20Support`} className="text-[#C23B22] underline hover:text-[#A32F1A]">{CONTACT_INFO.email}</a></strong> or call <strong>{CONTACT_INFO.phones[0]}</strong>. We aim to acknowledge accessibility reports within 3 business days.
                  </p>
                </section>

                <section id="security" className="space-y-3 pt-4 border-t border-[#EEE8DE] scroll-mt-24">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#087A55]">
                    <Lock className="w-4 h-4" aria-hidden="true" />
                    <span>Coordinated Vulnerability Disclosure</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#0B2545]">
                    2. Security Vulnerability Disclosure Policy
                  </h3>
                  <p className="text-sm sm:text-base">
                    We welcome responsible security reports from independent researchers. If you discover a security vulnerability affecting <strong>cisl.africa</strong> or our APIs, please report it privately to <strong><a href={`mailto:${CONTACT_INFO.email}?subject=Security%20Vulnerability%20Report`} className="text-[#C23B22] underline hover:text-[#A32F1A]">{CONTACT_INFO.email}</a></strong> with clear reproduction steps.
                  </p>
                  <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base">
                    <li>Do not access, modify, or exfiltrate personal data belonging to other visitors or clients;</li>
                    <li>Do not perform denial-of-service testing, automated spam floods, or social engineering against CISL personnel; and</li>
                    <li>Allow our engineering team reasonable time (up to 30 days) to investigate and remediate before public disclosure.</li>
                  </ul>
                </section>

                <section id="copyright" className="space-y-3 pt-4 border-t border-[#EEE8DE] scroll-mt-24">
                  <h3 className="font-display text-xl font-semibold text-[#0B2545]">
                    3. Copyright &amp; Trademark Takedown Procedure
                  </h3>
                  <p className="text-sm sm:text-base">
                    CISL respects the intellectual property rights of others under the <strong>Nigeria Copyright Act 2022</strong> and international copyright norms. If you believe any photograph, article, or institutional mark on this website infringes your copyright or trademark rights, please send a written notice to <strong><a href={`mailto:${CONTACT_INFO.email}?subject=IP%20Takedown%20Notice`} className="text-[#C23B22] underline hover:text-[#A32F1A]">{CONTACT_INFO.email}</a></strong> specifying:
                  </p>
                  <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base">
                    <li>Your full name, organization, and contact details;</li>
                    <li>The exact URL or description of the material in question; and</li>
                    <li>Proof of ownership or authorization to act on behalf of the rights holder.</li>
                  </ul>
                  <p className="text-sm sm:text-base">
                    Verified requests are reviewed and addressed promptly.
                  </p>
                </section>
              </div>
            )}
          </article>

          {/* Corporate Identity & Quick Contact Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-[#E4DDD1] rounded-lg p-6 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#087A55]">
                <Building2 className="w-4 h-4" aria-hidden="true" />
                <span>Corporate Identification</span>
              </div>
              <h3 className="font-display text-lg font-semibold text-[#0B2545]">
                {CONTACT_INFO.companyName}
              </h3>
              <dl className="space-y-2.5 text-xs sm:text-sm text-[#334660] border-t border-[#EEE8DE] pt-3">
                <div>
                  <dt className="font-semibold text-[#0B2545]">Trading Name</dt>
                  <dd>{CONTACT_INFO.tradingName}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#0B2545]">Registered Office</dt>
                  <dd>{CONTACT_INFO.address}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#0B2545]">Jurisdiction</dt>
                  <dd>{CONTACT_INFO.jurisdiction}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#0B2545]">CAC RC Number</dt>
                  <dd className="tabular-nums font-medium text-[#0B2545]">
                    {CONTACT_INFO.cacRcNumber}
                    <span className="block text-xs font-normal text-[#4A5A70]">
                      Incorporated {CONTACT_INFO.incorporationDate}
                    </span>
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#0B2545]">Tax Identification Number (TIN)</dt>
                  <dd className="tabular-nums font-medium text-[#0B2545]">{CONTACT_INFO.tin}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#0B2545]">Privacy &amp; Compliance Desk</dt>
                  <dd>
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className="text-[#C23B22] font-semibold hover:text-[#A32F1A] underline"
                    >
                      {CONTACT_INFO.email}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="bg-[#0B2545] text-white rounded-lg p-6 space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#EF5A3F]">
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Exercise Your Rights</span>
              </div>
              <p className="text-sm text-slate-200 leading-relaxed">
                Need a copy of your enquiry data, want your details erased, or have a compliance question? Contact our Port Harcourt privacy desk directly.
              </p>
              <div className="flex flex-col gap-2 pt-1">
                <a
                  href={`mailto:${CONTACT_INFO.email}?subject=Data%20Rights%20%2F%20Compliance%20Request`}
                  className="bg-[#C23B22] hover:bg-[#A32F1A] text-white text-xs font-semibold px-4 py-2.5 rounded-md text-center transition-colors"
                >
                  Email Privacy Desk ({CONTACT_INFO.email})
                </a>
                <button
                  type="button"
                  onClick={triggerOpenPrivacyPreferences}
                  className="border border-slate-400/50 hover:border-white text-white text-xs font-semibold px-4 py-2.5 rounded-md text-center transition-colors cursor-pointer"
                >
                  Manage Privacy Preferences
                </button>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
