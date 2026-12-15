/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import heroEnterpriseImg from './assets/images/hero_cisl_enterprise_1794651471540.jpg';
import hospitalityLockImg from './assets/images/module_hospitality_lock_1794651472546.jpg';
import educationCbtImg from './assets/images/module_education_cbt_1794651472097.jpg';
import corporateAdvisoryImg from './assets/images/module_corporate_advisory_1794651472476.jpg';
import projectTeenTalentImg from './assets/images/project_teen_talent_1794651472770.jpg';
import galleryStemLabImg from './assets/images/gallery_stem_lab_1797196163514.jpg';
import galleryExecWorkshopImg from './assets/images/gallery_exec_workshop_1797196163179.jpg';
import galleryYouthArenaImg from './assets/images/gallery_youth_arena_1797196163434.jpg';
import galleryHotelPmsImg from './assets/images/gallery_hotel_pms_1797196163922.jpg';

import {
  ServicePillar,
  HospitalityService,
  HospitalityEquipmentCategory,
  HospitalityMaintenancePillar,
  HospitalityBrochure,
  TrainingProgram,
  ProjectEvent,
  Partnership,
  SchoolTransformationService,
  GalleryItem,
  BlogArticle,
  DownloadItem,
  TeamMember
} from './types';

export const EDITORIAL_MEDIA = {
  heroVideo: '/assets/aistudio/5392140_99ab5867.mp4',
  heroEnterprise: heroEnterpriseImg,
  hospitalityLock: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_14.33.35__3__59c09c8f.jpeg',
  hospitalityLockLegacy: hospitalityLockImg,
  hospTechLockService: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_14.33.28__5__7456550d.jpeg',
  hospTechInspection: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_14.33.35__5__a68b41fb.jpeg',
  hospTechLabFloorplan: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_14.33.28__3__8ff68e83.jpeg',
  hospTechWorkshopTeam: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_14.33.28__6__83a0bd6c.jpeg',
  hospTechDiagnostics: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_14.33.28_01b7fd1e.jpeg',
  hospTechBoardRepair: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_14.33.28__2__794e4c46.jpeg',
  hospTechMachining: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_14.33.28__1__fdebe63c.jpeg',
  hospCorridorHousekeeping: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_14.33.35_3c3ce5a6.jpeg',
  hospLobbyLuggageCart: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_14.33.32__7__2e0df6fb.jpeg',
  hospWoodLobbyCart: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_14.33.32__8__7a00ee47.jpeg',
  hospRoomServiceTrolley: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_14.33.29_a2a06f91.jpeg',
  hospEnclosedHousekeeping: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_14.33.32__10__769d5799.jpeg',
  hospServiceCabinetCart: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_14.33.32__9__565f0073.jpeg',
  hospHotelTelephone: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_14.33.32__1__26eb7077.jpeg',
  hospFlatbedCart: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_14.33.32__6__ba22536b.jpeg',
  // Landing page primary editorial photography (each used once)
  homeEducationStudents: '/assets/aistudio/photo-1562910859-be83f1df7b56_cdc40ad3.png',
  homeAdvisoryBoardroom: '/assets/aistudio/premium_photo-1707155465527-c5a2935b21cc_b2c4d10c.png',
  homeYouthCohort: '/assets/aistudio/photo-1584365132623-e273491c69d2_1827e3ef.png',
  galleryExecRow: '/assets/aistudio/premium_photo-1723809616710-32afb9dcd0ef_bf138394.png',
  galleryYouthBooth: '/assets/aistudio/photo-1716399233137-5f18a8e3520d_745a2a4b.png',
  // Inner-page unique editorial photography (each used once)
  educationHallChairs: '/assets/aistudio/chairs-7951845_1280_d8bd8060.jpg',
  educationYouthVision: '/assets/aistudio/black-man-business-thinking-about-footage-251757583_iconl_28ec9cc5.webp',
  advisoryBoardroomLead: '/assets/aistudio/premium_photo-1707155466125-a7943a37e8f9_5db90248.png',
  trainingEducatorPanel: '/assets/aistudio/photo-1573167627769-e201a7ddf409_072486a0.png',
  trainingOpConsult: '/assets/aistudio/5956707_a924d35a.jpg',
  trainingLeadershipWalk: '/assets/aistudio/passers-3688726_1280_ad7c0b26.jpg',
  projectCorporateTower: '/assets/aistudio/skyscraper-418189_1280_2b077825.jpg',
  serviceConsultingGrowth: '/assets/aistudio/teamwork-4338944_1280_e244396e.jpg',
  aboutPartnershipHands: '/assets/aistudio/hands-1917895_1280_646be5da.png',
  educationCbt: educationCbtImg,
  corporateAdvisory: corporateAdvisoryImg,
  teenTalent: projectTeenTalentImg,
  galleryStemLab: galleryStemLabImg,
  galleryExecWorkshop: galleryExecWorkshopImg,
  galleryYouthArena: galleryYouthArenaImg,
  galleryHotelPms: galleryHotelPmsImg,
};

