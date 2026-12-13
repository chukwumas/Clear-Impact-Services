/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { EDITORIAL_MEDIA } from '../data';
import { SiteImageSlotDefinition } from '../types';

export const SITE_IMAGE_SLOTS: SiteImageSlotDefinition[] = [
  // =========================================================================
  // HOMEPAGE
  // =========================================================================
  {
    slotId: 'home-hero',
    label: 'Homepage Hero Photo',
    pageGroup: 'Homepage',
    defaultImageUrl: EDITORIAL_MEDIA.heroEnterprise,
    defaultAlt: 'Clear Impact Services leadership and advisory team collaborating in Port Harcourt',
    defaultAspectClass: 'aspect-[4/3]',
    recommendedNote: 'Landscape 4:3 or portrait 3:4 real team or office photo'
  },
  {
    slotId: 'home-practice-education',
    label: 'Homepage — Education & Assessment Panel',
    pageGroup: 'Homepage',
    defaultImageUrl: EDITORIAL_MEDIA.educationCbt,
    defaultAlt: 'Nigerian secondary school students learning inside a digital CBT workstation room',
    defaultAspectClass: 'aspect-[4/3]',
    recommendedNote: 'Students, CBT lab, or teacher workshop photo'
  },
  {
    slotId: 'home-practice-advisory',
    label: 'Homepage — Corporate & Public Sector Panel',
    pageGroup: 'Homepage',
    defaultImageUrl: EDITORIAL_MEDIA.corporateAdvisory,
    defaultAlt: 'Senior professionals participating in an executive strategy and training session',
    defaultAspectClass: 'aspect-[4/3]',
    recommendedNote: 'Executive training or corporate consulting photo'
  },
  {
    slotId: 'home-practice-youth',
    label: 'Homepage — Youth Development Panel',
    pageGroup: 'Homepage',
    defaultImageUrl: EDITORIAL_MEDIA.teenTalent,
    defaultAlt: 'Secondary school students presenting applied innovation concepts at Teen Talent Arena',
    defaultAspectClass: 'aspect-[4/3]',
    recommendedNote: 'Teen Talent Arena or student STEM showcase photo'
  },
  {
    slotId: 'home-practice-hospitality',
    label: 'Homepage — Hospitality Solutions Panel',
    pageGroup: 'Homepage',
    defaultImageUrl: EDITORIAL_MEDIA.hospitalityLock,
    defaultAlt: 'Commercial smart RFID hotel door lock installed on a timber guest suite door',
    defaultAspectClass: 'aspect-[4/3]',
    recommendedNote: 'Hotel smart lock installation or front-desk photo'
  },

  // =========================================================================
  // EDUCATION & ASSESSMENT PAGE
  // =========================================================================
  {
    slotId: 'education-hero',
    label: 'Education Page — Hero Feature',
    pageGroup: 'Education & Assessment',
    defaultImageUrl: EDITORIAL_MEDIA.educationCbt,
    defaultAlt: 'Secondary school students preparing for computer-based examinations inside a CBT lab',
    defaultAspectClass: 'aspect-[4/3]',
    recommendedNote: 'CBT centre or digital classroom photo'
  },
  {
    slotId: 'education-international',
    label: 'Education Page — International Exams & TKT',
    pageGroup: 'Education & Assessment',
    defaultImageUrl: EDITORIAL_MEDIA.teenTalent,
    defaultAlt: 'Educators and candidates collaborating on international assessment preparation',
    defaultAspectClass: 'aspect-[16/10]',
    recommendedNote: 'Educators, candidates, or classroom seminar photo'
  },

  // =========================================================================
  // CORPORATE ADVISORY PAGE
  // =========================================================================
  {
    slotId: 'advisory-hero',
    label: 'Corporate Advisory Page — Hero Feature',
    pageGroup: 'Corporate Advisory',
    defaultImageUrl: EDITORIAL_MEDIA.corporateAdvisory,
    defaultAlt: 'Corporate executives and public administrators in a structured training workshop',
    defaultAspectClass: 'aspect-[4/3]',
    recommendedNote: 'Boardroom advisory or staff workshop photo'
  },
  {
    slotId: 'training-tkt-prep',
    label: 'Training — Teacher Knowledge Test (TKT)',
    pageGroup: 'Corporate Advisory',
    defaultImageUrl: EDITORIAL_MEDIA.educationCbt,
    defaultAlt: 'Teacher Knowledge Test (TKT) Support',
    defaultAspectClass: 'aspect-[16/10]',
    recommendedNote: 'Teacher training cohort photo'
  },
  {
    slotId: 'training-op-excellence',
    label: 'Training — Operational Excellence',
    pageGroup: 'Corporate Advisory',
    defaultImageUrl: EDITORIAL_MEDIA.corporateAdvisory,
    defaultAlt: 'Operational Excellence Training',
    defaultAspectClass: 'aspect-[16/10]',
    recommendedNote: 'Management operations workshop photo'
  },
  {
    slotId: 'training-leadership-dev',
    label: 'Training — Leadership Development',
    pageGroup: 'Corporate Advisory',
    defaultImageUrl: EDITORIAL_MEDIA.heroEnterprise,
    defaultAlt: 'Leadership Development Programmes',
    defaultAspectClass: 'aspect-[16/10]',
    recommendedNote: 'Executive leadership session photo'
  },

  // =========================================================================
  // PROJECTS & YOUTH (SHARED ACROSS HOMEPAGE + PROJECTS PAGE)
  // =========================================================================
  {
    slotId: 'project-stem-enterprise',
    label: 'Project — Secondary School STEM Challenge',
    pageGroup: 'Projects & Youth',
    defaultImageUrl: EDITORIAL_MEDIA.educationCbt,
    defaultAlt: 'Secondary School STEM Enterprise Challenge',
    defaultAspectClass: 'aspect-[16/10]',
    recommendedNote: 'STEM showcase or student computing project photo'
  },
  {
    slotId: 'project-gov-excellence',
    label: 'Project — Corporate & Public Sector Capacity',
    pageGroup: 'Projects & Youth',
    defaultImageUrl: EDITORIAL_MEDIA.corporateAdvisory,
    defaultAlt: 'Corporate & Public Sector Capacity Building',
    defaultAspectClass: 'aspect-[16/10]',
    recommendedNote: 'Public or corporate seminar photo'
  },
  {
    slotId: 'project-teen-talent',
    label: 'Project — Teen Talent Arena',
    pageGroup: 'Projects & Youth',
    defaultImageUrl: EDITORIAL_MEDIA.teenTalent,
    defaultAlt: 'Teen Talent Arena',
    defaultAspectClass: 'aspect-[16/10]',
    recommendedNote: 'Teen Talent Arena stage or student presentation photo'
  },
  {
    slotId: 'project-hotel-smart-systems',
    label: 'Project — Hotel Smart Access & PMS',
    pageGroup: 'Projects & Youth',
    defaultImageUrl: EDITORIAL_MEDIA.hospitalityLock,
    defaultAlt: 'Hotel Smart Access & PMS Modernisation',
    defaultAspectClass: 'aspect-[16/10]',
    recommendedNote: 'Hotel smart lock deployment or reception desk photo'
  },

  // =========================================================================
  // HOSPITALITY SOLUTIONS PAGE
  // =========================================================================
  {
    slotId: 'hospitality-hero',
    label: 'Hospitality Page — Hero Feature',
    pageGroup: 'Hospitality Solutions',
    defaultImageUrl: EDITORIAL_MEDIA.hospitalityLock,
    defaultAlt: 'Commercial RFID and Bluetooth hotel door lock installed on a timber guest suite door',
    defaultAspectClass: 'aspect-[4/3]',
    recommendedNote: 'Real installed hotel smart lock or hotel lobby photo'
  },
  {
    slotId: 'hosp-smart-locks',
    label: 'Hospitality — Smart Locks & Technology',
    pageGroup: 'Hospitality Solutions',
    defaultImageUrl: EDITORIAL_MEDIA.hospitalityLock,
    defaultAlt: 'Smart Locks & Hotel Technology',
    defaultAspectClass: 'aspect-[4/3]',
    recommendedNote: 'Door lock hardware or mobile key photo'
  },
  {
    slotId: 'hosp-pms-software',
    label: 'Hospitality — Hotel Management Software (PMS)',
    pageGroup: 'Hospitality Solutions',
    defaultImageUrl: EDITORIAL_MEDIA.heroEnterprise,
    defaultAlt: 'Hotel Management Software',
    defaultAspectClass: 'aspect-[4/3]',
    recommendedNote: 'Front-desk reception software or operations photo'
  },
  {
    slotId: 'hosp-security-access',
    label: 'Hospitality — Security & Access Control',
    pageGroup: 'Hospitality Solutions',
    defaultImageUrl: EDITORIAL_MEDIA.hospitalityLock,
    defaultAlt: 'Security & Access Control',
    defaultAspectClass: 'aspect-[4/3]',
    recommendedNote: 'Keycard access or zoned facility security photo'
  },
  {
    slotId: 'hosp-digital-transformation',
    label: 'Hospitality — Digital Transformation',
    pageGroup: 'Hospitality Solutions',
    defaultImageUrl: EDITORIAL_MEDIA.heroEnterprise,
    defaultAlt: 'Digital Transformation',
    defaultAspectClass: 'aspect-[4/3]',
    recommendedNote: 'Hotel Wi-Fi, networking, or digital desk photo'
  },
  {
    slotId: 'hosp-hotel-setup',
    label: 'Hospitality — Hotel Setup & Upgrading',
    pageGroup: 'Hospitality Solutions',
    defaultImageUrl: EDITORIAL_MEDIA.hospitalityLock,
    defaultAlt: 'Hotel Setup & Upgrading',
    defaultAspectClass: 'aspect-[4/3]',
    recommendedNote: 'Hotel commissioning or retrofit work photo'
  },
  {
    slotId: 'hosp-staff-training',
    label: 'Hospitality — Staff Training',
    pageGroup: 'Hospitality Solutions',
    defaultImageUrl: EDITORIAL_MEDIA.corporateAdvisory,
    defaultAlt: 'Staff Training',
    defaultAspectClass: 'aspect-[4/3]',
    recommendedNote: 'Front-desk or hospitality staff training photo'
  },
  {
    slotId: 'hosp-procurement-partnerships',
    label: 'Hospitality — Procurement & Partnerships',
    pageGroup: 'Hospitality Solutions',
    defaultImageUrl: EDITORIAL_MEDIA.hospitalityLock,
    defaultAlt: 'Procurement & Partnerships',
    defaultAspectClass: 'aspect-[4/3]',
    recommendedNote: 'Hotel equipment, safes, or hardware supply photo'
  },

  // =========================================================================
  // ABOUT & FULL SOLUTIONS MATRIX
  // =========================================================================
  {
    slotId: 'about-overview',
    label: 'About Page — Company Overview Photo',
    pageGroup: 'About & Solutions',
    defaultImageUrl: EDITORIAL_MEDIA.heroEnterprise,
    defaultAlt: 'Clear Impact Services advisory and operations team in Port Harcourt',
    defaultAspectClass: 'aspect-[4/3]',
    recommendedNote: 'Company team or headquarters photo'
  },
  {
    slotId: 'service-digital-learning',
    label: 'Solutions Matrix — Educational & Digital Learning',
    pageGroup: 'About & Solutions',
    defaultImageUrl: EDITORIAL_MEDIA.educationCbt,
    defaultAlt: 'Educational & Digital Learning Services',
    defaultAspectClass: 'aspect-[16/10]',
    recommendedNote: 'Digital learning or CBT photo'
  },
  {
    slotId: 'service-international-exams',
    label: 'Solutions Matrix — International Examination Support',
    pageGroup: 'About & Solutions',
    defaultImageUrl: EDITORIAL_MEDIA.teenTalent,
    defaultAlt: 'International Examination Support',
    defaultAspectClass: 'aspect-[16/10]',
    recommendedNote: 'Exam prep or educator mentoring photo'
  },
  {
    slotId: 'service-consulting',
    label: 'Solutions Matrix — Corporate Consulting & Training',
    pageGroup: 'About & Solutions',
    defaultImageUrl: EDITORIAL_MEDIA.corporateAdvisory,
    defaultAlt: 'Corporate Consulting & Professional Training',
    defaultAspectClass: 'aspect-[16/10]',
    recommendedNote: 'Corporate consulting session photo'
  },
  {
    slotId: 'service-cybersecurity',
    label: 'Solutions Matrix — Cybersecurity & Technology',
    pageGroup: 'About & Solutions',
    defaultImageUrl: EDITORIAL_MEDIA.heroEnterprise,
    defaultAlt: 'Cybersecurity & Technology Services',
    defaultAspectClass: 'aspect-[16/10]',
    recommendedNote: 'IT security or enterprise tech photo'
  },
  {
    slotId: 'service-branding',
    label: 'Solutions Matrix — Media, Branding & Creative',
    pageGroup: 'About & Solutions',
    defaultImageUrl: EDITORIAL_MEDIA.corporateAdvisory,
    defaultAlt: 'Media, Branding & Creative Services',
    defaultAspectClass: 'aspect-[16/10]',
    recommendedNote: 'Brand campaign or media production photo'
  },
  {
    slotId: 'service-hospitality',
    label: 'Solutions Matrix — Total Hospitality Solutions',
    pageGroup: 'About & Solutions',
    defaultImageUrl: EDITORIAL_MEDIA.hospitalityLock,
    defaultAlt: 'Total Hospitality Solutions',
    defaultAspectClass: 'aspect-[16/10]',
    recommendedNote: 'Smart lock or hotel operations photo'
  }
];

export const SITE_IMAGE_SLOT_MAP: Record<string, SiteImageSlotDefinition> = SITE_IMAGE_SLOTS.reduce(
  (acc, slot) => {
    acc[slot.slotId] = slot;
    return acc;
  },
  {} as Record<string, SiteImageSlotDefinition>
);

export const SITE_IMAGE_PAGE_GROUPS: SiteImageSlotDefinition['pageGroup'][] = [
  'Homepage',
  'Education & Assessment',
  'Corporate Advisory',
  'Projects & Youth',
  'Hospitality Solutions',
  'About & Solutions'
];
