/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express, { Request, Response, NextFunction } from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

// Security hardening: Disable Express server banner
app.disable('x-powered-by');

// Security Headers Middleware
app.use((_req: Request, res: Response, next: NextFunction) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: https:; connect-src 'self' https://generativelanguage.googleapis.com;"
  );
  next();
});

// Parse JSON request bodies with strict size boundary to prevent memory abuse
app.use(express.json({ limit: '100kb' }));

// Initialize Gemini Client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// Simple sliding window rate limiter for API endpoints (in-memory)
interface RateLimitEntry {
  count: number;
  resetTime: number;
}
const rateLimitMap = new Map<string, RateLimitEntry>();
const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute
const MAX_REQUESTS_PER_WINDOW = 30; // 30 requests per minute

function rateLimiter(req: Request, res: Response, next: NextFunction) {
  const ip = (req.headers['x-forwarded-for'] as string)?.split(',')[0].trim() || req.socket.remoteAddress || 'unknown';
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW_MS });
    return next();
  }

  if (entry.count >= MAX_REQUESTS_PER_WINDOW) {
    const retryAfter = Math.ceil((entry.resetTime - now) / 1000);
    res.setHeader('Retry-After', retryAfter);
    return res.status(429).json({ 
      error: 'Too many requests. Please wait before sending additional inquiries.' 
    });
  }

  entry.count += 1;
  next();
}

// Periodic cleanup of rate limit entries
setInterval(() => {
  const now = Date.now();
  for (const [ip, entry] of rateLimitMap.entries()) {
    if (now > entry.resetTime) {
      rateLimitMap.delete(ip);
    }
  }
}, 5 * 60 * 1000);

// Health check endpoint for uptime monitors and deployment verification
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// API route for live chat (Low-Latency Gemini-powered Support Agent)
app.post('/api/chat', rateLimiter, async (req: Request, res: Response) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: 'Invalid request: messages must be an array.' });
    }

    if (messages.length > 25) {
      return res.status(400).json({ error: 'Request exceeds maximum conversation length.' });
    }

    // Validate and sanitize messages
    const contents: Array<{ role: string; parts: Array<{ text: string }> }> = [];
    for (const m of messages) {
      if (!m || typeof m !== 'object') {
        return res.status(400).json({ error: 'Malformed message format.' });
      }
      const rawText = typeof m.content === 'string' ? m.content : '';
      if (rawText.length > 2500) {
        return res.status(400).json({ error: 'Message content exceeds maximum permissible character length.' });
      }
      const role = m.role === 'assistant' ? 'model' : 'user';
      contents.push({
        role,
        parts: [{ text: rawText }]
      });
    }

    if (!process.env.GEMINI_API_KEY) {
      console.warn('GEMINI_API_KEY is not defined in the environment.');
      return res.status(503).json({ error: 'Live advisor desk is currently in offline consultation mode.' });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.1-flash-lite',
      contents,
      config: {
        systemInstruction: `You are Kemi, a friendly, professional customer support representative for "Clear Impact Services Limited" (CISL Africa), headquartered in Port Harcourt, Rivers State and serving organizations across Nigeria.
We specialize in four core practices:
- Education & Assessment Solutions: WAEC E-Study & verification platforms with Sidmach Technologies, CBT examination setups, Secondary School STEM Enterprise Challenges, IELTS preparation support, and Cambridge TKT training.
- Corporate Advisory: Corporate consulting, operational excellence & leadership training, cybersecurity awareness & IT security with Smart-Host USA, and branding & communications.
- Youth Development & Initiatives: Secondary school STEM enterprise competitions, Teen Talent Arena, and youth leadership and innovation platforms across Rivers State and Nigeria.
- Hospitality Solutions: Electronic RFID/Bluetooth smart door locks, hotel management software (PMS), access control, hotel setup & upgrading, staff training, and equipment procurement.

Registered Address: Plot 114 Rumuosi / Rumuagholu Road, Off Airport Road, Rumuosi, Port Harcourt, Rivers State.
Active Contacts: 0803 776 2620 or 0902 014 7466.
Operational Hours: Monday - Friday, 08:00 AM - 05:00 PM (GMT+1).

Keep responses clear, helpful, and concise (1-3 sentences maximum).`
      }
    });

    res.json({ reply: response.text });
  } catch (err: any) {
    console.error('Gemini Chat Error:', err?.message || 'Unknown error');
    res.status(500).json({ error: 'Unable to process inquiry at this moment.' });
  }
});

// Setup Vite Dev server middleware or serve production assets
async function setupVite() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }
}

setupVite().then(() => {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
  });
});