export const CONTACT_INFO = {
  companyName: "Clear Impact Services Limited",
  tradingName: "CISL Africa",
  jurisdiction: "Federal Republic of Nigeria (Corporate Affairs Commission · CAMA 2020)",
  cacRcNumber: "RC 8112508",
  incorporationDate: "2 December 2024",
  tin: "32553464-0001",
  address: "Plot 114 Rumuosi / Rumuagholu Road, Off Airport Road, Rumuosi, Port Harcourt, Rivers State, Nigeria",
  phones: ["08037762620", "09020147466"],
  email: "info@cisl.africa",
  taglines: [
    "Professional Solutions With Lasting Impact",
    "Transforming Organizations Through Training, Technology & Innovation"
  ],
  socials: {
    whatsapp: "https://wa.me/2348037762620?text=Hello%20Clear%20Impact%20Services,%20I%20would%20like%20to%20inquire%20about%20your%20professional%20services..."
  }
};

export const CORE_SERVICES: ServicePillar[] = [
  {
    id: "digital-learning",
    title: "Educational & Digital Learning Services",
    shortDescription: "Deploying high-impact learning systems, teacher capacity curriculum, CBT examination setup, and STEM innovation challenges.",
    iconName: "GraduationCap",
    imageUrl: educationCbtImg,
    details: [
      "School Management Software & Automated Administration",
      "Electronic Attendance & Online Fee Collection",
      "WAEC E-Study, Verification & Exam Prep Platforms",
      "Computer, Robotics & Coding Labs",
      "Interactive Boards, AI Education & Digital Literacy",
      "CBT Examination Systems Setup",
      "Teacher Development (TKT) & School Websites",
      "Secondary STEM Enterprise Challenges"
    ]
  },
  {
    id: "international-exams",
    title: "International Examination Support",
    shortDescription: "Structured guidance and testing preparation support for international examination readiness.",
    iconName: "Globe",
    imageUrl: projectTeenTalentImg,
    details: [
      "IELTS Registration & Preparation Support",
      "Teacher Knowledge Test (TKT) Guidance",
      "Educational Consulting Services",
      "International Educational Opportunities Advice",
      "Cambridge Teachers Training and Related Curriculum Support"
    ]
  },
  {
    id: "consulting",
    title: "Corporate Consulting & Professional Training",
    shortDescription: "Empowering teams with leadership frameworks, strategic plans, and performance optimization workshops.",
    iconName: "Briefcase",
    imageUrl: EDITORIAL_MEDIA.serviceConsultingGrowth,
    details: [
      "Operational Excellence Training",
      "Leadership Development Programmes",
      "Executive Capacity Building",
      "Strategic Planning & Consulting",
      "Human Capacity Development",
      "Organizational Development",
      "Public Sector Reform Support",
      "Performance Management Training"
    ]
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity & Technology Services",
    shortDescription: "Protecting institutional integrity and delivering modern web-based software ecosystems.",
    iconName: "Shield",
    imageUrl: heroEnterpriseImg,
    details: [
      "Cybersecurity Awareness Training",
      "IT Security Consulting",
      "Website & App Development",
      "Digital Transformation Solutions",
      "Data Protection Awareness",
      "ICT Deployment Services",
      "Smart School Systems Integration",
      "Software & Enterprise Web Development"
    ]
  },
  {
    id: "branding",
    title: "Media, Branding & Creative Services",
    shortDescription: "Crafting modern identities, public campaigns, and target media solutions.",
    iconName: "Palette",
    imageUrl: corporateAdvisoryImg,
    details: [
      "Corporate Branding & Logos",
      "Graphic Design & Print Media",
      "Business Card & Stationary Design",
      "Social Media Management & Campaigns",
      "Targeted Media & Publicity Campaigns",
      "Executive Media Advisory",
      "Structured Digital Marketing",
      "Advertising & Communication Strategy"
    ]
  },
  {
    id: "hospitality",
    title: "Total Hospitality Solutions",
    shortDescription: "End-to-end digital hotel technology, commercial housekeeping and lobby equipment, and ongoing smart technology maintenance.",
    iconName: "Hotel",
    imageUrl: EDITORIAL_MEDIA.hospitalityLock,
    details: [
      "Hotel Management Software (PMS) & POS",
      "Smart Door Locks & Room Automation",
      "Hotel CCTV, Digital Safes & Access Control",
      "Hotel Wi-Fi, IP Telephony & ICT Infrastructure",
      "Housekeeping, Luggage & Room Service Carts",
      "Smart Lock, Safe, PBX & CCTV Maintenance",
      "Staff Training & Pre-Opening Commissioning"
    ]
  }
];

