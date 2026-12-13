/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

export function SidmachLogo({ className = "h-8" }: { className?: string }) {
  return (
    <div className={`inline-flex items-center gap-2.5 transition-opacity ${className}`}>
      <svg
        className="h-[20px] md:h-[24px] w-auto max-w-full shrink-0"
        viewBox="0 0 390 78"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Sidmach Technologies"
      >
        <defs>
          <mask id="sidmach-logo-globe-mask-unique">
            <rect x="300" y="0" width="100" height="78" fill="#FFFFFF" />
            <rect x="304" y="32" width="46" height="14" fill="#000000" rx="1.5" />
            <path d="M 353 10 A 28 28 0 0 1 353 68" fill="none" stroke="#000000" strokeWidth="5.5" strokeLinecap="round" />
          </mask>
        </defs>
        <g fill="#116936">
          <path d="M5 56.4c8 10 20.4 11.6 28.5 7.1C41.6 57.1 43 47.9 33.6 44.2C24.3 40.5 8 39.5 2 34.6C-4 29.7 -4.4 19.3 5 11.4c9.4-7.9 26.3-8.4 36-2C45.2 12.3 47.2 16.4 47.7 20H38.5c-.5-1.5-1.8-3.5-3.3-4.5c-4.4-2.8-12.7-2.3-16.7.7c-4 3-3.6 7.8 0 9.8c3.6 2 13 3 19 5.8c6 2.8 11.8 7.3 12.4 15.6c.7 8.3-4.4 16.8-14 20.4C26.3 71.4 12 70.3 5 63.8v-7.4z" />
          <path d="M54.5 12h8.5v56.5h-8.5V12z" />
          <path d="M72 12h20c15 0 26 8.5 26 28.2c0 19.5-11 28.3-26 28.3H72V12zm20 48.5c10 0 17.5-5 17.5-20.3c0-15-7.5-20.2-17.5-20.2H80.5v40.5H92z" />
          <path d="M125 12h11.5l14 24.5l14-24.5H176v56.5h-8.5V28.5l-16.5 29H150l-16.5-29V68.5H125V12z" />
          <path d="M185 12h12l18.5 56.5h-9L202 52.5h-18l-4.5 16h-9L185 12zm2.5 32h12l-6-20.5l-6 20.5z" />
          <path d="M255 40.5c0-18.5-10.5-29-25-29c-14.5 0-25 10.5-25 29c0 18.5 10.5 29 25 29c10 0 17.5-4 22.5-9.5l-6-5.5c-4 4.5-10 7-16.5 7c-11 0-16.5-7.5-16.5-21c0-13.5 5.5-21 16.5-21c6.5 0 12.5 2.5 16.5 7l6-5.5z" />
          <path d="M265.5 12H274v24h18.5v-24H301v56.5h-8.5V44.5H274v24h-8.5V12z" />
        </g>
        <circle cx="348" cy="39" r="32" fill="#1C2E52" mask="url(#sidmach-logo-globe-mask-unique)" />
      </svg>
    </div>
  );
}

export function BritishCouncilLogo({ className = "h-7" }: { className?: string }) {
  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      <div className="grid grid-cols-2 gap-0.5 bg-[#002F6C] p-2 rounded">
        <div className="w-1.5 h-1.5 rounded-full bg-[#00C5FF]" />
        <div className="w-1.5 h-1.5 rounded-full bg-[#00C5FF]" />
        <div className="w-1.5 h-1.5 rounded-full bg-[#00C5FF]" />
        <div className="w-1.5 h-1.5 rounded-full bg-[#00C5FF]" />
      </div>
      <div className="flex flex-col text-left">
        <span className="font-sans font-extrabold text-[10.5px] tracking-wider leading-none text-[#002F6C] uppercase">
          BRITISH
        </span>
        <span className="font-sans font-extrabold text-[10.5px] tracking-wider leading-none text-[#002F6C] uppercase">
          COUNCIL
        </span>
        <span className="text-[6.5px] font-sans font-semibold text-slate-500 tracking-wider leading-none uppercase">
          SUPPORT AFFILIATE
        </span>
      </div>
    </div>
  );
}

