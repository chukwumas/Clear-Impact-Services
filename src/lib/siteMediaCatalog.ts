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
    label: 'Homepage Hero Video Poster / Fallback',
    pageGroup: 'Homepage',
    defaultImageUrl: EDITORIAL_MEDIA.heroEnterprise,
    defaultAlt: 'Clear Impact Services leadership and advisory team collaborating in Port Harcourt',
    defaultAspectClass: 'aspect-[16/9]',
    recommendedNote: 'Shown while the looping homepage hero video loads or if video playback is unavailable'
  },
  {
    slotId: 'home-practice-education',
    label: 'Homepage — Education & Assessment Panel',
    pageGroup: 'Homepage',
    defaultImageUrl: EDITORIAL_MEDIA.homeEducationStudents,
    defaultAlt: 'African students collaborating around a laptop during a digital learning and assessment session',
    defaultAspectClass: 'aspect-[4/3]',
    recommendedNote: 'Students, CBT lab, or teacher workshop photo'
  },
  {
    slotId: 'home-practice-advisory',
    label: 'Homepage — Corporate & Public Sector Panel',
    pageGroup: 'Homepage',
    defaultImageUrl: EDITORIAL_MEDIA.homeAdvisoryBoardroom,
    defaultAlt: 'Nigerian corporate and public-sector executives collaborating in a boardroom strategy session',
    defaultAspectClass: 'aspect-[4/3]',
    recommendedNote: 'Executive training or corporate consulting photo'
  },
  {
    slotId: 'home-practice-youth',
    label: 'Homepage — Youth Development Panel',
    pageGroup: 'Homepage',
    defaultImageUrl: EDITORIAL_MEDIA.homeYouthCohort,
    defaultAlt: 'African youth programme participants smiling together outdoors at a leadership initiative',
    defaultAspectClass: 'aspect-[4/3]',
    recommendedNote: 'Teen Talent Arena or youth leadership photo'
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
    defaultImageUrl: EDITORIAL_MEDIA.educationHallChairs,
    defaultAlt: 'Rows of structured seminar and examination hall chairs prepared for testing and educator training',
    defaultAspectClass: 'aspect-[4/3]',
    recommendedNote: 'CBT centre, seminar hall, or digital classroom photo'
  },
  {
    slotId: 'education-international',
    label: 'Education Page — STEM & Youth Programmes',
    pageGroup: 'Education & Assessment',
    defaultImageUrl: EDITORIAL_MEDIA.educationYouthVision,
    defaultAlt: 'Forward-looking young African innovator representing STEM enterprise and youth talent programmes',
    defaultAspectClass: 'aspect-[16/10]',
    recommendedNote: 'Educators, students, or youth innovation photo'
  },

  // =========================================================================
  // CORPORATE ADVISORY PAGE
  // =========================================================================
  {
    slotId: 'advisory-hero',
    label: 'Corporate Advisory Page — Hero Feature',
    pageGroup: 'Corporate Advisory',
    defaultImageUrl: EDITORIAL_MEDIA.advisoryBoardroomLead,
    defaultAlt: 'Executive facilitator leading a corporate strategy and capacity-building workshop',
    defaultAspectClass: 'aspect-[4/3]',
    recommendedNote: 'Boardroom advisory or executive workshop photo'
  },
  {
    slotId: 'training-tkt-prep',
    label: 'Training — Teacher Knowledge Test (TKT)',
    pageGroup: 'Corporate Advisory',
    defaultImageUrl: EDITORIAL_MEDIA.trainingEducatorPanel,
    defaultAlt: 'Educators and professionals collaborating during a Cambridge TKT preparation workshop',
    defaultAspectClass: 'aspect-[16/10]',
    recommendedNote: 'Teacher training cohort photo'
  },
  {
    slotId: 'training-op-excellence',
    label: 'Training — Operational Excellence',
    pageGroup: 'Corporate Advisory',
    defaultImageUrl: EDITORIAL_MEDIA.trainingOpConsult,
    defaultAlt: 'Two corporate consultants reviewing operational workflows over a laptop',
    defaultAspectClass: 'aspect-[16/10]',
    recommendedNote: 'Management operations workshop photo'
  },
  {
    slotId: 'training-leadership-dev',
    label: 'Training — Leadership Development',
    pageGroup: 'Corporate Advisory',
    defaultImageUrl: EDITORIAL_MEDIA.trainingLeadershipWalk,
    defaultAlt: 'Overhead editorial view of corporate professionals navigating a business district',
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
    defaultImageUrl: EDITORIAL_MEDIA.projectCorporateTower,
    defaultAlt: 'Modern curved glass corporate headquarters representing institutional capacity building',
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
    defaultAlt: 'Commercial RFID and mobile-enabled smart hotel door lock installed on a timber guest suite door',
    defaultAspectClass: 'aspect-[4/3]',
    recommendedNote: 'Real installed hotel smart lock or hotel lobby photo'
  },
  {
    slotId: 'hosp-smart-locks',
    label: 'Hospitality — Smart Door Locks & Room Automation',
    pageGroup: 'Hospitality Solutions',
    defaultImageUrl: EDITORIAL_MEDIA.hospitalityLock,
    defaultAlt: 'Smart Door Locks & Room Automation',
    defaultAspectClass: 'aspect-[4/3]',
    recommendedNote: 'Door lock hardware or mobile key photo'
  },
  {
    slotId: 'hosp-pms-software',
    label: 'Hospitality — Hotel Management Software (PMS)',
    pageGroup: 'Hospitality Solutions',
    defaultImageUrl: EDITORIAL_MEDIA.galleryHotelPms,
    defaultAlt: 'Hotel Management Software (PMS)',
    defaultAspectClass: 'aspect-[4/3]',
    recommendedNote: 'Front-desk reception software or operations photo'
  },
  {
    slotId: 'hosp-security-access',
    label: 'Hospitality — Hotel Security, CCTV & Digital Safes',
    pageGroup: 'Hospitality Solutions',
    defaultImageUrl: EDITORIAL_MEDIA.hospTechInspection,
    defaultAlt: 'Hotel Security, CCTV & Digital Safes',
    defaultAspectClass: 'aspect-[4/3]',
    recommendedNote: 'CISL engineers inspecting security or access systems'
  },
  {
    slotId: 'hosp-digital-transformation',
    label: 'Hospitality — Hotel Network, Wi-Fi & ICT Infrastructure',
    pageGroup: 'Hospitality Solutions',
    defaultImageUrl: EDITORIAL_MEDIA.hospTechLabFloorplan,
    defaultAlt: 'Hotel Network, Wi-Fi & ICT Infrastructure',
    defaultAspectClass: 'aspect-[4/3]',
    recommendedNote: 'Hotel floorplan networking or ICT engineering photo'
  },
  {
    slotId: 'hosp-hotel-setup',
    label: 'Hospitality — Financial & POS Business Automation',
    pageGroup: 'Hospitality Solutions',
    defaultImageUrl: EDITORIAL_MEDIA.hospTechWorkshopTeam,
    defaultAlt: 'Financial & POS Business Automation',
    defaultAspectClass: 'aspect-[4/3]',
    recommendedNote: 'Hotel automation engineering or POS terminal photo'
  },
  {
    slotId: 'hosp-staff-training',
    label: 'Hospitality — Staff Training & Operational Standards',
    pageGroup: 'Hospitality Solutions',
    defaultImageUrl: EDITORIAL_MEDIA.corporateAdvisory,
    defaultAlt: 'Staff Training & Operational Standards',
    defaultAspectClass: 'aspect-[4/3]',
    recommendedNote: 'Front-desk or hospitality staff training photo'
  },
  {
    slotId: 'hosp-procurement-partnerships',
    label: 'Hospitality — Turnkey Setup, Retrofits & Procurement',
    pageGroup: 'Hospitality Solutions',
    defaultImageUrl: EDITORIAL_MEDIA.hospTechLockService,
    defaultAlt: 'Turnkey Setup, Retrofits & Procurement',
    defaultAspectClass: 'aspect-[4/3]',
    recommendedNote: 'CISL technician installing hotel hardware'
  },
  {
    slotId: 'hosp-equipment-housekeeping',
    label: 'Hospitality Equipment — Housekeeping Carts',
    pageGroup: 'Hospitality Solutions',
    defaultImageUrl: EDITORIAL_MEDIA.hospCorridorHousekeeping,
    defaultAlt: 'Commercial housekeeping cart in a hotel guest corridor',
    defaultAspectClass: 'aspect-[4/3]',
    recommendedNote: 'Housekeeping cart or maid trolley photo'
  },
  {
    slotId: 'hosp-equipment-luggage',
    label: 'Hospitality Equipment — Luggage & Bellman Carts',
    pageGroup: 'Hospitality Solutions',
    defaultImageUrl: EDITORIAL_MEDIA.hospLobbyLuggageCart,
    defaultAlt: 'Stainless steel hotel bellman luggage cart in lobby',
    defaultAspectClass: 'aspect-[4/3]',
    recommendedNote: 'Hotel bellman or luggage trolley photo'
  },
  {
    slotId: 'hosp-equipment-room-service',
    label: 'Hospitality Equipment — Room Service & Beverage Trolleys',
    pageGroup: 'Hospitality Solutions',
    defaultImageUrl: EDITORIAL_MEDIA.hospRoomServiceTrolley,
    defaultAlt: 'Wood and brass hotel room service beverage trolley',
    defaultAspectClass: 'aspect-[4/3]',
    recommendedNote: 'Room service dining or beverage cart photo'
  },
  {
    slotId: 'hosp-equipment-laundry',
    label: 'Hospitality Equipment — Laundry & Linen Carts',
    pageGroup: 'Hospitality Solutions',
    defaultImageUrl: EDITORIAL_MEDIA.hospEnclosedHousekeeping,
    defaultAlt: 'Enclosed hotel housekeeping and linen cart',
    defaultAspectClass: 'aspect-[4/3]',
    recommendedNote: 'Laundry or enclosed linen trolley photo'
  },
  {
    slotId: 'hosp-equipment-utility',
    label: 'Hospitality Equipment — Guestroom & Utility Supply',
    pageGroup: 'Hospitality Solutions',
    defaultImageUrl: EDITORIAL_MEDIA.hospWoodLobbyCart,
    defaultAlt: 'Chrome hotel lobby luggage trolley',
    defaultAspectClass: 'aspect-[4/3]',
    recommendedNote: 'Hotel lobby or guestroom operational equipment photo'
  },
  {
    slotId: 'hosp-maint-locks',
    label: 'Hospitality Maintenance — Smart Door Locks',
    pageGroup: 'Hospitality Solutions',
    defaultImageUrl: EDITORIAL_MEDIA.hospTechLockService,
    defaultAlt: 'CISL engineer servicing a commercial hotel smart door lock',
    defaultAspectClass: 'aspect-[4/3]',
    recommendedNote: 'Technician installing or servicing hotel smart door lock'
  },
  {
    slotId: 'hosp-maint-safes',
    label: 'Hospitality Maintenance — Digital Hotel Safes',
    pageGroup: 'Hospitality Solutions',
    defaultImageUrl: EDITORIAL_MEDIA.hospTechBoardRepair,
    defaultAlt: 'CISL technician servicing electronic control board hardware',
    defaultAspectClass: 'aspect-[4/3]',
    recommendedNote: 'Digital safe or electronic board diagnostics photo'
  },
  {
    slotId: 'hosp-maint-telecom',
    label: 'Hospitality Maintenance — Telephone & PBX Systems',
    pageGroup: 'Hospitality Solutions',
    defaultImageUrl: EDITORIAL_MEDIA.hospHotelTelephone,
    defaultAlt: 'Commercial hotel guestroom telephone',
    defaultAspectClass: 'aspect-[4/3]',
    recommendedNote: 'Hotel guestroom telephone or PBX unit photo'
  },
  {
    slotId: 'hosp-maint-cctv',
    label: 'Hospitality Maintenance — CCTV & Video Surveillance',
    pageGroup: 'Hospitality Solutions',
    defaultImageUrl: EDITORIAL_MEDIA.hospTechDiagnostics,
    defaultAlt: 'CISL engineer testing structured CCTV and security cabling',
    defaultAspectClass: 'aspect-[4/3]',
    recommendedNote: 'Technician performing CCTV cabling or NVR diagnostics'
  },

  // =========================================================================
  // ABOUT & FULL SOLUTIONS MATRIX
  // =========================================================================
  {
    slotId: 'about-overview',
    label: 'About Page — Company Overview Photo',
    pageGroup: 'About & Solutions',
    defaultImageUrl: EDITORIAL_MEDIA.aboutPartnershipHands,
    defaultAlt: 'Interlocked hands symbolizing Clear Impact Services institutional partnerships and collaboration',
    defaultAspectClass: 'aspect-[4/3]',
    recommendedNote: 'Company team, partnership, or headquarters photo'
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
    defaultImageUrl: EDITORIAL_MEDIA.serviceConsultingGrowth,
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