export const HOSPITALITY_SERVICES: HospitalityService[] = [
  {
    id: "smart-locks",
    title: "Smart Door Locks & Room Automation",
    tagline: "Keyless RFID, Mobile Access & Smart Energy Controls",
    description: "Commercial RFID, magnetic, MIFARE, Bluetooth, mobile, and biometric door lock ecosystems integrated with energy-saving switches and smart room controls to tighten guest security and reduce key replacement costs.",
    features: [
      "RFID, PIN, mobile app & keycard door lock installation",
      "Keycard encoders, programmers & centralized lock software",
      "Energy-saving card switches & smart room automation",
      "Master key hierarchy & timestamped door audit logs"
    ],
    specs: ["RFID & BLE keycard access", "Mobile & PIN entry", "Energy-saving switches", "Emergency mechanical override"],
    imageUrl: EDITORIAL_MEDIA.hospitalityLock
  },
  {
    id: "pms-software",
    title: "Hotel Management Software (PMS)",
    tagline: "Unified Reservations, Front Desk, Housekeeping & Billing",
    description: "End-to-end Property Management Systems connecting online bookings, express check-in/check-out, room housekeeping status, guest folios, and real-time executive reporting for single hotels and multi-property groups.",
    features: [
      "Reservation engine, front-desk check-in & check-out workflows",
      "Live housekeeping schedules & room inspection status maps",
      "Automated guest billing, POS linkage & night audit reporting",
      "Role-based staff permissions & multi-branch oversight"
    ],
    specs: ["Cloud & hybrid PMS", "Restaurant & bar POS sync", "Night audit & revenue reports", "Multi-property ready"],
    imageUrl: EDITORIAL_MEDIA.galleryHotelPms
  },
  {
    id: "security-access",
    title: "Hotel Security, CCTV & Digital Safes",
    tagline: "Comprehensive Property Surveillance & Guestroom Security",
    description: "Integrated IP and analogue CCTV surveillance, electronic guestroom safes, and zoned access control across corridors, lifts, stores, and administrative areas to protect guests, staff, and hotel assets.",
    features: [
      "HD IP/analogue CCTV cameras (dome, bullet & PTZ) with NVR/DVR",
      "Electronic keypad guestroom safes & security lock boxes",
      "Zoned access control for lifts, offices & back-of-house stores",
      "Remote management monitoring & structured security audits"
    ],
    specs: ["IP & NVR/DVR surveillance", "Digital keypad hotel safes", "Zoned staff access", "24/7 recording architecture"],
    imageUrl: EDITORIAL_MEDIA.hospTechInspection
  },
  {
    id: "digital-transformation",
    title: "Hotel Network, Wi-Fi & ICT Infrastructure",
    tagline: "Reliable High-Speed Connectivity & IP Communications",
    description: "Purpose-built hotel networking, segregated guest and operations Wi-Fi, structured ELV cabling, and PBX/PABX or IP guestroom telephony engineered for uninterrupted property-wide coverage.",
    features: [
      "High-speed enterprise guest Wi-Fi with captive portal controls",
      "Hotel PBX/PABX, VoIP & guestroom-to-reception intercoms",
      "Structured low-voltage (ELV) cabling & server room setup",
      "Cloud backups, VLAN isolation & resilient local network switching"
    ],
    specs: ["VLAN guest isolation", "PBX & IP telephony", "Structured ELV cabling", "Managed Wi-Fi coverage"],
    imageUrl: EDITORIAL_MEDIA.hospTechLabFloorplan
  },
  {
    id: "hotel-setup",
    title: "Financial & POS Business Automation",
    tagline: "Connected Restaurant, Bar, Inventory & Accounting Controls",
    description: "Eliminate manual leakages with integrated point-of-sale terminals for restaurants, lounges, spas, and bars linked directly to room folios, stock control, and accounting dashboards.",
    features: [
      "Restaurant, lounge, bar & room-service POS automation",
      "Direct room-charge posting & digital payment integration",
      "Kitchen, bar & store inventory tracking with variance alerts",
      "Automated daily revenue, tax & departmental profit reporting"
    ],
    specs: ["POS-to-PMS posting", "Inventory leakage controls", "Digital payment ready", "Automated reconciliation"],
    imageUrl: EDITORIAL_MEDIA.hospTechWorkshopTeam
  },
  {
    id: "staff-training",
    title: "Staff Training & Operational Standards",
    tagline: "Disciplined Front Desk, Housekeeping & Technical Readiness",
    description: "Practical, role-based training that pairs every system deployment with confident staff execution—covering reception etiquette, PMS accuracy, housekeeping SOPs, and engineering handover.",
    features: [
      "Front-desk etiquette, telephone handling & express check-in drills",
      "PMS cashiering, keycard programming & night-audit accuracy",
      "Housekeeping cart standards, room inspection & turnaround SOPs",
      "Supervisory leadership, shift handovers & preventive checks"
    ],
    specs: ["Hands-on hotel drills", "Departmental SOPs", "PMS & lock mastery", "Post-launch reviews"],
    imageUrl: corporateAdvisoryImg
  },
  {
    id: "procurement-partnerships",
    title: "Turnkey Setup, Retrofits & Procurement",
    tagline: "Coordinated Sourcing, Installation & Commissioning",
    description: "Whether outfitting a new hotel pre-opening or upgrading an operating property floor-by-floor, CISL coordinates OEM sourcing, hardware supply, installation, commissioning, and after-sales technical support.",
    features: [
      "Pre-opening technology blueprints & phased door-lock retrofits",
      "Consolidated procurement of locks, safes, phones & hotel carts",
      "Factory-vetted hardware with local spare-parts availability",
      "Post-installation testing, handover & maintenance SLAs"
    ],
    specs: ["Turnkey commissioning", "Zero-downtime retrofits", "Vetted OEM supply", "Port Harcourt support desk"],
    imageUrl: EDITORIAL_MEDIA.hospTechLockService
  }
];

