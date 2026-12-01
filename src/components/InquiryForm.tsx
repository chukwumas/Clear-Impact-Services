/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { X, Send, CheckCircle2, ArrowRight, ArrowLeft, ShieldCheck } from 'lucide-react';
import { InquirySubmission } from '../types';

interface InquiryFormProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
}

export default function InquiryForm({ isOpen, onClose, initialService = '' }: InquiryFormProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [fullName, setFullName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceCategory, setServiceCategory] = useState(initialService);
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (isOpen) {
      setServiceCategory(initialService || '');
    }
  }, [initialService, isOpen]);

  if (!isOpen) return null;

  const validateStep1 = () => {
    const errs: Record<string, string> = {};
    if (!fullName.trim()) errs.fullName = 'Full name is required';
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) errs.email = 'Valid email address is required';
    if (!phone.trim()) errs.phone = 'Phone or WhatsApp number is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep1()) {
      setStep(2);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!serviceCategory.trim()) errs.serviceCategory = 'Please choose the business area for your enquiry';
    if (!message.trim()) errs.message = 'Please briefly describe what you need help with';
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const submission: InquirySubmission = {
        id: 'inq_' + Math.random().toString(36).slice(2, 11),
        timestamp: new Date().toLocaleString(),
        fullName,
        organization: organization || '[Individual]',
        email,
        phone,
        serviceCategory,
        message,
        status: 'New'
      };

      try {
        const existingStr = localStorage.getItem('clear_impact_inquiries');
        const existing: InquirySubmission[] = existingStr ? JSON.parse(existingStr) : [];
        existing.unshift(submission);
        localStorage.setItem('clear_impact_inquiries', JSON.stringify(existing));
      } catch {
        // Storage quota fallback
      }

      setIsSubmitting(false);
      setIsSuccess(true);
    }, 600);
  };

  const handleResetAndClose = () => {
    setFullName('');
    setOrganization('');
    setEmail('');
    setPhone('');
    setServiceCategory('');
    setMessage('');
    setStep(1);
    setIsSuccess(false);
    setErrors({});
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-[#07111F]/70 flex items-center justify-center p-4 animate-fade-in font-sans"
      onClick={handleResetAndClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="inquiry-modal-title"
        className="relative bg-white text-[#0B2545] rounded-lg max-w-xl w-full shadow-2xl border border-[#E4DDD1] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#0B2545] text-white px-6 py-5 flex items-center justify-between">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#EF5A3F] block">
              Consultation & Proposal Desk
            </span>
            <h3 id="inquiry-modal-title" className="font-display text-lg font-bold tracking-tight text-white mt-0.5">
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
              2. Service Area & Brief
            </div>
          </div>
        )}

        <div className="p-6 sm:p-8">
          {isSuccess ? (
            <div className="py-6 text-center space-y-4 animate-fade-in">
              <div className="w-14 h-14 rounded-full bg-[#087A55]/10 text-[#087A55] mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h4 className="font-display text-xl font-bold text-[#0B2545]">
                Enquiry Logged
              </h4>
              <p className="text-sm text-[#4A5A70] max-w-sm mx-auto leading-relaxed">
                Thank you, <span className="font-semibold text-[#0B2545]">{fullName}</span>. Our team has recorded your request regarding{' '}
                <span className="font-semibold text-[#EF5A3F]">{serviceCategory}</span> and will follow up promptly.
              </p>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="bg-[#0B2545] hover:bg-[#07111F] text-white font-semibold text-sm py-2.5 px-6 rounded-md transition-colors cursor-pointer mt-2"
              >
                Done
              </button>
            </div>
          ) : step === 1 ? (
            <form onSubmit={handleNextStep} className="space-y-4 text-left">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A5A70] mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full text-sm rounded-md px-3.5 py-2.5 border border-[#D7CFC2] bg-[#FAF8F4] text-[#0B2545]"
                />
                {errors.fullName && <p className="text-xs text-red-600 mt-1">{errors.fullName}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A5A70] mb-1.5">
                  Organization / School / Hotel
                </label>
                <input
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="Optional organization or institution name"
                  className="w-full text-sm rounded-md px-3.5 py-2.5 border border-[#D7CFC2] bg-[#FAF8F4] text-[#0B2545]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A5A70] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@organization.com"
                    className="w-full text-sm rounded-md px-3.5 py-2.5 border border-[#D7CFC2] bg-[#FAF8F4] text-[#0B2545]"
                  />
                  {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A5A70] mb-1.5">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 0803 776 2620"
                    className="w-full text-sm rounded-md px-3.5 py-2.5 border border-[#D7CFC2] bg-[#FAF8F4] text-[#0B2545]"
                  />
                  {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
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
            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A5A70] mb-1.5">
                  Business Area / Service *
                </label>
                <select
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
                {errors.serviceCategory && <p className="text-xs text-red-600 mt-1">{errors.serviceCategory}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A5A70] mb-1.5">
                  Project or Training Requirements *
                </label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your goals, timeline, school, organization, or hotel size, or training cohort needs..."
                  className="w-full text-sm rounded-md p-3.5 border border-[#D7CFC2] bg-[#FAF8F4] text-[#0B2545] resize-none"
                />
                {errors.message && <p className="text-xs text-red-600 mt-1">{errors.message}</p>}
              </div>

              <div className="flex gap-3 pt-2">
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
                  className="w-2/3 bg-[#EF5A3F] hover:bg-[#D9482E] text-white font-semibold text-sm py-3 rounded-md transition-colors cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <span>{isSubmitting ? 'Submitting...' : 'Submit Enquiry'}</span>
                  <Send className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center justify-center gap-1.5 text-xs text-[#4A5A70] pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#087A55]" />
                <span>Handled directly by the Clear Impact Services advisory team.</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
