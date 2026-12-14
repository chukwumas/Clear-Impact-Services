/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { X, Send, CheckCircle2, ArrowRight, ArrowLeft, ShieldCheck, MessageSquare } from 'lucide-react';
import { PageId } from '../types';
import { submitInquiryToCloud } from '../lib/firestoreStore';
import { MARKETING_OPT_IN_LABEL } from '../lib/privacy';
import { buildEnquiryWhatsAppUrl } from '../utils/sanitize';
import { useAccessibleModal } from '../utils/useAccessibleModal';

interface InquiryFormProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
  setActivePage?: (page: PageId) => void;
}

export default function InquiryForm({
  isOpen,
  onClose,
  initialService = '',
  setActivePage
}: InquiryFormProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [fullName, setFullName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceCategory, setServiceCategory] = useState(initialService);
  const [message, setMessage] = useState('');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [marketingOptIn, setMarketingOptIn] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [referenceId, setReferenceId] = useState('');
  const [confirmationNote, setConfirmationNote] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setServiceCategory(initialService || '');
    }
  }, [initialService, isOpen]);

  const handleResetAndClose = useCallback(() => {
    setFullName('');
    setOrganization('');
    setEmail('');
    setPhone('');
    setServiceCategory('');
    setMessage('');
    setPrivacyAccepted(false);
    setMarketingOptIn(false);
    setHoneypot('');
    setStep(1);
    setIsSuccess(false);
    setReferenceId('');
    setConfirmationNote('');
    setSubmitError('');
    setErrors({});
    onClose();
  }, [onClose]);

  useAccessibleModal(isOpen, handleResetAndClose, modalRef);

  if (!isOpen) return null;

  const openLegalPage = (page: PageId) => {
    handleResetAndClose();
    if (setActivePage) {
      setActivePage(page);
    }
  };

  const validateStep1 = () => {
    const errs: Record<string, string> = {};
    if (!fullName.trim()) errs.fullName = 'Full name is required.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    if (phone.trim().length > 0 && phone.trim().length < 5) {
      errs.phone = 'If provided, phone number must be at least 5 characters.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep1()) {
      setStep(2);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!serviceCategory.trim()) errs.serviceCategory = 'Please choose the business area for your enquiry.';
    if (!message.trim()) errs.message = 'Please briefly describe what you need help with.';
    if (!privacyAccepted) {
      errs.privacyAccepted = 'Please confirm the Privacy Policy & eligibility notice before submitting.';
    }
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setIsSubmitting(true);
    setSubmitError('');

    try {
      const result = await submitInquiryToCloud({
        fullName,
        organization,
        email,
        phone,
        serviceCategory,
        message,
        source: 'modal',
        privacyAccepted: true,
        marketingOptIn,
        guardianConfirmed: true,
        honeypot
      });
      setReferenceId(result.id);
      setConfirmationNote(result.emailMessage);
      setIsSuccess(true);
    } catch (err: any) {
      setSubmitError(
        err?.message && !String(err.message).startsWith('{')
          ? err.message
          : 'We could not log your enquiry right now. Please try again or email info@cisl.africa directly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-[#07111F]/70 flex items-center justify-center p-4 animate-fade-in font-sans"
      onClick={handleResetAndClose}
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="inquiry-modal-title"
        tabIndex={-1}
        className="relative bg-white text-[#0B2545] rounded-lg max-w-xl w-full shadow-2xl border border-[#E4DDD1] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#0B2545] text-white px-6 py-5 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#EF5A3F] block">
              Consultation &amp; Proposal Desk
            </span>
            <h3 id="inquiry-modal-title" className="font-display text-lg font-semibold tracking-tight text-white mt-0.5">
              Start an Enquiry
            </h3>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close enquiry modal"
            className="p-1.5 rounded-md text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Indicator */}
        {!isSuccess && (
          <div className="flex border-b border-[#E4DDD1] text-xs font-semibold bg-[#FAF8F4]">
            <div className={`flex-1 py-3 px-4 text-center border-r border-[#E4DDD1] ${
              step === 1 ? 'text-[#0B2545] bg-white' : 'text-[#4A5A70]'
            }`}>
              1. Your Details
            </div>
            <div className={`flex-1 py-3 px-4 text-center ${
              step === 2 ? 'text-[#0B2545] bg-white' : 'text-[#4A5A70]'
            }`}>
              2. Service Area &amp; Brief
            </div>
          </div>
        )}

        <div className="p-6 sm:p-8 max-h-[82vh] overflow-y-auto">
          {isSuccess ? (
            <div className="py-6 text-center space-y-4 animate-fade-in" role="status" aria-live="polite">
              <div className="w-14 h-14 rounded-full bg-[#087A55]/10 text-[#087A55] mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
              </div>
              <h4 className="font-display text-xl font-bold text-[#0B2545]">
                Enquiry Received
              </h4>
              <p className="text-sm text-[#4A5A70] max-w-sm mx-auto leading-relaxed">
                Thank you, <span className="font-semibold text-[#0B2545]">{fullName}</span>. Your request regarding{' '}
                <span className="font-semibold text-[#C23B22]">{serviceCategory}</span> has been recorded.
              </p>
              {confirmationNote && (
                <p className="text-xs text-[#334660] max-w-sm mx-auto leading-relaxed bg-[#FAF8F4] border border-[#E4DDD1] rounded-md px-3.5 py-2.5">
                  {confirmationNote}
                </p>
              )}
              {referenceId && (
                <p className="text-[11px] text-[#4A5A70] tabular-nums">
                  Reference: <span className="font-semibold text-[#0B2545]">{referenceId}</span>
                </p>
              )}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-2.5">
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
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#087A55] hover:bg-[#066345] text-white font-semibold text-sm py-2.5 px-5 rounded-md transition-colors"
                >
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  <span>Also Send via WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="w-full sm:w-auto bg-[#0B2545] hover:bg-[#07111F] text-white font-semibold text-sm py-2.5 px-6 rounded-md transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
              <p className="text-[11px] text-[#4A5A70] max-w-xs mx-auto">
                Optional: open WhatsApp with your enquiry details pre-filled for faster desk follow-up.
              </p>
            </div>
          ) : step === 1 ? (
            <form onSubmit={handleNextStep} className="space-y-4 text-left" noValidate>
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="modal-company-website">Website</label>
                <input
                  id="modal-company-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div>
                <label
                  htmlFor="modal-full-name"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#4A5A70] mb-1.5"
                >
                  Full Name *
                </label>
                <input
                  id="modal-full-name"
                  type="text"
                  autoComplete="name"
                  required
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? 'modal-full-name-error' : undefined}
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    setErrors((prev) => ({ ...prev, fullName: '' }));
                  }}
                  placeholder="Enter your full name"
                  maxLength={120}
                  className="w-full text-sm rounded-md px-3.5 py-2.5 border border-[#D7CFC2] bg-[#FAF8F4] text-[#0B2545]"
                />
                {errors.fullName && (
                  <p id="modal-full-name-error" role="alert" className="text-xs text-red-700 font-medium mt-1">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="modal-organization"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#4A5A70] mb-1.5"
                >
                  Organization / School / Hotel <span className="font-normal normal-case">(optional)</span>
                </label>
                <input
                  id="modal-organization"
                  type="text"
                  autoComplete="organization"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="Optional organization or institution name"
                  maxLength={160}
                  className="w-full text-sm rounded-md px-3.5 py-2.5 border border-[#D7CFC2] bg-[#FAF8F4] text-[#0B2545]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="modal-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#4A5A70] mb-1.5"
                  >
                    Email Address *
                  </label>
                  <input
                    id="modal-email"
                    type="email"
                    autoComplete="email"
                    required
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'modal-email-error' : undefined}
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setErrors((prev) => ({ ...prev, email: '' }));
                    }}
                    placeholder="name@organization.com"
                    maxLength={254}
                    className="w-full text-sm rounded-md px-3.5 py-2.5 border border-[#D7CFC2] bg-[#FAF8F4] text-[#0B2545]"
                  />
                  {errors.email && (
                    <p id="modal-email-error" role="alert" className="text-xs text-red-700 font-medium mt-1">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="modal-phone"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#4A5A70] mb-1.5"
                  >
                    Phone / WhatsApp <span className="font-normal normal-case">(optional)</span>
                  </label>
                  <input
                    id="modal-phone"
                    type="tel"
                    autoComplete="tel"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'modal-phone-error' : undefined}
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      setErrors((prev) => ({ ...prev, phone: '' }));
                    }}
                    placeholder="e.g. 0803 776 2620"
                    maxLength={40}
                    className="w-full text-sm rounded-md px-3.5 py-2.5 border border-[#D7CFC2] bg-[#FAF8F4] text-[#0B2545]"
                  />
                  {errors.phone && (
                    <p id="modal-phone-error" role="alert" className="text-xs text-red-700 font-medium mt-1">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-[#0B2545] hover:bg-[#07111F] text-white font-semibold text-sm py-3 rounded-md transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>Continue to Service Scope</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-left" noValidate>
              {submitError && (
                <div role="alert" className="p-3 rounded-md bg-red-50 border border-red-200 text-xs text-red-800 font-semibold">
                  {submitError}
                </div>
              )}

              <div>
                <label
                  htmlFor="modal-service-category"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#4A5A70] mb-1.5"
                >
                  Business Area / Service *
                </label>
                <select
                  id="modal-service-category"
                  required
                  aria-invalid={Boolean(errors.serviceCategory)}
                  aria-describedby={errors.serviceCategory ? 'modal-service-error' : undefined}
                  value={serviceCategory}
                  onChange={(e) => {
                    setServiceCategory(e.target.value);
                    setErrors((prev) => ({ ...prev, serviceCategory: '' }));
                  }}
                  className="w-full text-sm font-medium rounded-md px-3.5 py-2.5 border border-[#D7CFC2] bg-[#FAF8F4] text-[#0B2545] cursor-pointer"
                >
                  <option value="">Select a business area...</option>
                  <optgroup label="Core Business Areas">
                    <option value="Education & Assessment Solutions">Education &amp; Assessment (WAEC E-Study, CBT, STEM, IELTS &amp; TKT)</option>
                    <option value="Corporate Advisory">Corporate Advisory (Consulting, Training, Cybersecurity &amp; Branding)</option>
                    <option value="Youth Development & Initiatives">Youth Development &amp; Initiatives (STEM Challenges &amp; Teen Talent)</option>
                    <option value="Hospitality Solutions">Hospitality Solutions (Smart Locks, PMS, Setup &amp; Staff Training)</option>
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
                {errors.serviceCategory && (
                  <p id="modal-service-error" role="alert" className="text-xs text-red-700 font-medium mt-1">
                    {errors.serviceCategory}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="modal-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#4A5A70] mb-1.5"
                >
                  Project or Training Requirements *
                </label>
                <textarea
                  id="modal-message"
                  rows={4}
                  required
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'modal-message-error' : undefined}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    setErrors((prev) => ({ ...prev, message: '' }));
                  }}
                  placeholder="Share your goals, timeline, school, organization, or hotel size, or training cohort needs..."
                  maxLength={2000}
                  className="w-full text-sm rounded-md p-3.5 border border-[#D7CFC2] bg-[#FAF8F4] text-[#0B2545] resize-none"
                />
                {errors.message && (
                  <p id="modal-message-error" role="alert" className="text-xs text-red-700 font-medium mt-1">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Privacy Purpose & Unbundled Consent Checkboxes */}
              <div className="p-3.5 rounded-md bg-[#FAF8F4] border border-[#E4DDD1] space-y-3 text-xs text-[#334660]">
                <p className="leading-relaxed">
                  <strong>How we use your details:</strong> Clear Impact Services Limited uses this information solely to respond to your enquiry and prepare requested proposals. We do not sell your data.
                </p>

                <label htmlFor="modal-privacy-accepted" className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    id="modal-privacy-accepted"
                    type="checkbox"
                    checked={privacyAccepted}
                    onChange={(e) => {
                      setPrivacyAccepted(e.target.checked);
                      setErrors((prev) => ({ ...prev, privacyAccepted: '' }));
                    }}
                    aria-invalid={Boolean(errors.privacyAccepted)}
                    className="mt-0.5 h-4 w-4 accent-[#0B2545] cursor-pointer shrink-0"
                  />
                  <span className="leading-relaxed">
                    I confirm I am at least 18 years old (or an authorized parent, guardian, or institutional representative) and have read the{' '}
                    <button
                      type="button"
                      onClick={() => openLegalPage('privacy')}
                      className="text-[#C23B22] font-semibold underline hover:text-[#A32F1A] cursor-pointer"
                    >
                      Privacy Policy
                    </button>{' '}
                    and{' '}
                    <button
                      type="button"
                      onClick={() => openLegalPage('terms')}
                      className="text-[#C23B22] font-semibold underline hover:text-[#A32F1A] cursor-pointer"
                    >
                      Terms of Use
                    </button>
                    . *
                  </span>
                </label>
                {errors.privacyAccepted && (
                  <p role="alert" className="text-xs text-red-700 font-medium">
                    {errors.privacyAccepted}
                  </p>
                )}

                <label htmlFor="modal-marketing-opt-in" className="flex items-start gap-2.5 cursor-pointer pt-1 border-t border-[#E4DDD1]">
                  <input
                    id="modal-marketing-opt-in"
                    type="checkbox"
                    checked={marketingOptIn}
                    onChange={(e) => setMarketingOptIn(e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-[#0B2545] cursor-pointer shrink-0"
                  />
                  <span className="leading-relaxed text-[#4A5A70]">{MARKETING_OPT_IN_LABEL}</span>
                </label>
              </div>

              <div className="flex gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="w-1/3 border border-[#D7CFC2] bg-white hover:bg-[#FAF8F4] text-[#0B2545] font-semibold text-sm py-3 rounded-md transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-2/3 bg-[#C23B22] hover:bg-[#A32F1A] text-white font-semibold text-sm py-3 rounded-md transition-colors cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <span>{isSubmitting ? 'Submitting...' : 'Submit Enquiry'}</span>
                  <Send className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center justify-center gap-1.5 text-xs text-[#4A5A70] pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#087A55]" aria-hidden="true" />
                <span>Handled directly by the Clear Impact Services advisory team.</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