export const HOSPITALITY_EQUIPMENT_CATEGORIES: HospitalityEquipmentCategory[] = [
  {
    id: "equip-housekeeping-carts",
    slotId: "hosp-equipment-housekeeping",
    title: "Housekeeping Carts & Maid Trolleys",
    subtitle: "Quiet, Durable Corridor Operations",
    description: "Heavy-duty hotel housekeeping trolleys engineered for smooth corridor movement, organized linen storage, dual laundry bags, and protective corner bumpers.",
    items: [
      "Multi-shelf steel, aluminium & wood-finish maid carts",
      "Dual waterproof linen & waste collection bags",
      "Lockable top amenity organizers & quiet swivel castors",
      "Enclosed corridor service cabinets for boutique & executive floors"
    ],
    imageUrl: EDITORIAL_MEDIA.hospCorridorHousekeeping,
    imageAlt: "Fully stocked commercial housekeeping cart in a hotel guest corridor",
    imageFit: "cover"
  },
  {
    id: "equip-luggage-carts",
    slotId: "hosp-equipment-luggage",
    title: "Luggage & Bellman Carts",
    subtitle: "Refined Arrival & Lobby Standards",
    description: "Polished stainless steel, brass-finish, and carpeted birdcage and flatbed luggage carts built to elevate guest arrivals while protecting lobby floors and walls.",
    items: [
      "Stainless steel & titanium-gold birdcage bellman carts",
      "Garment hanging rails for suits and executive luggage",
      "Carpeted non-slip decks with full wrap-around bumper guards",
      "Heavy-duty flatbed baggage trolleys for group check-ins"
    ],
    imageUrl: EDITORIAL_MEDIA.hospLobbyLuggageCart,
    imageAlt: "Polished stainless steel hotel bellman luggage cart in a modern hotel lobby",
    imageFit: "cover"
  },
  {
    id: "equip-room-service",
    slotId: "hosp-equipment-room-service",
    title: "Room Service, Beverage & Banquet Trolleys",
    subtitle: "In-Room Dining & Lounge Presentation",
    description: "Purpose-built dining, tea/coffee, and liquor service trolleys designed for safe corridor transport and clean tableside presentation.",
    items: [
      "Multi-tier wood, brass & stainless beverage and wine trolleys",
      "Foldable room-service dining tables & food delivery carts",
      "Spill-guard gallery rails & locking swivel wheels",
      "Banquet clearing, dishware & catering service trolleys"
    ],
    imageUrl: EDITORIAL_MEDIA.hospRoomServiceTrolley,
    imageAlt: "Wood and brass multi-tier hotel room service and beverage trolley",
    imageFit: "contain"
  },
  {
    id: "equip-laundry-linen",
    slotId: "hosp-equipment-laundry",
    title: "Laundry, Linen & Back-of-House Carts",
    subtitle: "High-Volume Linen & Utility Handling",
    description: "Hygienic linen collection trolleys, enclosed housekeeping cabinets, and utility carts built for daily back-of-house durability.",
    items: [
      "Enclosed linen transport cabinets & rolling laundry bins",
      "Clean-to-soiled separation carts for housekeeping workflows",
      "Heavy-load platform & storeroom restocking trolleys",
      "Replacement vinyl bags, castors & bumper accessories"
    ],
    imageUrl: EDITORIAL_MEDIA.hospEnclosedHousekeeping,
    imageAlt: "Enclosed hotel housekeeping and linen service cart with dual laundry bags",
    imageFit: "contain"
  },
  {
    id: "equip-guestroom-utility",
    slotId: "hosp-equipment-utility",
    title: "Guestroom Amenities & Operational Utility",
    subtitle: "Complete Room & Front-of-House Readiness",
    description: "Coordinated supply of guestroom electronic devices, room fixtures, and operational tools sourced, inspected, and installed under one accountable vendor.",
    items: [
      "Hotel guestroom telephones, digital safes & energy switches",
      "Luggage racks, waste bins, trays & guestroom accessories",
      "Lobby stanchions, directional signage & wet-floor safety gear",
      "Consolidated property sourcing, delivery & commissioning"
    ],
    imageUrl: EDITORIAL_MEDIA.hospWoodLobbyCart,
    imageAlt: "Chrome bellman luggage cart positioned inside a warm wood hotel reception lobby",
    imageFit: "cover"
  }
];

