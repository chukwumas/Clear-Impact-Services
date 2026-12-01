# Clear Impact Services Limited (CISL) Enterprise Web Platform

Clear Impact Services Limited is an impact-driven Nigerian corporate consulting, educational technology, and hospitality solutions provider headquartered in Port Harcourt, Rivers State, with regional presence in Lagos.

This repository powers the official CISL digital experience platform, featuring interactive service matrices, a total hospitality solutions profile, client consultation intake, gated corporate downloads, and an editorial desk portal.

---

## Technical Architecture

- **Frontend**: React 19 SPA, TypeScript 5.8, Tailwind CSS v4, Lucide React icons, Motion animations.
- **Backend / API**: Node.js, Express 4.21 with `@google/genai` (Gemini 3.1 Flash-Lite) for real-time customer advisory.
- **Build & Tooling**: Vite 6.2, esbuild bundling for production server, TypeScript strict typechecking.
- **Security Hardening**:
  - Content Security Policy (CSP), `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`.
  - Express server banner suppressed (`x-powered-by: false`).
  - Sliding-window IP rate limiting and payload validation on `/api/chat`.
  - Production source maps disabled.
  - Sanitized external URLs with `rel="noopener noreferrer"`.

---

## Local Development Setup

### Prerequisites
- Node.js (v20+ recommended) or Bun runtime
- npm / bun

### 1. Installation
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```
Populate the environment variables:
- `GEMINI_API_KEY`: Google Gemini API key for the live client advisory service.
- `APP_URL`: Host URL for the platform instance.

### 3. Run Development Server
```bash
npm run dev
```
The application will launch on `http://localhost:3000`.

---

## Production Build & Deployment

### Build Platform
```bash
npm run build
```
This produces optimized client assets in `dist/` and compiles the Node.js production server into `dist/server.cjs`.

### Start Production Server
```bash
npm start
```

### Health Check Endpoint
A dedicated health endpoint is exposed at:
```http
GET /api/health
```
Returns uptime, timestamp, and process operational status for container orchestrators (e.g., Google Cloud Run, Kubernetes).

---

## Key Service Pillars
1. **Total Hospitality Solutions**: Smart electronic locks, Cloud Hotel Management Software (PMS), access control, guest room automation, staff training, and vendor procurement.
2. **Educational Technologies**: WAEC E-Study subscriptions, CBT examination centers setup, Secondary School STEM Enterprise Challenges.
3. **Corporate Consulting & Capacity Building**: Operational excellence, Cambridge TKT teacher preparation, and cybersecurity awareness.