export function SmartHostLogo({ className = "h-7" }: { className?: string }) {
  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg className="h-[26px] w-auto shrink-0 max-w-full" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Smart-Host Cyber Security USA">
        <rect width="48" height="48" rx="8" fill="#0A1128" />
        <path d="M24 10l12 4.5v11.5c0 7.3-5.1 14.1-12 16c-6.9-1.9-12-8.7-12-16V14.5L24 10z" fill="#1E3A8A" />
        <path d="M24 10l-12 4.5v11.5c0 7.3 5.1 14.1 12 16h0.5V10h-0.5z" fill="#DC2626" opacity="0.85" />
        <circle cx="24" cy="22" r="5" fill="#FFF" />
        <path d="M24 19v4M22 22h4" stroke="#000" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      <div className="flex flex-col text-left">
        <span className="font-sans font-extrabold text-[11px] tracking-tight leading-none text-[#0A1128] uppercase">
          SMART-HOST
        </span>
        <span className="text-[6.5px] font-sans font-semibold text-red-600 tracking-wider leading-none uppercase mt-0.5">
          CYBER SECURITY (USA)
        </span>
      </div>
    </div>
  );
}

export function NUSAEmblem({ className = "h-7" }: { className?: string }) {
  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      <svg className="h-[26px] w-auto shrink-0 max-w-full" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Network USA">
        <circle cx="24" cy="24" r="22" fill="#0B1A30" />
        <circle cx="24" cy="24" r="18" stroke="#D4AF37" strokeWidth="1.5" />
        <path d="M12 24h24M12 28h24M12 32h24" stroke="#EF4444" strokeWidth="1.5" />
        <rect x="12" y="15" width="12" height="11" fill="#1E3A8A" />
        <circle cx="15" cy="18" r="1" fill="#FFF" />
        <circle cx="21" cy="18" r="1" fill="#FFF" />
        <circle cx="15" cy="23" r="1" fill="#FFF" />
        <circle cx="21" cy="23" r="1" fill="#FFF" />
      </svg>
      <div className="flex flex-col text-left">
        <span className="font-sans font-extrabold text-[11px] tracking-wider leading-none text-[#0B1A30] uppercase">
          NETWORK USA
        </span>
        <span className="text-[6.5px] font-sans font-semibold text-[#9E7B1C] tracking-wider leading-none uppercase mt-0.5">
          EDUCATIONAL AFFILIATE
        </span>
      </div>
    </div>
  );
}

const generateWaecStarburstPoints = () => {
  const spikeLengths = [
    25.5, 20.5, 26.5, 19.5, 24.5, 18.5, 23.5, 20.5,
    26.5, 17.5, 25.5, 19.5, 24.5, 18.5, 22.5, 20.5,
    26.5, 17.5, 24.5, 19.5, 25.5, 21.5, 23.5, 18.5,
    26.5, 20.5, 24.5, 19.5, 21.5, 18.5, 23.5, 20.5
  ];
  const points: string[] = [];
  const numPoints = 64;
  for (let i = 0; i < numPoints; i++) {
    const angle = (i * Math.PI) / 32;
    let r = 16.0;
    if (i % 2 === 0) {
      r = spikeLengths[(i / 2) % spikeLengths.length];
    }
    const x = 27 + r * Math.cos(angle);
    const y = 27 + r * Math.sin(angle);
    points.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return points.join(" ");
};

const WAEC_STARBURST_POINTS = generateWaecStarburstPoints();

export function WaecEmblemLogo({ className = "h-8" }: { className?: string }) {
  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      <svg className="h-[28px] w-auto shrink-0 max-w-full" viewBox="0 0 54 54" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="WAEC">
        <polygon points={WAEC_STARBURST_POINTS} fill="#F9D413" stroke="#D4AF37" strokeWidth="0.5" />
        <circle cx="27" cy="27" r="18" fill="#3B156B" />
        <circle cx="27" cy="27" r="14" fill="none" stroke="#F9D413" strokeWidth="1" />
        <circle cx="27" cy="27" r="11" fill="none" stroke="#F9D413" strokeWidth="0.8" opacity="0.8" />
        <text x="27" y="24" fill="#F9D413" fontSize="8" fontWeight="bold" fontFamily="Georgia, serif" textAnchor="middle">wa</text>
        <text x="27" y="34" fill="#F9D413" fontSize="8" fontWeight="bold" fontFamily="Georgia, serif" textAnchor="middle">ec</text>
      </svg>
      <div className="flex flex-col text-left">
        <span className="font-sans font-extrabold text-[9.5px] tracking-normal leading-none text-[#3B156B] uppercase">
          WEST AFRICAN
        </span>
        <span className="font-sans font-bold text-[8px] tracking-normal leading-tight text-slate-600 uppercase">
          EXAMINATIONS COUNCIL
        </span>
      </div>
    </div>
  );
}

