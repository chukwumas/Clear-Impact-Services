/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { MapPin, MessageSquare, CheckCircle2, Send, ShieldCheck, ArrowRight } from 'lucide-react';
import { CONTACT_INFO } from '../data';
import { InquirySubmission } from '../types';

export default function ContactView() {
  const [fullName, setFullName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceCategory, setServiceCategory] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !phone.trim() || !serviceCategory.trim() || !message.trim()) {
      setError('Please complete all required fields marked with an asterisk (*), including your business area.');
      return;
    }

    setIsSubmitting(true);
    setError('');

    setTimeout(() => {
      const submission: InquirySubmission = {
        id: 'con_' + Math.random().toString(36).slice(2, 11),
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
        const existing = existingStr ? JSON.parse(existingStr) : [];
        existing.unshift(submission);
        localStorage.setItem('clear_impact_inquiries', JSON.stringify(existing));
      } catch {
        // Storage fallback
      }

      setIsSubmitting(false);
      setIsSuccess(true);
    }, 600);
  };

  const handleReset = () => {
    setFullName('');
    setOrganization('');
    setEmail('');
    setPhone('');
    setServiceCategory('');
    setMessage('');
    setIsSuccess(false);
  };

  return (
    <div className="animate-fade-in font-sans text-[#0B2545]">
      <section className="bg-[#0B2545] text-white py-16 sm:py-20 border-b border-[#183862]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-4">
          <span className="font-mono text-xs uppercase tracking-widest text-[#EF5A3F] block">
            Contact &amp; Enquiries
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Speak With Our Team
          </h1>
          <p className="text-base text-slate-300 max-w-2xl leading-relaxed">
            Reach our Port Harcourt headquarters for Education &amp; Assessment systems, Corporate Advisory programmes, Youth Development initiatives, or Hospitality Solutions.
          </p>
        </div>
      </section>

      <section className="bg-[#FAF8F4] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 text-left">
          {/* Consultation Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-[#E4DDD1] rounded-lg p-6 sm:p-10">
              {isSuccess ? (
                <div className="py-8 space-y-4 text-center animate-fade-in">
                  <div className="w-14 h-14 rounded-full bg-[#087A55]/10 text-[#087A55] mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-[#0B2545]">
                    Enquiry Logged
                  </h2>
                  <p className="text-sm text-[#4A5A70] max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="font-semibold text-[#0B2545]">{fullName}</span>. Our advisory team for{' '}
                    <span className="text-[#EF5A3F] font-semibold">{serviceCategory}</span> has recorded your message and will respond shortly.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="bg-[#0B2545] hover:bg-[#07111F] text-white font-semibold text-sm py-3 px-6 rounded-md transition-colors cursor-pointer mt-2"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-1">
                    <h2 className="font-display text-2xl font-bold text-[#0B2545]">
                      Send an Enquiry
                    </h2>
                    <p className="text-sm text-[#4A5A70]">
                      Choose the division or service relevant to your organization and outline your requirements.
                    </p>
                  </div>

                  {error && (
                    <div className="p-3.5 rounded-md bg-red-50 border border-red-200 text-xs text-red-700 font-semibold">
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A5A70] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full text-sm rounded-md px-3.5 py-2.5 border border-[#D7CFC2] bg-[#FAF8F4] text-[#0B2545]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A5A70] mb-1.5">
                        Organization / School / Hotel
                      </label>
                      <input
                        type="text"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder="Optional organization name"
                        className="w-full text-sm rounded-md px-3.5 py-2.5 border border-[#D7CFC2] bg-[#FAF8F4] text-[#0B2545]"
                      />
                    </div>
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
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A5A70] mb-1.5">
                      Business Area / Service *
                    </label>
                    <select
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
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A5A70] mb-1.5">
                      Project or Training Details *
                    </label>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Briefly describe your goals, timeline, or number of candidates, staff, or rooms..."
                      className="w-full text-sm rounded-md p-3.5 border border-[#D7CFC2] bg-[#FAF8F4] text-[#0B2545] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#EF5A3F] hover:bg-[#D9482E] text-white font-semibold text-sm py-3.5 rounded-md transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    <span>{isSubmitting ? 'Submitting...' : 'Submit Enquiry'}</span>
                    <Send className="w-4 h-4" />
                  </button>

                  <div className="flex items-center justify-center gap-2 text-xs text-[#4A5A70] pt-1">
                    <ShieldCheck className="w-4 h-4 text-[#087A55]" />
                    <span>Handled directly by the Clear Impact Services Limited office.</span>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Verified Office Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#E4DDD1] rounded-lg p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[#EF5A3F] uppercase tracking-wider">
                <MapPin className="w-4 h-4" />
                <span>Headquarters</span>
              </div>
              <h3 className="font-display text-xl font-bold text-[#0B2545]">
                Port Harcourt Office
              </h3>
              <p className="text-sm text-[#334660] leading-relaxed">
                {CONTACT_INFO.address}
              </p>

              <div className="pt-4 border-t border-[#EEE8DE] space-y-2.5 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#4A5A70]">Primary Line:</span>
                  <a href={`tel:${CONTACT_INFO.phones[0]}`} className="font-semibold text-[#0B2545] hover:text-[#EF5A3F]">
                    {CONTACT_INFO.phones[0]}
                  </a>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#4A5A70]">Alternate Line:</span>
                  <a href={`tel:${CONTACT_INFO.phones[1]}`} className="font-semibold text-[#0B2545] hover:text-[#EF5A3F]">
                    {CONTACT_INFO.phones[1]}
                  </a>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#4A5A70]">Email:</span>
                  <a href={`mailto:${CONTACT_INFO.email}`} className="font-semibold text-[#0B2545] hover:text-[#EF5A3F] break-all">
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
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-400">
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Desk</span>
              </div>
              <h4 className="font-display text-xl font-bold">
                Direct Advisory Messaging
              </h4>
              <p className="text-sm text-slate-300 leading-relaxed">
                Connect directly with our office for software walkthroughs, training group enquiries, youth programme coordination, or hotel assessments.
              </p>
              <a
                href={CONTACT_INFO.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#EF5A3F] hover:bg-[#D9482E] text-white font-semibold text-sm py-2.5 px-5 rounded-md transition-colors mt-1"
              >
                <span>Open WhatsApp Desk</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