export const HOSPITALITY_MAINTENANCE_PILLARS: HospitalityMaintenancePillar[] = [
  {
    id: "maint-smart-locks",
    code: "A",
    slotId: "hosp-maint-locks",
    title: "Smart Door Locks & Key Card Systems",
    tagline: "Preventive Servicing, Encoding & Lock Mechanism Repairs",
    summary: "Keep every guestroom door dependable and secure. Our field engineers service commercial smart locks across all major hospitality access technologies, eliminating lockouts and dead-battery failures.",
    supportedSystems: [
      "RFID, electronic, magnetic & MIFARE hotel locks",
      "Mobile, Bluetooth & biometric hospitality locks",
      "Keycard encoders, programmers & lock management software",
      "Master key hierarchies & staff access cards"
    ],
    maintenanceScope: [
      "Scheduled preventive lock inspection, alignment & cleaning",
      "Battery audits, lock mortise & clutch mechanism repairs",
      "Encoder troubleshooting, software setup & card re-programming",
      "Spare part replacement & emergency lockout technical support"
    ],
    imageUrl: EDITORIAL_MEDIA.hospTechLockService,
    imageAlt: "CISL field engineer installing and servicing a commercial smart hotel door lock",
    imageFit: "cover"
  },
  {
    id: "maint-digital-safes",
    code: "B",
    slotId: "hosp-maint-safes",
    title: "Digital Hotel Safes & Electronic Security Boxes",
    tagline: "Keypad Servicing, Control Boards & Override Inspection",
    summary: "Guestroom safes must work effortlessly for every new arrival. CISL diagnoses keypad faults, repairs electronic control boards, and verifies emergency override mechanisms so reception never gets stuck.",
    supportedSystems: [
      "Electronic digital keypad guestroom safes",
      "Laptop-sized executive & suite security boxes",
      "Audit-trail & motorized bolt locking safes",
      "Master emergency override handsets & mechanical keys"
    ],
    maintenanceScope: [
      "Keypad, solenoid & electronic control board diagnostics and repair",
      "Battery compartment servicing & power-drain resolution",
      "Safe resetting, programming & master override verification",
      "New safe mounting, repositioning & preventive room-by-room checks"
    ],
    imageUrl: EDITORIAL_MEDIA.hospTechBoardRepair,
    imageAlt: "CISL electronics technician performing board-level diagnostics on hotel security hardware",
    imageFit: "cover"
  },
  {
    id: "maint-telephone-pbx",
    code: "C",
    slotId: "hosp-maint-telecom",
    title: "Hotel Telephone & Communication Systems",
    tagline: "PBX / PABX, IP Telephony, Intercoms & Guestroom Handsets",
    summary: "Maintain crystal-clear communication between guests, reception, housekeeping, and room service with structured servicing of exchange hardware, cabling, and room handsets.",
    supportedSystems: [
      "PBX, PABX & VoIP hotel exchange systems",
      "Guestroom analogue & IP hotel telephones",
      "Front-desk operator consoles & department extensions",
      "Internal hotel intercoms & wake-up call systems"
    ],
    maintenanceScope: [
      "Exchange hardware servicing, extension routing & programming",
      "Cabling fault tracing, noise reduction & line termination",
      "Guestroom handset repairs, speed-dial faceplate & cord replacement",
      "Reception console & wake-up call feature troubleshooting"
    ],
    imageUrl: EDITORIAL_MEDIA.hospHotelTelephone,
    imageAlt: "Commercial black hotel guestroom telephone with service speed-dial keys",
    imageFit: "contain"
  },
  {
    id: "maint-cctv-surveillance",
    code: "D",
    slotId: "hosp-maint-cctv",
    title: "Hotel CCTV & Video Surveillance Systems",
    tagline: "Cameras, NVR/DVR Storage, Cabling & Remote Monitoring",
    summary: "Ensure blind-spot-free recording and reliable playback across perimeters, lobbies, corridors, car parks, and back-of-house cash points through scheduled CCTV health audits.",
    supportedSystems: [
      "IP & analogue dome, bullet & PTZ surveillance cameras",
      "NVR & DVR recording servers and security hard drives",
      "Control-room monitoring screens & PoE network switches",
      "Management mobile & remote viewing applications"
    ],
    maintenanceScope: [
      "Camera cleaning, repositioning & night-vision verification",
      "Hard disk health checks, replacement & playback troubleshooting",
      "Cabling inspection, power-supply replacement & NVR firmware updates",
      "Remote viewing setup & staged upgrades from analogue to IP HD"
    ],
    imageUrl: EDITORIAL_MEDIA.hospTechDiagnostics,
    imageAlt: "CISL technical engineer testing structured security cabling with diagnostic equipment",
    imageFit: "cover"
  }
];

export const HOSPITALITY_BROCHURES: HospitalityBrochure[] = [
  {
    id: "brochure-hospitality-solutions",
    title: "CISL Total Hospitality Solutions Profile",
    subtitle: "Digital Hotel Technology · Equipment, Carts & Operational Tools",
    pagesLabel: "Official Profile · Available by Request",
    summary: "Complete overview of CISL's hospitality technology stack (PMS, smart door locks, CCTV, Wi-Fi, POS automation) alongside commercial hotel carts, luggage trolleys, laundry equipment, and turnkey supply.",
    highlights: [
      "Digital Hospitality & Hotel Technology (Section A)",
      "Hotel Equipment, Carts & Operational Tools (Section B)",
      "Turnkey sourcing, installation, commissioning & training"
    ],
    filePath: "",
    downloadFilename: ""
  },
  {
    id: "brochure-hospitality-maintenance",
    title: "CISL Hospitality Maintenance Solutions Profile",
    subtitle: "Smart Locks · Digital Safes · PBX Telephony · CCTV Systems",
    pagesLabel: "Official Profile · Available by Request",
    summary: "Detailed technical maintenance scope covering preventive servicing, repairs, upgrades, and support contracts for hotel smart door locks, digital safes, telephone/PBX networks, and CCTV surveillance.",
    highlights: [
      "Smart door locks, keycards, encoders & lock software",
      "Digital safes, PBX/IP telephones & CCTV NVR/DVR systems",
      "Installation, preventive maintenance, repairs & upgrades"
    ],
    filePath: "",
    downloadFilename: ""
  }
];

