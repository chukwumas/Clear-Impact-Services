/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

export function SidmachLogo({ className = "h-10" }: { className?: string }) {
  return (
    <div className={`inline-flex items-center justify-center ${className}`}>
      <img
        src="/assets/aistudio/sidmach-logo-A_33650275.png"
        alt="Sidmach Technologies"
        referrerPolicy="no-referrer"
        className="h-full w-auto max-w-full object-contain"
      />
    </div>
  );
}

export function BritishCouncilLogo({ className = "" }: { className?: string }) {
  return (
    <div className={`inline-flex flex-col items-center justify-center gap-1 ${className}`}>
      <div className="w-[128px] max-w-full aspect-[3.4/1] overflow-hidden flex items-center justify-center">
        <img
          src="/assets/aistudio/british-council_718c8755.png"
          alt="British Council"
          referrerPolicy="no-referrer"
          className="w-full h-auto object-cover mix-blend-multiply"
        />
      </div>
      <span className="text-[9px] font-sans font-semibold tracking-[0.14em] leading-none text-[#4A5A70] uppercase whitespace-nowrap">
        Support Affiliate
      </span>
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

export function WaecEStudyLogo({ className = "h-10" }: { className?: string }) {
  return (
    <div
      className={`inline-flex items-center justify-center rounded-md bg-[#1B123F] px-3 py-1.5 ${className}`}
    >
      <img
        src="/assets/aistudio/WAEC-eStudy-App-logo.9d11927335e1bfd9cc3d_b13c4467.png"
        alt="WAEC eStudy"
        referrerPolicy="no-referrer"
        className="h-full w-auto max-w-full object-contain"
      />
    </div>
  );
}

export function WaecVerifyLogo({ className = "h-12" }: { className?: string }) {
  return (
    <div className={`inline-flex items-center justify-center ${className}`}>
      <img
        src="/assets/aistudio/WAEC-Verify-Image__1__033b6d2c.png"
        alt="WAEC Verify"
        referrerPolicy="no-referrer"
        className="h-full w-auto max-w-full object-contain"
      />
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
  logo?: React.ReactNode;
  description: string;
}

export const STRATEGIC_PARTNERS: PartnerRegistryItem[] = [
  {
    id: 'sidmach',
    name: 'Sidmach Technologies Limited',
    role: 'EdTech & WAEC Solutions Partner',
    scope: 'WAEC E-Study, CBT setups & verification systems',
    logo: <SidmachLogo className="h-11" />,
    description: 'Joint channel delivery of the WAEC E-Study platform, computer-based testing setups, school technology deployment, and secure academic verification.'
  },
  {
    id: 'waec-suite',
    name: 'WAEC E-Study & Verify',
    role: 'Assessment & Verification Platforms',
    scope: 'Digital exam prep & academic verification',
    logo: (
      <div className="flex flex-wrap items-center gap-3">
        <WaecEStudyLogo className="h-10" />
        <WaecVerifyLogo className="h-11" />
      </div>
    ),
    description: 'Institutional onboarding support for WAEC E-Study digital revision software and electronic verification workflows delivered through Sidmach.'
  },
  {
    id: 'british-council',
    name: 'British Council Support Affiliate',
    role: 'International Exam Support',
    scope: 'IELTS preparation & Cambridge TKT guidance',
    logo: <BritishCouncilLogo />,
    description: 'Structured IELTS candidate registration and preparation guidance alongside Cambridge Teacher Knowledge Test (TKT) professional development.'
  },
  {
    id: 'smart-host',
    name: 'Smart-Host Cyber Security USA',
    role: 'Security Advisory Alliance',
    scope: 'Cybersecurity awareness & IT security consulting',
    description: 'Collaborative cybersecurity awareness training, institutional security reviews, and practical staff defense readiness for organizations and schools.'
  },
  {
    id: 'nusa',
    name: 'Network USA (NUSA)',
    role: 'Strategic Educational Affiliate',
    scope: 'Cross-border educational advisory & youth initiatives',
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
            {partner.logo ? (
              <>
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
              </>
            ) : (
              <div className="space-y-1.5 pt-2 border-t border-[#EEE8DE]">
                <h3 className="font-display text-xl font-semibold text-[#0B2545] tracking-tight">
                  {partner.name}
                </h3>
                <p className="text-xs font-medium text-[#4A5A70]">
                  {partner.scope}
                </p>
                <p className="text-sm text-[#4A5A70] leading-relaxed pt-1">
                  {partner.description}
                </p>
              </div>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
