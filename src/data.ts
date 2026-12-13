/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import heroEnterpriseImg from './assets/images/hero_cisl_enterprise_1794651471540.jpg';
import hospitalityLockImg from './assets/images/module_hospitality_lock_1794651472546.jpg';
import educationCbtImg from './assets/images/module_education_cbt_1794651472097.jpg';
import corporateAdvisoryImg from './assets/images/module_corporate_advisory_1794651472476.jpg';
import projectTeenTalentImg from './assets/images/project_teen_talent_1794651472770.jpg';

import {
  ServicePillar,
  HospitalityService,
  TrainingProgram,
  ProjectEvent,
  Partnership,
  GalleryItem,
  BlogArticle,
  DownloadItem,
  TeamMember
} from './types';

export const EDITORIAL_MEDIA = {
  heroEnterprise: heroEnterpriseImg,
  hospitalityLock: hospitalityLockImg,
  educationCbt: educationCbtImg,
  corporateAdvisory: corporateAdvisoryImg,
  teenTalent: projectTeenTalentImg,
};

export const CONTACT_INFO = {
  companyName: "Clear Impact Services Limited",
  tradingName: "CISL Africa",
  jurisdiction: "Federal Republic of Nigeria (Corporate Affairs Commission)",
  cacRcNumber: "Registered in Nigeria (RC number available on formal proposals & invoices)",
  tin: "Registered Corporate TIN (available on formal invoices & tax documentation)",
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
      "WAEC E-Study Platform Integration",
      "WAEC Verification Solutions",
      "Secondary STEM Enterprise Challenge",
      "CBT Examination Systems Setup",
      "Digital Learning Platforms",
      "Teacher Development Programmes (TKT)",
      "School Technology Deployment",
      "Secondary School Academic Competitions"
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
    imageUrl: corporateAdvisoryImg,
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
    shortDescription: "Everything your hotel needs to run to standard, from planning and setup to technology, training, and ongoing support.",
    iconName: "Hotel",
    imageUrl: hospitalityLockImg,
    details: [
      "Smart Locks & Hotel Technology",
      "Hotel Management Software (PMS)",
      "Security & Access Control",
      "Digital Transformation & Cloud Integrations",
      "Hotel Setup & Modernisation Upgrading",
      "Staff Training & Front Desk Excellence",
      "Procurement & Hospitality Partnerships"
    ]
  }
];

export const HOSPITALITY_SERVICES: HospitalityService[] = [
  {
    id: "smart-locks",
    title: "Smart Locks & Hotel Technology",
    tagline: "Keyless, Mobile-Ready, and Automated Guest Access",
    description: "Electronic door locks, keyless and mobile-ready entry, mobile check-in, and smart room automation. Empower your guests with modern frictionless arrivals while cutting key replacement costs.",
    features: [
      "Commercial-grade RFID & BLE smart door locks",
      "Mobile check-in with contactless digital room keys",
      "Smart room automation (energy conservation & lighting)",
      "Audit trail logging with real-time room entry history"
    ],
    specs: ["RFID & BLE keycard access", "Bluetooth compatible", "Long-life battery operation", "Emergency mechanical override"],
    imageUrl: hospitalityLockImg
  },
  {
    id: "pms-software",
    title: "Hotel Management Software",
    tagline: "End-to-End Cloud Property Management (PMS)",
    description: "Property management, reservations, front desk, housekeeping, billing, and performance reporting. Unified dashboard for complete operational visibility across single or multi-property portfolios.",
    features: [
      "Real-time reservation booking engine & channel manager",
      "Express front-desk check-in / check-out workflows",
      "Automated housekeeping status and room inspection maps",
      "Multi-currency folio billing, POS, and financial audits"
    ],
    specs: ["Cloud-native architecture", "POS & restaurant integration", "Direct night audit reports", "Staff role permissions"],
    imageUrl: heroEnterpriseImg
  },
  {
    id: "security-access",
    title: "Security & Access Control",
    tagline: "Comprehensive Facility & Guest Room Protection",
    description: "Smart card, PIN, and compatible mobile access for guest rooms, offices, and restricted areas. Centralized control that isolates administrative zones while ensuring guest peace of mind.",
    features: [
      "Zoned access control for elevators, gyms, and VIP suites",
      "Staff master key management with prompt credential revocation",
      "Back-of-house security barriers and executive office locks",
      "Time-restricted staff passes with automated activity logging"
    ],
    specs: ["Encrypted credential cards", "Mifare / RFID compatible", "Zoned staff permissions", "Entry audit logs"],
    imageUrl: hospitalityLockImg
  },
  {
    id: "digital-transformation",
    title: "Digital Transformation",
    tagline: "Paperless Operations & Modern Network Infrastructure",
    description: "Process automation, cloud solutions, networking, and digital payment integration. Eliminate manual receipt books, modernize Wi-Fi portals, and streamline guest communication.",
    features: [
      "High-speed enterprise guest Wi-Fi and captive portals",
      "Digital payment gateway integrations (cards, USSD, transfer)",
      "Automated booking confirmations and guest messaging",
      "Cloud backup and resilient local caching"
    ],
    specs: ["VLAN guest isolation", "Digital payment ready", "Automated cloud backups", "Managed network switching"],
    imageUrl: heroEnterpriseImg
  },
  {
    id: "hotel-setup",
    title: "Hotel Setup & Upgrading",
    tagline: "Turnkey Technology Planning & Modernisation",
    description: "Technology planning for new hotels, and modernisation of existing systems. We assess legacy properties to replace magnetic-stripe keys and manual ledgers without halting operations.",
    features: [
      "Low-voltage ELV cabling and network topography blueprints",
      "Retrofit door lock conversion without replacing doors",
      "PBX intercom, digital signage, and IPTV systems",
      "Pre-opening technology commissioning and launch audit"
    ],
    specs: ["Staged door retrofit", "Euro & ANSI mortise support", "ELV cabling planning", "Pre-opening handover"],
    imageUrl: hospitalityLockImg
  },
  {
    id: "staff-training",
    title: "Staff Training",
    tagline: "Disciplined Guest Service & Systems Proficiency",
    description: "Guest service, front desk operations, digital systems, and leadership development. Build a disciplined, hospitality-first workforce capable of delivering consistent guest standards.",
    features: [
      "Front-desk etiquette, telephone handling, and crisis management",
      "PMS software mastery and cashiering accuracy workshops",
      "Housekeeping inspection protocols and room turnaround discipline",
      "Supervisor leadership, shift handover, and inventory audits"
    ],
    specs: ["Interactive simulations", "Practical roleplay sessions", "Front-desk & housekeeping SOPs", "Post-training reviews"],
    imageUrl: corporateAdvisoryImg
  },
  {
    id: "procurement-partnerships",
    title: "Procurement & Partnerships",
    tagline: "Coordinated Supply of Equipment, Smart Locks & FF&E",
    description: "Smart locks, furniture, fittings, equipment, and guest room technology through vetted supply channels. Coordinated sourcing with dedicated local implementation and after-sales technical support.",
    features: [
      "Direct procurement of smart door locks and keycard encoders",
      "Hotel safes, mini-bars, and energy-saving switches",
      "Hospitality room fixtures, fittings, and equipment",
      "Technical maintenance contracts and spare parts support"
    ],
    specs: ["OEM-sourced hardware", "Local technical support", "Consolidated property procurement", "Maintenance handovers"],
    imageUrl: hospitalityLockImg
  }
];

