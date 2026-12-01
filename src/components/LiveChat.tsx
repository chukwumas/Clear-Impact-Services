/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Send, X, Clock, CheckCircle2, Sliders, AlertCircle } from 'lucide-react';
import { InquirySubmission } from '../types';

export default function LiveChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<any[]>([
    {
      id: 'init',
      role: 'assistant',
      content: 'Hello! Welcome to Clear Impact Services Limited. I am Kemi on our support desk. How can I assist you with Education & Assessment systems, Corporate Advisory, Youth Development initiatives, or Hospitality Solutions today?',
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
  const [offlineSuccess, setOfflineSuccess] = useState(false);
  const [offlineError, setOfflineError] = useState('');

  const [forceBusinessHours, setForceBusinessHours] = useState<boolean | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, isOpen]);

  const isCurrentlyInBusinessHours = () => {
    if (forceBusinessHours !== null) return forceBusinessHours;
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
      role: 'user',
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

      const response = await fetch('/api/chat', {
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
            content: 'Our support desk is currently connecting. Please use the enquiry form or call our Port Harcourt office directly on 0803 776 2620.',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        ]);
      }, 500);
    }
  };

  const handleOfflineSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!offlineName.trim() || !offlineEmail.trim() || !offlinePhone.trim() || !offlineMsg.trim()) {
      setOfflineError('Please complete all required fields.');
      return;
    }

    setOfflineError('');

    const submission: InquirySubmission = {
      id: 'chat_off_' + Math.random().toString(36).slice(2, 11),
      timestamp: new Date().toLocaleString(),
      fullName: offlineName,
      organization: '[Live Chat Offline Desk]',
      email: offlineEmail,
      phone: offlinePhone,
      serviceCategory: offlineService || 'General Advisory',
      message: offlineMsg,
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

    setOfflineSuccess(true);
    setOfflineName('');
    setOfflineEmail('');
    setOfflinePhone('');
    setOfflineService('');
    setOfflineMsg('');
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
        aria-label="Toggle live chat window"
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
              <span className={`absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full border-2 border-[#0B2545] ${businessHoursActive ? 'bg-emerald-400' : 'bg-amber-400'}`} />
            </motion.div>
          )}
        </AnimatePresence>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="live-chat-box"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="fixed bottom-24 right-6 w-96 max-w-[calc(100vw-2rem)] bg-white border border-[#D7CFC2] rounded-lg shadow-2xl overflow-hidden z-50 flex flex-col h-[500px] text-[#0B2545]"
          >
            {/* Header */}
            <div className="bg-[#0B2545] text-white px-4 py-3.5 flex items-center justify-between select-none">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#134074] border border-white/15 text-[#EF5A3F] font-bold flex items-center justify-center text-xs uppercase">
                  KM
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-white leading-none">
                    Kemi · Support Desk
                  </h4>
                  <p className="text-[11px] text-slate-300 font-mono flex items-center gap-1.5 mt-1 leading-none">
                    <span className={`w-1.5 h-1.5 rounded-full ${businessHoursActive ? 'bg-emerald-400' : 'bg-amber-400'}`} />
                    {businessHoursActive ? 'Online · Port Harcourt Desk' : 'Away · Leave a message'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() =>
                    setForceBusinessHours(
                      forceBusinessHours === null
                        ? !businessHoursActive
                        : forceBusinessHours === true
                          ? false
                          : forceBusinessHours === false
                            ? true
                            : null
                    )
                  }
                  title="Toggle office hours mode"
                  className="p-1.5 hover:bg-[#134074] rounded text-slate-300 hover:text-white transition-colors cursor-pointer"
                >
                  <Sliders className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 hover:bg-[#134074] rounded text-slate-300 hover:text-white transition-colors cursor-pointer"
                  aria-label="Close Chat"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {forceBusinessHours !== null && (
              <div className="bg-amber-50 text-[10px] text-amber-900 p-1.5 font-mono text-center border-b border-amber-200 flex items-center justify-center gap-1 shrink-0">
                <AlertCircle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                <span>Mode: {forceBusinessHours ? 'Office Hours' : 'After Hours'}</span>
                <button
                  type="button"
                  onClick={() => setForceBusinessHours(null)}
                  className="underline ml-1 font-semibold hover:text-black cursor-pointer"
                >
                  Reset
                </button>
              </div>
            )}

            {businessHoursActive ? (
              <div className="flex-grow flex flex-col min-h-0 bg-[#FAF8F4]">
                <div className="flex-grow overflow-y-auto p-4 space-y-3">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex flex-col max-w-[85%] ${
                        msg.role === 'user' ? 'ml-auto items-end' : 'mr-auto items-start'
                      }`}
                    >
                      <div
                        className={`rounded-lg px-3.5 py-2.5 text-xs leading-relaxed select-text ${
                          msg.role === 'user'
                            ? 'bg-[#EF5A3F] text-white'
                            : 'bg-white border border-[#E4DDD1] text-[#0B2545]'
                        }`}
                      >
                        {msg.content}
                      </div>
                      <span className="text-[10px] text-[#4A5A70] font-mono mt-1 px-1">
                        {msg.timestamp}
                      </span>
                    </div>
                  ))}

                  {isTyping && (
                    <div className="flex flex-col items-start max-w-[85%] mr-auto">
                      <div className="bg-white border border-[#E4DDD1] rounded-lg px-3.5 py-2 text-xs text-[#4A5A70] italic">
                        Kemi is writing...
                      </div>
                    </div>
                  )}

                  <div ref={chatEndRef} />
                </div>

                <form
                  onSubmit={handleSendMessage}
                  className="p-3 bg-white border-t border-[#E4DDD1] flex gap-2 items-center shrink-0"
                >
                  <input
                    type="text"
                    value={inputVal}
                    onChange={(e) => setInputVal(e.target.value)}
                    placeholder="Ask about education, advisory, youth, or hospitality..."
                    required
                    className="flex-grow text-xs border border-[#D7CFC2] px-3 py-2 rounded-md bg-[#FAF8F4] text-[#0B2545] placeholder-[#4A5A70]"
                  />
                  <button
                    type="submit"
                    className="p-2 bg-[#EF5A3F] hover:bg-[#D9482E] text-white rounded-md transition-colors flex items-center justify-center shrink-0 cursor-pointer"
                    aria-label="Send message"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              </div>
            ) : (
              <div className="flex-grow flex flex-col min-h-0 bg-[#FAF8F4] overflow-y-auto p-4 space-y-4">
                {offlineSuccess ? (
                  <div className="text-center py-8 space-y-4 my-auto">
                    <CheckCircle2 className="w-10 h-10 text-[#087A55] mx-auto" />
                    <h4 className="font-display font-bold text-[#0B2545] text-base">
                      Message Logged
                    </h4>
                    <p className="text-xs text-[#4A5A70] leading-relaxed max-w-xs mx-auto">
                      Thank you. Clear Impact operates Monday - Friday, 08:00 AM - 05:00 PM (GMT+1). Our support desk will respond promptly.
                    </p>
                    <button
                      type="button"
                      onClick={() => setOfflineSuccess(false)}
                      className="bg-[#EF5A3F] hover:bg-[#D9482E] text-white text-xs font-semibold px-4 py-2 rounded-md cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleOfflineSubmit} className="space-y-3">
                    <div className="p-3 bg-white border border-[#E4DDD1] rounded-md text-xs text-[#4A5A70] leading-relaxed flex gap-2">
                      <Clock className="w-4 h-4 text-[#EF5A3F] shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-[#0B2545]">Outside office hours:</strong> Leave your details below and our team will follow up during working hours (Mon - Fri, 8:00 AM - 5:00 PM WAT).
                      </div>
                    </div>

                    <div className="space-y-3 bg-white p-4 rounded-md border border-[#E4DDD1] text-xs">
                      <div>
                        <label className="block text-[10px] font-semibold uppercase text-[#4A5A70] tracking-wider mb-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          value={offlineName}
                          onChange={(e) => setOfflineName(e.target.value)}
                          placeholder="Your name"
                          required
                          className="w-full text-xs border border-[#D7CFC2] p-2 rounded-md bg-[#FAF8F4] text-[#0B2545]"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[10px] font-semibold uppercase text-[#4A5A70] tracking-wider mb-1">
                            Email *
                          </label>
                          <input
                            type="email"
                            value={offlineEmail}
                            onChange={(e) => setOfflineEmail(e.target.value)}
                            placeholder="name@mail.com"
                            required
                            className="w-full text-xs border border-[#D7CFC2] p-2 rounded-md bg-[#FAF8F4] text-[#0B2545]"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-semibold uppercase text-[#4A5A70] tracking-wider mb-1">
                            Phone *
                          </label>
                          <input
                            type="tel"
                            value={offlinePhone}
                            onChange={(e) => setOfflinePhone(e.target.value)}
                            placeholder="0803 776 2620"
                            required
                            className="w-full text-xs border border-[#D7CFC2] p-2 rounded-md bg-[#FAF8F4] text-[#0B2545]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-semibold uppercase text-[#4A5A70] tracking-wider mb-1">
                          Business Area
                        </label>
                        <select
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
                        <label className="block text-[10px] font-semibold uppercase text-[#4A5A70] tracking-wider mb-1">
                          Message *
                        </label>
                        <textarea
                          value={offlineMsg}
                          onChange={(e) => setOfflineMsg(e.target.value)}
                          placeholder="How can our team help?"
                          rows={3}
                          required
                          className="w-full text-xs border border-[#D7CFC2] p-2 rounded-md bg-[#FAF8F4] text-[#0B2545]"
                        />
                      </div>

                      {offlineError && (
                        <p className="text-[11px] text-red-600 font-semibold">{offlineError}</p>
                      )}

                      <button
                        type="submit"
                        className="w-full bg-[#EF5A3F] hover:bg-[#D9482E] text-white text-xs font-semibold py-2.5 rounded-md transition-colors cursor-pointer"
                      >
                        Send Message
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}

            <div className="bg-[#0B2545] text-center py-2 text-slate-300 text-[10px] font-mono shrink-0 select-none">
              Clear Impact Services · Port Harcourt, Rivers State
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
