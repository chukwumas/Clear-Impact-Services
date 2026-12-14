/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { MapPin, MessageSquare, CheckCircle2, Send, ShieldCheck, ArrowRight } from 'lucide-react';
import { PageId } from '../types';
import { CONTACT_INFO } from '../data';
import { submitInquiryToCloud } from '../lib/firestoreStore';
import { MARKETING_OPT_IN_LABEL } from '../lib/privacy';
import { buildEnquiryWhatsAppUrl } from '../utils/sanitize';
import ScrollReveal from '../components/ScrollReveal';

interface ContactViewProps {
  setActivePage?: (page: PageId) => void;
}

export default function ContactView({ setActivePage }: ContactViewProps) {
  const [fullName, setFullName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceCategory, setServiceCategory] = useState('');
  const [message, setMessage] = useState('');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [marketingOptIn, setMarketingOptIn] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [referenceId, setReferenceId] = useState('');
  const [confirmationNote, setConfirmationNote] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !serviceCategory.trim() || !message.trim()) {
      setError('Please complete all required fields marked with an asterisk (*), including your email, business area, and brief.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (phone.trim().length > 0 && phone.trim().length < 5) {
      setError('If provided, please enter a valid phone or WhatsApp number (at least 5 characters).');
      return;
    }
    if (!privacyAccepted) {
      setError('Please confirm that you have read our Privacy Policy and Terms of Use before submitting.');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      const result = await submitInquiryToCloud({
        fullName,
        organization,
        email,
        phone,
        serviceCategory,
        message,
        source: 'contact_page',
        privacyAccepted: true,
        marketingOptIn,
        guardianConfirmed: true,
        honeypot
      });
      setReferenceId(result.id);
      setConfirmationNote(result.emailMessage);
      setIsSuccess(true);
    } catch (err: any) {
      setError(
        err?.message && !String(err.message).startsWith('{')
          ? err.message
          : 'Unable to submit your enquiry right now. Please try again or email info@cisl.africa directly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFullName('');
    setOrganization('');
    setEmail('');
    setPhone('');
    setServiceCategory('');
    setMessage('');
    setPrivacyAccepted(false);
    setMarketingOptIn(false);
    setHoneypot('');
    setReferenceId('');
    setConfirmationNote('');
    setIsSuccess(false);
  };

  return (
    <div className="animate-fade-in font-sans text-[#0B2545]">
      <section className="bg-[#0B2545] text-white py-16 sm:py-20 border-b border-[#183862]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-4">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#EF5A3F] block">
            Contact &amp; Enquiries
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white">
            Speak With Our Team
          </h1>
          <p className="text-base text-slate-300 max-w-2xl leading-relaxed">
            Reach our Port Harcourt headquarters for Education &amp; Assessment systems, Corporate Advisory programmes, Youth Development initiatives, or Hospitality Solutions.
          </p>
        </div>
      </section>

      <section className="bg-[#FAF8F4] py-16 sm:py-20">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 text-left">
          {/* Consultation Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-[#E4DDD1] rounded-lg p-6 sm:p-10">
              {isSuccess ? (
                <div className="py-8 space-y-4 text-center animate-fade-in" role="status" aria-live="polite">
                  <div className="w-14 h-14 rounded-full bg-[#087A55]/10 text-[#087A55] mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-[#0B2545]">
                    Enquiry Received
                  </h2>
                  <p className="text-sm text-[#4A5A70] max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="font-semibold text-[#0B2545]">{fullName}</span>. Our advisory team for{' '}
                    <span className="text-[#C23B22] font-semibold">{serviceCategory}</span> has recorded your message.
                  </p>
                  {confirmationNote && (
                    <p className="text-xs text-[#334660] max-w-md mx-auto leading-relaxed bg-[#FAF8F4] border border-[#E4DDD1] rounded-md px-4 py-3">
                      {confirmationNote}
                    </p>
                  )}
                  {referenceId && (
                    <p className="text-xs text-[#4A5A70] tabular-nums">
                      Reference: <span className="font-semibold text-[#0B2545]">{referenceId}</span>
                    </p>
                  )}
                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a
                      href={buildEnquiryWhatsAppUrl({
                        referenceId,
                        fullName,
                        organization,
                        email,
                        phone,
                        serviceCategory,
                        message
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#087A55] hover:bg-[#066345] text-white font-semibold text-sm py-3 px-6 rounded-md transition-colors"
                    >
                      <MessageSquare className="w-4 h-4" aria-hidden="true" />
                      <span>Also Send via WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="w-full sm:w-auto bg-[#0B2545] hover:bg-[#07111F] text-white font-semibold text-sm py-3 px-6 rounded-md transition-colors cursor-pointer"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                  <p className="text-[11px] text-[#4A5A70] max-w-sm mx-auto">
                    Optional: open WhatsApp with your enquiry details pre-filled for immediate desk follow-up.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="contact-company-website">Website</label>
                    <input
                      id="contact-company-website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  <div className="space-y-1">
                    <h2 className="font-display text-2xl font-bold text-[#0B2545]">
                      Send an Enquiry
                    </h2>
                    <p className="text-sm text-[#4A5A70]">
                      Choose the division or service relevant to your organization and outline your requirements.
                    </p>
                  </div>

                  {error && (
                    <div role="alert" className="p-3.5 rounded-md bg-red-50 border border-red-200 text-xs text-red-800 font-semibold">
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-full-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#4A5A70] mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-full-name"
                        type="text"
                        autoComplete="name"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your full name"
                        maxLength={120}
                        className="w-full text-sm rounded-md px-3.5 py-2.5 border border-[#D7CFC2] bg-[#FAF8F4] text-[#0B2545]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-organization"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#4A5A70] mb-1.5"
                      >
                        Organization / School / Hotel <span className="font-normal normal-case">(optional)</span>
                      </label>
                      <input
                        id="contact-organization"
                        type="text"
                        autoComplete="organization"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder="Optional organization name"
                        maxLength={160}
                        className="w-full text-sm rounded-md px-3.5 py-2.5 border border-[#D7CFC2] bg-[#FAF8F4] text-[#0B2545]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#4A5A70] mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@organization.com"
                        maxLength={254}
                        className="w-full text-sm rounded-md px-3.5 py-2.5 border border-[#D7CFC2] bg-[#FAF8F4] text-[#0B2545]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#4A5A70] mb-1.5"
                      >
                        Phone / WhatsApp <span className="font-normal normal-case">(optional)</span>
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. 0803 776 2620"
                        maxLength={40}
                        className="w-full text-sm rounded-md px-3.5 py-2.5 border border-[#D7CFC2] bg-[#FAF8F4] text-[#0B2545]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service-category"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#4A5A70] mb-1.5"
                    >
                      Business Area / Service *
                    </label>
                    <select
                      id="contact-service-category"
                      required
                      value={serviceCategory}
                      onChange={(e) => setServiceCategory(e.target.value)}
                      className="w-full text-sm font-medium rounded-md px-3.5 py-2.5 border border-[#D7CFC2] bg-[#FAF8F4] text-[#0B2545] cursor-pointer"
                    >
                      <option value="">Select a business area...</option>
                      <optgroup label="Core Business Areas">
                        <option value="Education & Assessment Solutions">Education &amp; Assessment (WAEC E-Study, CBT, STEM, IELTS &amp; TKT)</option>
                        <option value="Corporate Advisory">Corporate Advisory (Consulting, Training, Cybersecurity &amp; Branding)</option>
                        <option value="Youth Development & Initiatives">Youth Development &amp; Initiatives (STEM Challenges &amp; Teen Talent)</option>
                        <option value="Hospitality Solutions">Hospitality Solutions (Smart Locks, PMS, Setup &amp; Training)</option>
                      </optgroup>
                      <optgroup label="Specific Services">
                        <option value="Educational & Digital Learning Services">Educational &amp; Digital Learning Services</option>
                        <option value="International Examination Support">International Examination Support (IELTS / Cambridge TKT)</option>
                        <option value="Corporate Consulting & Professional Training">Corporate Consulting &amp; Professional Training</option>
                        <option value="Cybersecurity & Technology Services">Cybersecurity &amp; Technology Services</option>
                        <option value="Media, Branding & Creative Services">Media, Branding &amp; Creative Services</option>
                        <option value="Total Hospitality Solutions">Total Hospitality Solutions</option>
                      </optgroup>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#4A5A70] mb-1.5"
                    >
                      Project or Training Details *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Briefly describe your goals, timeline, or number of candidates, staff, or rooms..."
                      maxLength={2000}
                      className="w-full text-sm rounded-md p-3.5 border border-[#D7CFC2] bg-[#FAF8F4] text-[#0B2545] resize-none"
                    />
                  </div>

                  {/* Privacy Purpose & Unbundled Consent Checkboxes */}
                  <div className="p-4 rounded-md bg-[#FAF8F4] border border-[#E4DDD1] space-y-3 text-xs text-[#334660]">
                    <p className="leading-relaxed">
                      <strong>Data Notice:</strong> {CONTACT_INFO.companyName} uses the details you provide solely to respond to your enquiry and scope requested services. We never sell personal data.
                    </p>

                    <label htmlFor="contact-privacy-accepted" className="flex items-start gap-2.5 cursor-pointer">
                      <input
                        id="contact-privacy-accepted"
                        type="checkbox"
                        checked={privacyAccepted}
                        onChange={(e) => setPrivacyAccepted(e.target.checked)}
                        className="mt-0.5 h-4 w-4 accent-[#0B2545] cursor-pointer shrink-0"
                      />
                      <span className="leading-relaxed">
                        I confirm I am at least 18 years old (or an authorized parent, guardian, or institutional representative) and have read the{' '}
                        <button
                          type="button"
                          onClick={() => setActivePage?.('privacy')}
                          className="text-[#C23B22] font-semibold underline hover:text-[#A32F1A] cursor-pointer"
                        >
                          Privacy Policy
                        </button>{' '}
                        and{' '}
                        <button
                          type="button"
                          onClick={() => setActivePage?.('terms')}
                          className="text-[#C23B22] font-semibold underline hover:text-[#A32F1A] cursor-pointer"
                        >
                          Terms of Use
                        </button>
                        . *
                      </span>
                    </label>

                    <label htmlFor="contact-marketing-opt-in" className="flex items-start gap-2.5 cursor-pointer pt-1.5 border-t border-[#E4DDD1]">
                      <input
                        id="contact-marketing-opt-in"
                        type="checkbox"
                        checked={marketingOptIn}
                        onChange={(e) => setMarketingOptIn(e.target.checked)}
                        className="mt-0.5 h-4 w-4 accent-[#0B2545] cursor-pointer shrink-0"
                      />
                      <span className="leading-relaxed text-[#4A5A70]">{MARKETING_OPT_IN_LABEL}</span>
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#C23B22] hover:bg-[#A32F1A] text-white font-semibold text-sm py-3.5 rounded-md transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    <span>{isSubmitting ? 'Submitting...' : 'Submit Enquiry'}</span>
                    <Send className="w-4 h-4" />
                  </button>

                  <div className="flex items-center justify-center gap-2 text-xs text-[#4A5A70] pt-1">
                    <ShieldCheck className="w-4 h-4 text-[#087A55]" aria-hidden="true" />
                    <span>Handled directly by the Clear Impact Services Limited office.</span>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Verified Office Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#E4DDD1] rounded-lg p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#C23B22] uppercase tracking-[0.12em]">
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>Headquarters</span>
              </div>
              <h3 className="font-display text-xl font-semibold text-[#0B2545]">
                Port Harcourt Office
              </h3>
              <p className="text-sm text-[#334660] leading-relaxed">
                {CONTACT_INFO.address}
              </p>

              <div className="pt-4 border-t border-[#EEE8DE] space-y-2.5 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#4A5A70]">Primary Line:</span>
                  <a href={`tel:${CONTACT_INFO.phones[0]}`} className="font-semibold text-[#0B2545] hover:text-[#C23B22]">
                    {CONTACT_INFO.phones[0]}
                  </a>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#4A5A70]">Alternate Line:</span>
                  <a href={`tel:${CONTACT_INFO.phones[1]}`} className="font-semibold text-[#0B2545] hover:text-[#C23B22]">
                    {CONTACT_INFO.phones[1]}
                  </a>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#4A5A70]">Email:</span>
                  <a href={`mailto:${CONTACT_INFO.email}`} className="font-semibold text-[#0B2545] hover:text-[#C23B22] break-all">
                    {CONTACT_INFO.email}
                  </a>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#4A5A70]">Hours:</span>
                  <span className="text-[#0B2545] font-medium">Mon – Fri, 8:00 AM – 5:00 PM WAT</span>
                </div>
              </div>
            </div>

            <div className="bg-[#0B2545] text-white rounded-lg p-6 sm:p-8 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-emerald-400">
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp Desk</span>
              </div>
              <h4 className="font-display text-xl font-semibold">
                Direct Advisory Messaging
              </h4>
              <p className="text-sm text-slate-300 leading-relaxed">
                Connect directly with our office for software walkthroughs, training group enquiries, youth programme coordination, or hotel assessments.
              </p>
              <a
                href={CONTACT_INFO.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#C23B22] hover:bg-[#A32F1A] text-white font-semibold text-sm py-2.5 px-5 rounded-md transition-colors mt-1"
              >
                <span>Open WhatsApp Desk</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