export const TRAINING_PROGRAMS: TrainingProgram[] = [
  {
    id: "tkt-prep",
    title: "Teacher Knowledge Test (TKT) Support",
    description: "Comprehensive preparation support for primary and secondary school educators aiming to earn globally recognized teaching credentials from Cambridge Assessment English.",
    duration: "2 Weeks Prep",
    targetAudience: "Educators, School Principals, Curriculum Advisors",
    imageUrl: educationCbtImg,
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
    imageUrl: corporateAdvisoryImg,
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
    imageUrl: heroEnterpriseImg,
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
    imageUrl: corporateAdvisoryImg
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

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-3",
    title: "Computer-Based Testing & STEM Lab Setup",
    category: "school",
    location: "Port Harcourt, Rivers State",
    description: "Secondary school digital testing workstation deployment supporting WAEC E-Study preparation and CBT assessments.",
    imageUrl: educationCbtImg
  },
  {
    id: "gal-1",
    title: "Corporate Leadership & Operations Workshop",
    category: "training",
    location: "Port Harcourt, Rivers State",
    description: "Structured executive consulting and workflow optimization sessions tailored for management teams and organizational leaders.",
    imageUrl: corporateAdvisoryImg
  },
  {
    id: "gal-4",
    title: "Youth STEM & Talent Presentation",
    category: "youth",
    location: "Port Harcourt, Rivers State",
    description: "Secondary school teams presenting applied STEM and enterprise concepts before educators and community mentors.",
    imageUrl: projectTeenTalentImg
  },
  {
    id: "gal-2",
    title: "Hospitality Smart Lock & Access Deployment",
    category: "hospitality",
    location: "Rivers State, Nigeria",
    description: "Commercial electronic RFID/BLE smart door lock installation, access encoding, and front-desk PMS readiness.",
    imageUrl: hospitalityLockImg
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
    imageUrl: heroEnterpriseImg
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
  },
  {
    id: "doc-hospitality",
    title: "Total Hospitality Solutions & Smart Hotel Guide",
    category: "Hospitality",
    fileSize: "Technical Guide · Email Delivery",
    description: "Specifications overview on RFID/BLE smart locks, PMS workflows, room automation, and hospitality staff training.",
    filePath: ""
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "dir-management",
    department: "Management Directorate",
    name: "Executive Director",
    role: "Board Oversight & Public Sector Strategy",
    bio: "Directs public-sector collaboration frameworks, institutional strategy, and corporate governance from our Port Harcourt headquarters.",
    tier: "directorate"
  },
  {
    id: "dir-it",
    department: "Information Technology",
    name: "Chief Technology Officer",
    role: "CBT, Security & Smart Systems Lead",
    bio: "Leads CBT lab deployments, school technology systems, hospitality smart-lock integrations, and cybersecurity alignment.",
    tier: "directorate"
  },
  {
    id: "dir-edu",
    department: "Educational Coordinator",
    name: "International Exams Specialist",
    role: "Cambridge Assessors & Academic Programs",
    bio: "Coordinates Cambridge TKT teacher preparation, IELTS candidate support, and secondary STEM and youth academic programmes.",
    tier: "directorate"
  }
];
