/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Send, X, Clock, CheckCircle2, Sparkles, Phone } from 'lucide-react';
import { PageId } from '../types';
import { CONTACT_INFO } from '../data';
import { buildApiUrl, submitInquiryToCloud } from '../lib/firestoreStore';
import {
  loadPrivacyPreferences,
  PRIVACY_PREFS_EVENT,
  PrivacyPreferences
} from '../lib/privacy';

interface LiveChatProps {
  setActivePage?: (page: PageId) => void;
}

export default function LiveChat({ setActivePage }: LiveChatProps) {
  const [aiEnabled, setAiEnabled] = useState<boolean>(
    () => loadPrivacyPreferences().aiAssistantEnabled
  );
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Array<{ id: string; role: 'user' | 'assistant'; content: string; timestamp: string }>>([
    {
      id: 'init',
      role: 'assistant',
      content:
        'Hello! I am Kemi, the automated AI Advisory Assistant for Clear Impact Services Limited. I can share quick overviews of our Education & Assessment, Corporate Advisory, Youth Development, and Hospitality Solutions—or connect you with our Port Harcourt human team.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const [offlineName, setOfflineName] = useState('');
  const [offlineEmail, setOfflineEmail] = useState('');
  const [offlinePhone, setOfflinePhone] = useState('');
  const [offlineService, setOfflineService] = useState('');
  const [offlineMsg, setOfflineMsg] = useState('');
  const [offlinePrivacyAccepted, setOfflinePrivacyAccepted] = useState(false);
  const [offlineMarketingOptIn, setOfflineMarketingOptIn] = useState(false);
  const [offlineSuccess, setOfflineSuccess] = useState(false);
  const [offlineError, setOfflineError] = useState('');

  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handlePrefsChange = (event: Event) => {
      const custom = event as CustomEvent<PrivacyPreferences>;
      const enabled = custom.detail?.aiAssistantEnabled ?? loadPrivacyPreferences().aiAssistantEnabled;
      setAiEnabled(enabled);
      if (!enabled) {
        setIsOpen(false);
      }
    };
    window.addEventListener(PRIVACY_PREFS_EVENT, handlePrefsChange);
    return () => window.removeEventListener(PRIVACY_PREFS_EVENT, handlePrefsChange);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen]);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, isOpen]);

  if (!aiEnabled) {
    return null;
  }

  const isCurrentlyInBusinessHours = () => {
    const d = new Date();
    const utcMs = d.getTime() + d.getTimezoneOffset() * 60000;
    const watDate = new Date(utcMs + 3600000);
    const day = watDate.getDay();
    const hours = watDate.getHours();
    return day >= 1 && day <= 5 && hours >= 8 && hours < 17;
  };

  const businessHoursActive = isCurrentlyInBusinessHours();

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    const userMsg = {
      id: Math.random().toString(),
      role: 'user' as const,
      content: inputVal,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputVal('');
    setIsTyping(true);

    try {
      const conversationHistory = [...messages, userMsg].map((msg) => ({
        role: msg.role,
        content: msg.content
      }));

      const response = await fetch(buildApiUrl('/api/chat'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: conversationHistory })
      });

      if (!response.ok) throw new Error('Server connection error');

      const data = await response.json();
      setIsTyping(false);

      if (data.reply) {
        setMessages((prev) => [
          ...prev,
          {
            id: Math.random().toString(),
            role: 'assistant',
            content: data.reply,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        ]);
      } else {
        throw new Error('No reply content found');
      }
    } catch {
      setIsTyping(false);
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: Math.random().toString(),
            role: 'assistant',
            content:
              'The automated assistant is temporarily unavailable. Please email info@cisl.africa or call our Port Harcourt office directly on 0803 776 2620.',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        ]);
      }, 400);
    }
  };

  const handleOfflineSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!offlineName.trim() || !offlineEmail.trim() || !offlineMsg.trim()) {
      setOfflineError('Please complete your name, email address, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(offlineEmail.trim())) {
      setOfflineError('Please enter a valid email address.');
      return;
    }
    if (offlinePhone.trim().length > 0 && offlinePhone.trim().length < 5) {
      setOfflineError('If provided, phone number must be at least 5 characters.');
      return;
    }
    if (!offlinePrivacyAccepted) {
      setOfflineError('Please confirm the Privacy Policy notice before sending.');
      return;
    }

    setOfflineError('');

    try {
      await submitInquiryToCloud({
        fullName: offlineName,
        organization: '[Live Chat Offline Desk]',
        email: offlineEmail,
        phone: offlinePhone,
        serviceCategory: offlineService || 'General Advisory',
        message: offlineMsg,
        source: 'chat_offline',
        privacyAccepted: true,
        marketingOptIn: offlineMarketingOptIn,
        guardianConfirmed: true
      });

      setOfflineSuccess(true);
      setOfflineName('');
      setOfflineEmail('');
      setOfflinePhone('');
      setOfflineService('');
      setOfflineMsg('');
      setOfflinePrivacyAccepted(false);
      setOfflineMarketingOptIn(false);
    } catch {
      setOfflineError('Unable to send right now. Please email info@cisl.africa or try again.');
    }
  };

  const openLegal = (page: PageId) => {
    setIsOpen(false);
    setActivePage?.(page);
  };

  return (
    <>
      <button
        id="live-chat-launcher"
        type="button"
        onClick={() => {
          setIsOpen(!isOpen);
          if (isOpen) setOfflineSuccess(false);
        }}
        className="fixed bottom-6 right-6 z-50 bg-[#0B2545] hover:bg-[#134074] text-white p-3.5 rounded-full shadow-lg transition-transform border border-[#1E4373] active:scale-95 flex items-center justify-center cursor-pointer"
        aria-label={isOpen ? 'Close Kemi AI Advisory Assistant' : 'Open Kemi AI Advisory Assistant'}
        aria-expanded={isOpen}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close-icon"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <X className="w-5 h-5 text-[#EF5A3F]" id="chat-close-btn" />
            </motion.div>
          ) : (
            <motion.div
              key="chat-icon"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="relative"
            >
              <MessageSquare className="w-5 h-5 text-[#EF5A3F]" id="chat-open-btn" />
              <span
                className={`absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full border-2 border-[#0B2545] ${
                  businessHoursActive ? 'bg-emerald-400' : 'bg-amber-400'
                }`}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="live-chat-box"
            role="dialog"
            aria-label="Kemi AI Advisory Assistant"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="fixed bottom-24 right-6 w-96 max-w-[calc(100vw-2rem)] bg-white border border-[#D7CFC2] rounded-lg shadow-2xl overflow-hidden z-50 flex flex-col h-[530px] text-[#0B2545]"
          >
            {/* Header with Transparent AI Disclosure */}
            <div className="bg-[#0B2545] text-white px-4 py-3.5 flex items-center justify-between select-none">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#134074] border border-white/15 text-[#EF5A3F] font-bold flex items-center justify-center text-xs">
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="text-left">
                  <h4 className="font-display font-semibold text-sm text-white leading-none">
                    Kemi · AI Advisory Assistant
                  </h4>
                  <p className="text-[11px] text-slate-300 font-medium flex items-center gap-1.5 mt-1 leading-none">
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        businessHoursActive ? 'bg-emerald-400' : 'bg-amber-400'
                      }`}
                    />
                    {businessHoursActive ? 'Automated AI · Not a human agent' : 'Office Away · Leave a message'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1.5 hover:bg-[#134074] rounded text-slate-300 hover:text-white transition-colors cursor-pointer"
                aria-label="Close AI assistant window"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* AI Transparency & Human Handoff Strip */}
            <div className="bg-[#F2EDE4] border-b border-[#E4DDD1] px-3.5 py-2 text-[11px] text-[#334660] flex items-center justify-between gap-2 text-left">
              <span>
                AI replies are informational.{' '}
                <button
                  type="button"
                  onClick={() => openLegal('privacy')}
                  className="text-[#C23B22] font-semibold underline hover:text-[#A32F1A] cursor-pointer"
                >
                  Privacy Policy
                </button>
              </span>
              <a
                href={`tel:${CONTACT_INFO.phones[0]}`}
                className="inline-flex items-center gap-1 font-semibold text-[#0B2545] hover:text-[#C23B22] shrink-0"
              >
                <Phone className="w-3 h-3" aria-hidden="true" />
                <span>Human Desk</span>
              </a>
            </div>

            {businessHoursActive ? (
              <div className="flex-grow flex flex-col min-h-0 bg-[#FAF8F4]">
                <div className="flex-grow overflow-y-auto p-4 space-y-3" aria-live="polite">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex flex-col max-w-[85%] ${
                        msg.role === 'user' ? 'ml-auto items-end' : 'mr-auto items-start'
                      }`}
                    >
                      <div
                        className={`rounded-lg px-3.5 py-2.5 text-xs leading-relaxed select-text text-left ${
                          msg.role === 'user'
                            ? 'bg-[#C23B22] text-white'
                            : 'bg-white border border-[#E4DDD1] text-[#0B2545]'
                        }`}
                      >
                        {msg.content}
                      </div>
                      <span className="text-[10px] text-[#4A5A70] tabular-nums mt-1 px-1">
                        {msg.role === 'assistant' ? 'Kemi (AI) · ' : ''}
                        {msg.timestamp}
                      </span>
                    </div>
                  ))}

                  {isTyping && (
                    <div className="flex flex-col items-start max-w-[85%] mr-auto">
                      <div className="bg-white border border-[#E4DDD1] rounded-lg px-3.5 py-2 text-xs text-[#4A5A70] italic">
                        Kemi (AI) is drafting a reply...
                      </div>
                    </div>
                  )}

                  <div ref={chatEndRef} />
                </div>

                <form
                  onSubmit={handleSendMessage}
                  className="p-3 bg-white border-t border-[#E4DDD1] flex gap-2 items-center shrink-0"
                >
                  <label htmlFor="cisl-ai-chat-input" className="sr-only">
                    Ask Kemi AI Advisory Assistant
                  </label>
                  <input
                    id="cisl-ai-chat-input"
                    type="text"
                    value={inputVal}
                    onChange={(e) => setInputVal(e.target.value)}
                    placeholder="Ask about education, advisory, youth, or hospitality..."
                    maxLength={1000}
                    required
                    className="flex-grow text-xs border border-[#D7CFC2] px-3 py-2 rounded-md bg-[#FAF8F4] text-[#0B2545] placeholder-[#4A5A70]"
                  />
                  <button
                    type="submit"
                    className="p-2 bg-[#C23B22] hover:bg-[#A32F1A] text-white rounded-md transition-colors flex items-center justify-center shrink-0 cursor-pointer"
                    aria-label="Send message to AI assistant"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              </div>
            ) : (
              <div className="flex-grow flex flex-col min-h-0 bg-[#FAF8F4] overflow-y-auto p-4 space-y-4 text-left">
                {offlineSuccess ? (
                  <div className="text-center py-8 space-y-4 my-auto" role="status" aria-live="polite">
                    <CheckCircle2 className="w-10 h-10 text-[#087A55] mx-auto" aria-hidden="true" />
                    <h4 className="font-display font-bold text-[#0B2545] text-base">
                      Message Logged
                    </h4>
                    <p className="text-xs text-[#4A5A70] leading-relaxed max-w-xs mx-auto">
                      Thank you. Clear Impact operates Monday - Friday, 08:00 AM - 05:00 PM (GMT+1). Our Port Harcourt team will respond promptly.
                    </p>
                    <button
                      type="button"
                      onClick={() => setOfflineSuccess(false)}
                      className="bg-[#C23B22] hover:bg-[#A32F1A] text-white text-xs font-semibold px-4 py-2 rounded-md cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleOfflineSubmit} className="space-y-3" noValidate>
                    <div className="p-3 bg-white border border-[#E4DDD1] rounded-md text-xs text-[#4A5A70] leading-relaxed flex gap-2">
                      <Clock className="w-4 h-4 text-[#C23B22] shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <strong className="text-[#0B2545]">Outside office hours:</strong> Leave your details below and our human advisory team will follow up (Mon – Fri, 8:00 AM – 5:00 PM WAT).
                      </div>
                    </div>

                    <div className="space-y-3 bg-white p-4 rounded-md border border-[#E4DDD1] text-xs">
                      <div>
                        <label
                          htmlFor="chat-offline-name"
                          className="block text-[10px] font-semibold uppercase text-[#4A5A70] tracking-wider mb-1"
                        >
                          Full Name *
                        </label>
                        <input
                          id="chat-offline-name"
                          type="text"
                          autoComplete="name"
                          value={offlineName}
                          onChange={(e) => setOfflineName(e.target.value)}
                          placeholder="Your name"
                          maxLength={120}
                          required
                          className="w-full text-xs border border-[#D7CFC2] p-2 rounded-md bg-[#FAF8F4] text-[#0B2545]"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label
                            htmlFor="chat-offline-email"
                            className="block text-[10px] font-semibold uppercase text-[#4A5A70] tracking-wider mb-1"
                          >
                            Email *
                          </label>
                          <input
                            id="chat-offline-email"
                            type="email"
                            autoComplete="email"
                            value={offlineEmail}
                            onChange={(e) => setOfflineEmail(e.target.value)}
                            placeholder="name@mail.com"
                            maxLength={254}
                            required
                            className="w-full text-xs border border-[#D7CFC2] p-2 rounded-md bg-[#FAF8F4] text-[#0B2545]"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="chat-offline-phone"
                            className="block text-[10px] font-semibold uppercase text-[#4A5A70] tracking-wider mb-1"
                          >
                            Phone (optional)
                          </label>
                          <input
                            id="chat-offline-phone"
                            type="tel"
                            autoComplete="tel"
                            value={offlinePhone}
                            onChange={(e) => setOfflinePhone(e.target.value)}
                            placeholder="0803 776 2620"
                            maxLength={40}
                            className="w-full text-xs border border-[#D7CFC2] p-2 rounded-md bg-[#FAF8F4] text-[#0B2545]"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="chat-offline-service"
                          className="block text-[10px] font-semibold uppercase text-[#4A5A70] tracking-wider mb-1"
                        >
                          Business Area
                        </label>
                        <select
                          id="chat-offline-service"
                          value={offlineService}
                          onChange={(e) => setOfflineService(e.target.value)}
                          className="w-full text-xs border border-[#D7CFC2] p-2 rounded-md bg-[#FAF8F4] text-[#0B2545]"
                        >
                          <option value="">Select an area (optional)...</option>
                          <option value="Education & Assessment Solutions">Education &amp; Assessment</option>
                          <option value="Corporate Advisory">Corporate Advisory</option>
                          <option value="Youth Development & Initiatives">Youth Development &amp; Initiatives</option>
                          <option value="Hospitality Solutions">Hospitality Solutions</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="chat-offline-msg"
                          className="block text-[10px] font-semibold uppercase text-[#4A5A70] tracking-wider mb-1"
                        >
                          Message *
                        </label>
                        <textarea
                          id="chat-offline-msg"
                          value={offlineMsg}
                          onChange={(e) => setOfflineMsg(e.target.value)}
                          placeholder="How can our team help?"
                          rows={3}
                          maxLength={1500}
                          required
                          className="w-full text-xs border border-[#D7CFC2] p-2 rounded-md bg-[#FAF8F4] text-[#0B2545]"
                        />
                      </div>

                      <div className="space-y-2 pt-1 text-[11px] text-[#334660]">
                        <label htmlFor="chat-offline-privacy" className="flex items-start gap-2 cursor-pointer">
                          <input
                            id="chat-offline-privacy"
                            type="checkbox"
                            checked={offlinePrivacyAccepted}
                            onChange={(e) => setOfflinePrivacyAccepted(e.target.checked)}
                            className="mt-0.5 h-3.5 w-3.5 accent-[#0B2545] cursor-pointer shrink-0"
                          />
                          <span>
                            I confirm I am 18+ (or an authorized representative) and accept the{' '}
                            <button
                              type="button"
                              onClick={() => openLegal('privacy')}
                              className="text-[#C23B22] font-semibold underline cursor-pointer"
                            >
                              Privacy Policy
                            </button>
                            . *
                          </span>
                        </label>

                        <label htmlFor="chat-offline-marketing" className="flex items-start gap-2 cursor-pointer text-[#4A5A70]">
                          <input
                            id="chat-offline-marketing"
                            type="checkbox"
                            checked={offlineMarketingOptIn}
                            onChange={(e) => setOfflineMarketingOptIn(e.target.checked)}
                            className="mt-0.5 h-3.5 w-3.5 accent-[#0B2545] cursor-pointer shrink-0"
                          />
                          <span>Optional: Send me CISL programme updates &amp; calendars.</span>
                        </label>
                      </div>

                      {offlineError && (
                        <p role="alert" className="text-[11px] text-red-700 font-semibold">
                          {offlineError}
                        </p>
                      )}

                      <button
                        type="submit"
                        className="w-full bg-[#C23B22] hover:bg-[#A32F1A] text-white text-xs font-semibold py-2.5 rounded-md transition-colors cursor-pointer"
                      >
                        Send Message
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}

            <div className="bg-[#0B2545] text-center py-2 text-slate-300 text-[10px] font-medium tracking-wide shrink-0 select-none">
              Clear Impact Services · Automated AI Desk &amp; Port Harcourt Office
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