export const TRAINING_PROGRAMS: TrainingProgram[] = [
  {
    id: "tkt-prep",
    title: "Teacher Knowledge Test (TKT) Support",
    description: "Comprehensive preparation support for primary and secondary school educators aiming to earn globally recognized teaching credentials from Cambridge Assessment English.",
    duration: "2 Weeks Prep",
    targetAudience: "Educators, School Principals, Curriculum Advisors",
    imageUrl: EDITORIAL_MEDIA.trainingEducatorPanel,
    curriculum: [
      "Language and Background to Language Learning",
      "Lesson Planning and Classroom Resource Management",
      "Managing the Teaching and Learning Process",
      "Cambridge Evaluation Standards and Core Methodology"
    ]
  },
  {
    id: "op-excellence",
    title: "Operational Excellence Training",
    description: "Designed for corporate executives and public sector managers to streamline workflows, eliminate administrative bottlenecks, and establish structured quality management frameworks.",
    duration: "3-5 Days Intensive",
    targetAudience: "Department Heads, Operations Managers, Public Administrators",
    imageUrl: EDITORIAL_MEDIA.trainingOpConsult,
    curriculum: [
      "Principles of Lean Operations & Public Administration",
      "Bottleneck Analysis and Core Workflow Design",
      "Performance Management Indicators & Audits",
      "Change Management & Implementation Roadmaps"
    ]
  },
  {
    id: "leadership-dev",
    title: "Leadership Development Programmes",
    description: "Focuses on strategic decision-making, team coaching, emotional intelligence, and accountability frameworks for forward-thinking organizations.",
    duration: "Cohort Based",
    targetAudience: "Executive Directors, Division Heads, Senior Officers",
    imageUrl: EDITORIAL_MEDIA.trainingLeadershipWalk,
    curriculum: [
      "Strategic Vision Alignment & Team Motivation",
      "Conflict Resolution and Adaptive Governance",
      "Data-Driven Organizational Decision Making",
      "Fostering Corporate Innovation & Execution"
    ]
  }
];

export const PROJECTS_EVENTS: ProjectEvent[] = [
  {
    id: "stem-enterprise",
    title: "Secondary School STEM Enterprise Challenge",
    category: "academic",
    location: "Port Harcourt, Rivers State",
    description: "Secondary school showcase encouraging teams to build practical technology designs, computing prototypes, and enterprise solutions.",
    year: "Education Programme",
    imageUrl: educationCbtImg
  },
  {
    id: "gov-excellence",
    title: "Corporate & Public Sector Capacity Building",
    category: "corporate",
    location: "Rivers State, Nigeria",
    description: "Structured management and digital administration workshops designed to strengthen public and private sector operational performance.",
    year: "Advisory Track",
    imageUrl: EDITORIAL_MEDIA.projectCorporateTower
  },
  {
    id: "teen-talent",
    title: "Teen Talent Arena",
    category: "youth",
    location: "Port Harcourt, Rivers State",
    description: "A youth innovation and talent discovery platform focused on creative problem-solving, software logic, debate, and communication skills.",
    year: "Youth Initiative",
    imageUrl: projectTeenTalentImg
  },
  {
    id: "hotel-smart-systems",
    title: "Hotel Smart Access & PMS Modernisation",
    category: "hospitality",
    location: "Rivers State, Nigeria",
    description: "Deployment of electronic RFID/Bluetooth smart door locks, PMS reservation workflows, and front-desk staff operational training for hospitality properties.",
    year: "Hospitality Practice",
    imageUrl: hospitalityLockImg
  }
];

export const PARTNERSHIPS: Partnership[] = [
  {
    id: "sidmach",
    name: "Sidmach Technologies Limited",
    role: "EdTech & WAEC Solutions Partner",
    description: "Joint channel delivery of the WAEC E-Study platform, CBT examination setups, school technology deployment, and secure academic verification systems.",
    logoPlaceholder: "SM"
  },
  {
    id: "british-council",
    name: "British Council Support Affiliate",
    role: "International Examination Support",
    description: "Supporting IELTS preparation guidance, Cambridge Teacher Knowledge Test (TKT) candidate preparation, and international education advisory.",
    logoPlaceholder: "BC"
  },
  {
    id: "smart-host",
    name: "Smart-Host Cyber Security Company (USA)",
    role: "Security Advisory Alliance",
    description: "Collaboration on cybersecurity awareness workshops, organizational threat defence, and IT security consulting for institutions and enterprises.",
    logoPlaceholder: "SH"
  },
  {
    id: "nusa",
    name: "Network USA (NUSA) Membership",
    role: "International Education Affiliate",
    description: "Supporting cross-border educational advisory, institutional partnerships, and structured youth capacity initiatives.",
    logoPlaceholder: "NUSA"
  }
];