export function WaecEStudyLogo({ className = "h-11" }: { className?: string }) {
  return (
    <div className={`inline-flex items-center ${className}`}>
      <svg className="h-full w-auto shrink-0 max-w-full" viewBox="0 0 156 54" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="WAEC eStudy">
        <g transform="translate(0, 0)">
          <polygon points={WAEC_STARBURST_POINTS} fill="#F9D413" stroke="#D4AF37" strokeWidth="0.5" />
          <circle cx="27" cy="27" r="18" fill="#3B156B" />
          <circle cx="27" cy="27" r="14" fill="none" stroke="#F9D413" strokeWidth="1" />
          <circle cx="27" cy="27" r="11" fill="none" stroke="#F9D413" strokeWidth="0.8" opacity="0.8" />
          <text x="27" y="24" fill="#F9D413" fontSize="8" fontWeight="bold" fontFamily="Georgia, serif" textAnchor="middle">wa</text>
          <text x="27" y="34" fill="#F9D413" fontSize="8" fontWeight="bold" fontFamily="Georgia, serif" textAnchor="middle">ec</text>
        </g>
        <g transform="translate(4, 0)">
          <path d="M 54,16 C 59,12 67,12 73,17" stroke="#1D4ED8" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          <text x="63" y="38" fill="#FF5500" fontSize="29" fontWeight="900" fontFamily='"Public Sans", "Helvetica Neue", sans-serif' textAnchor="middle">e</text>
          <text x="76" y="36.5" fill="#0B2545" fontSize="22.5" fontWeight="900" fontFamily='"Public Sans", "Helvetica Neue", sans-serif'>study</text>
        </g>
      </svg>
    </div>
  );
}

export function WaecVerifyLogo({ className = "h-11" }: { className?: string }) {
  return (
    <div className={`inline-flex items-center ${className}`}>
      <svg className="h-full w-auto shrink-0 max-w-full" viewBox="0 0 156 54" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="WAEC Verify">
        <g transform="translate(0, 0)">
          <polygon points={WAEC_STARBURST_POINTS} fill="#F9D413" stroke="#D4AF37" strokeWidth="0.5" />
          <circle cx="27" cy="27" r="18" fill="#3B156B" />
          <circle cx="27" cy="27" r="14" fill="none" stroke="#F9D413" strokeWidth="1" />
          <circle cx="27" cy="27" r="11" fill="none" stroke="#F9D413" strokeWidth="0.8" opacity="0.8" />
          <text x="27" y="24" fill="#F9D413" fontSize="8" fontWeight="bold" fontFamily="Georgia, serif" textAnchor="middle">wa</text>
          <text x="27" y="34" fill="#F9D413" fontSize="8" fontWeight="bold" fontFamily="Georgia, serif" textAnchor="middle">ec</text>
        </g>
        <g transform="translate(4, 0)">
          <path d="M 52,24 L 59,34 L 71,15" stroke="#3B156B" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <text x="74" y="36.5" fill="#0284C7" fontSize="22.5" fontWeight="900" fontFamily='"Public Sans", "Helvetica Neue", sans-serif'>er</text>
          <rect x="94.5" y="24" width="3" height="12.5" fill="#0284C7" rx="0.5" />
          <circle cx="96" cy="18.5" r="2.5" fill="#F9D413" />
          <text x="99.5" y="36.5" fill="#0284C7" fontSize="22.5" fontWeight="900" fontFamily='"Public Sans", "Helvetica Neue", sans-serif'>fy</text>
        </g>
      </svg>
    </div>
  );
}