export const SCHOOL_TRANSFORMATION_SERVICES: SchoolTransformationService[] = [
  {
    code: "01",
    title: "School Management Software & Automated Administration",
    summary: "Streamlined student records, grading, timetables, reporting, and paperless administrative workflows for modern schools."
  },
  {
    code: "02",
    title: "Electronic Attendance & Online Fee Collection",
    summary: "Automated student and staff attendance tracking paired with transparent digital school fee billing and payment reconciliation."
  },
  {
    code: "03",
    title: "Digital Learning & Exam Prep Platforms",
    summary: "Interactive digital learning tools, WAEC E-Study onboarding, and structured computer-based assessment preparation."
  },
  {
    code: "04",
    title: "Computer, Robotics & Coding Labs",
    summary: "Complete planning, hardware installation, and practical programme support for school computing, robotics, and coding laboratories."
  },
  {
    code: "05",
    title: "Interactive Boards, AI Education & Digital Literacy",
    summary: "Smart classroom interactive displays alongside structured AI education and foundational digital literacy for learners and educators."
  },
  {
    code: "06",
    title: "Teacher Development & School Websites",
    summary: "Continuous educator capacity building (including Cambridge TKT guidance) paired with credible, well-managed school websites."
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-stem-2025",
    title: "2025 Secondary School STEM Enterprise Challenge",
    category: "school",
    location: "Port Harcourt, Rivers State",
    description: "Secondary school finalists presenting applied engineering concepts on stage at the 2025 Secondary School STEM Enterprise Challenge—convened by Clear Impact Services Limited, hosted with the Rivers State Ministry of Education, and supported by Sidmach Technologies and WAEC eStudy.",
    imageUrl: "/assets/aistudio/file_00000000acbc81f4a1923fd0d54b3ef8_4636f8cf.png"
  },
  {
    id: "gal-nusa-2024",
    title: "Network USA (NUSA) Leadership Engagement",
    category: "training",
    location: "Nigeria · U.S.–Nigeria Engagement",
    description: "Clear Impact Services Limited Managing Director Ferdinand Iheagwam with institutional and international delegates during a Network USA (NUSA) leadership and partnership engagement.",
    imageUrl: "/assets/aistudio/IMG-20240321-WA0017_f2ab97ce.jpg",
    photoCount: 3,
    galleryImages: [
      "/assets/aistudio/IMG-20240326-WA0022_ed10d419.jpg",
      "/assets/aistudio/IMG-20240321-WA0015_7e61bc24.jpg",
      "/assets/aistudio/IMG-20240321-WA0014_47361cdb.jpg"
    ]
  },
  {
    id: "gal-1",
    title: "Corporate Leadership & Operations Workshop",
    category: "training",
    location: "Port Harcourt, Rivers State",
    description: "Structured executive consulting and workflow strategy sessions tailored for management teams and public-sector leaders.",
    imageUrl: EDITORIAL_MEDIA.galleryExecRow
  },
  {
    id: "gal-4",
    title: "Teen Talent Arena & Youth Pitch Stage",
    category: "youth",
    location: "Port Harcourt, Rivers State",
    description: "Secondary school innovators pitching applied ideas and community enterprise projects before peers and mentors.",
    imageUrl: EDITORIAL_MEDIA.galleryYouthBooth
  },
  {
    id: "gal-2",
    title: "Hospitality Hardware & Systems Commissioning",
    category: "hospitality",
    location: "Rivers State, Nigeria",
    description: "Commercial hotel lock engineering, Property Management Software commissioning, and hospitality technical readiness.",
    imageUrl: EDITORIAL_MEDIA.hospTechMachining
  },
  {
    id: "gal-3",
    title: "Secondary School Robotics & STEM Lab",
    category: "school",
    location: "Port Harcourt, Rivers State",
    description: "Educators guiding secondary school students through hands-on robotics, circuits, and digital assessment readiness.",
    imageUrl: galleryStemLabImg
  }
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: "blog-1",
    title: "Modernizing Secondary Education: Deploying CBT and Digital Classrooms",
    category: "Ed-Tech",
    author: "Education & Assessment Division",
    date: "June 12, 2026",
    summary: "Why pairing WAEC E-Study tools, CBT readiness, and teacher development supports stronger exam preparation for Nigerian secondary schools.",
    content: "Preparing secondary students for computer-based examinations requires more than placing computers in a room. Schools need structured revision workflows, reliable practice platforms, and teachers equipped to track where learners struggle.\n\nThrough our alignment with Sidmach Technologies, CISL helps schools integrate WAEC E-Study diagnostics and organize dependable CBT labs. Pairing digital access for students with educator preparation tracks such as the Cambridge Teacher Knowledge Test (TKT) connects classroom teaching directly with measurable assessment readiness.",
    imageUrl: educationCbtImg
  },
  {
    id: "blog-2",
    title: "Building Operational Discipline Across Public and Private Organizations",
    category: "Corporate Leadership",
    author: "Corporate Advisory Practice",
    date: "May 28, 2026",
    summary: "How clear workflow accountability, practical management training, and structured performance reviews reduce everyday execution bottlenecks.",
    content: "When organizations miss delivery targets, the root cause is often unclear handoffs and inconsistent tracking rather than lack of effort.\n\nClear Impact works with leadership teams across corporate enterprises and public departments to map daily bottlenecks, establish realistic performance indicators, and coach middle managers on consistent execution. Practical training programs anchor strategic plans in everyday operational habits.",
    imageUrl: corporateAdvisoryImg
  },
  {
    id: "blog-3",
    title: "Defending Institutional Data: Why Cybersecurity Awareness Begins With Staff",
    category: "Cybersecurity",
    author: "Technology & Security Desk",
    date: "April 15, 2026",
    summary: "Practical staff awareness training and sensible access hygiene help schools, hotels, and corporate offices reduce everyday phishing and data exposure risks.",
    content: "As schools, hotels, and public agencies adopt cloud tools and digital records, everyday staff habits become a critical line of defence. Phishing messages, reused passwords, and shared administrative logins can expose sensitive institutional and guest data.\n\nWorking alongside Smart-Host Cyber Security USA, CISL helps organizations combine practical staff awareness workshops with clear access policies and foundational IT security reviews.",
    imageUrl: EDITORIAL_MEDIA.galleryExecRow
  },
  {
    id: "blog-hotel-tech",
    title: "The Modern Hotel Blueprint: Upgrading Nigerian Hotels with Smart Locks & Cloud PMS",
    category: "Hospitality Tech",
    author: "Hospitality Solutions Division",
    date: "July 02, 2026",
    summary: "How keyless smart door locks, structured cloud property management, and trained front-desk teams help Nigerian hotels tighten security and streamline guest arrivals.",
    content: "The Nigerian hospitality landscape continues to raise operational expectations. Business travelers and domestic guests alike judge properties by reliable check-in speed, consistent room security, and attentive service.\n\nMechanical keys and worn magnetic-stripe systems create ongoing replacement costs and weak access visibility. Pairing commercial-grade RFID and Bluetooth smart locks with a modern Property Management System gives operators clear room-status oversight, disciplined billing records, and faster key issuance at reception.\n\nTechnology succeeds in hospitality when people are trained alongside hardware. Combining system upgrades with practical front-desk, housekeeping, and supervisory training ensures technology translates directly into a dependable guest experience.",
    imageUrl: hospitalityLockImg
  }
];