export function CislLogo({ className = "h-12", darkForce = false }: { className?: string; darkForce?: boolean }) {
  const barFill = darkForce ? "#FFFFFF" : "#0B2545";
  return (
    <div className={`inline-flex items-center ${className}`}>
      <svg className="h-full w-auto shrink-0" viewBox="0 0 160 54" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="5" y="8" width="60" height="4" rx="1.5" fill={barFill} />
        <circle cx="75" cy="10" r="7.5" fill="#EF5A3F" />
        <rect x="85" y="8" width="70" height="4" rx="1.5" fill={darkForce ? "#94A3B8" : "#64748B"} />
        <text
          x="80"
          y="44"
          fill={barFill}
          fontSize="34"
          fontWeight="900"
          fontFamily='"Public Sans", sans-serif'
          textAnchor="middle"
          letterSpacing="2.5"
        >
          cisl
        </text>
      </svg>
    </div>
  );
}

export interface PartnerRegistryItem {
  id: string;
  name: string;
  role: string;
  scope: string;
  logo: React.ReactNode;
  description: string;
}

export const STRATEGIC_PARTNERS: PartnerRegistryItem[] = [
  {
    id: 'sidmach',
    name: 'Sidmach Technologies Limited',
    role: 'EdTech & WAEC Solutions Partner',
    scope: 'WAEC E-Study, CBT setups & verification systems',
    logo: <SidmachLogo className="h-7" />,
    description: 'Joint channel delivery of the WAEC E-Study platform, computer-based testing setups, school technology deployment, and secure academic verification.'
  },
  {
    id: 'waec-suite',
    name: 'WAEC E-Study & Verify',
    role: 'Assessment & Verification Platforms',
    scope: 'Digital exam prep & academic verification',
    logo: (
      <div className="flex items-center gap-3">
        <WaecEStudyLogo className="h-8" />
        <WaecVerifyLogo className="h-8" />
      </div>
    ),
    description: 'Institutional onboarding support for WAEC E-Study digital revision software and electronic verification workflows delivered through Sidmach.'
  },
  {
    id: 'british-council',
    name: 'British Council Support Affiliate',
    role: 'International Exam Support',
    scope: 'IELTS preparation & Cambridge TKT guidance',
    logo: <BritishCouncilLogo className="h-7" />,
    description: 'Structured IELTS candidate registration and preparation guidance alongside Cambridge Teacher Knowledge Test (TKT) professional development.'
  },
  {
    id: 'smart-host',
    name: 'Smart-Host Cyber Security USA',
    role: 'Security Advisory Alliance',
    scope: 'Cybersecurity awareness & IT security consulting',
    logo: <SmartHostLogo className="h-7" />,
    description: 'Collaborative cybersecurity awareness training, institutional security reviews, and practical staff defense readiness for organizations and schools.'
  },
  {
    id: 'nusa',
    name: 'Network USA (NUSA)',
    role: 'Strategic Educational Affiliate',
    scope: 'Cross-border educational advisory & youth initiatives',
    logo: <NUSAEmblem className="h-7" />,
    description: 'Supporting international educational guidance, cross-border institutional collaborations, and structured youth talent development programmes.'
  }
];

export function InteractivePartnerGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {STRATEGIC_PARTNERS.map((partner) => (
        <article
          key={partner.id}
          className="bg-white border border-[#E4DDD1] rounded-lg p-6 flex flex-col justify-between transition-colors hover:border-[#0B2545]"
        >
          <div className="space-y-4">
            <div className="text-[11px] uppercase tracking-[0.12em] text-[#C23B22] font-semibold">
              {partner.role}
            </div>
            <div className="py-2 min-h-[44px] flex items-center">
              {partner.logo}
            </div>
            <div className="space-y-1.5 pt-2 border-t border-[#EEE8DE]">
              <h3 className="font-display text-base font-semibold text-[#0B2545]">
                {partner.name}
              </h3>
              <p className="text-xs font-medium text-[#4A5A70]">
                {partner.scope}
              </p>
              <p className="text-sm text-[#4A5A70] leading-relaxed pt-1">
                {partner.description}
              </p>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