export const DOWNLOADS_CATALOG: DownloadItem[] = [
  {
    id: "doc-hospitality-solutions",
    title: "CISL Total Hospitality Solutions Profile",
    category: "Hospitality",
    fileSize: "Hospitality Profile · Email Delivery",
    description: "Overview of Digital Hotel Technology (PMS, smart door locks, CCTV, Wi-Fi, POS) and Hotel Equipment, Carts & Operational Tools.",
    filePath: ""
  },
  {
    id: "doc-hospitality-maintenance",
    title: "CISL Hospitality Maintenance Solutions Profile",
    category: "Hospitality",
    fileSize: "Maintenance Profile · Email Delivery",
    description: "Technical maintenance scope covering hotel smart door locks, digital safes, PBX/IP telephones, and CCTV video surveillance servicing.",
    filePath: ""
  },
  {
    id: "doc-2",
    title: "WAEC E-Study School Onboarding Brief",
    category: "Educational",
    fileSize: "Programme Brief · Email Delivery",
    description: "Summary of WAEC E-Study digital features, CBT readiness requirements, and institutional licensing steps.",
    filePath: ""
  },
  {
    id: "doc-1",
    title: "Clear Impact Services Limited Corporate Profile",
    category: "Corporate",
    fileSize: "Corporate Profile · Email Delivery",
    description: "Overview of our educational technology, corporate advisory, youth programmes, and hospitality technology capabilities.",
    filePath: ""
  },
  {
    id: "doc-3",
    title: "Executive Training & Capacity Building Calendar",
    category: "Schedules",
    fileSize: "Schedule Overview · Email Delivery",
    description: "Curriculum outlines, delivery formats, and group booking options for Operational Excellence and Leadership programmes.",
    filePath: ""
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "exec-ferdinand-iheagwam",
    department: "Executive Management",
    name: "Ferdinand Iheagwam",
    role: "Managing Director",
    bio: "Ferdinand Iheagwam is an accomplished education consultant, business development strategist, and institutional transformation expert with extensive experience in education development, digital transformation, capacity building, and strategic partnerships.",
    imageUrl: "/assets/aistudio/Ferdy_Iheagwam_-_Managing_Director_e9a3665a.png",
    tier: "directorate",
    order: 1
  },
  {
    id: "exec-ifeoma-ferdy-iheagwam",
    department: "Executive Management",
    name: "Ifeoma Ferdy-Iheagwam",
    role: "Director",
    bio: "Ifeoma Ferdy-Iheagwam is a highly driven professional with a Master's degree in Cooperative Economics, bringing a strong blend of academic expertise, business development experience, sales strategy, and digital transformation capabilities.",
    imageUrl: "/assets/aistudio/Ifeoma_Ferdy-Iheagwam_-_Director_portrait_hd.jpeg",
    tier: "directorate",
    order: 2
  },
  {
    id: "exec-kingsley-ndukwu",
    department: "Executive Management",
    name: "Engr. Kingsley Ndukwu",
    role: "Director, Operations",
    bio: "Engr. Kingsley Ndukwu is a results-driven operations leader with deep expertise in executive operations management, operational execution, and daily operations control. He has led the operational engine behind the mission, turning strategy into reliable delivery across multiple states while keeping programs, people, and budgets running so leadership can focus on impact.",
    imageUrl: "/assets/aistudio/Engr._Kingsley_Ndukwu_-_Director__Operations__3dd8206f.jpeg",
    tier: "directorate",
    order: 3
  },
  {
    id: "team-bliss-oborolo",
    department: "Education & Assessment",
    name: "Bliss Oborolo",
    role: "Head, Education Business",
    bio: "",
    imageUrl: "/assets/aistudio/Bliss_Oborolo_-_Head__Education_Business_39e4d0b7.jpeg",
    tier: "team",
    order: 4
  },
  {
    id: "team-glory-tariebi-samuel",
    department: "Hospitality Solutions",
    name: "Glory Tariebi Samuel",
    role: "Head, Hospitality Solutions",
    bio: "",
    imageUrl: "/assets/aistudio/Glory_Tariebi_Samuel_-_Head_Hospitality_Solutions_portrait.jpeg",
    tier: "team",
    order: 5
  }
];
