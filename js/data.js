/* ==========================================================================
   InteractUp Nexus — Structured Domain Data
   Grounded in InteractUp's national youth ecosystem, programs & initiatives.
   ========================================================================== */

export const PERSONAS = {
  students: {
    id: 'students',
    label: 'Students & Youth',
    meta: 'Skills • Circles • PPIs',
    colorHex: '#3b82f6',
    threeColor: 0x3b82f6,
    eyebrow: 'For Students & Young Professionals',
    heroTitle: 'Conquer the stage.<br/>Command the room.',
    heroSub:
      'Practice live public speaking in zero-judgment Connect Circles, solve real corporate cases, and compete across 45+ Indian campuses for Pre-Placement Interviews and ₹50,000+ prize pools.',
    primaryCta: { label: 'Launch 30s Speaker Booth', href: '#speaker-booth' },
    secondaryCta: { label: 'Explore Live Competitions', href: '#events' },
    telemetryTitle: 'Student & Youth Flightpath',
    telemetryCopy:
      'Unlock live JAM rounds, Mock Press simulations, Founder’s Office internships, and National Core Committee leadership tracks.',
    checklist: [
      { label: '30-Second Speaker Booth & WPM Diagnostic', status: 'FREE • LIVE' },
      { label: 'Peer-Led Connect Circles & Debates', status: 'WEEKLY BATCHES' },
      { label: 'Nexus Hackathon & STRAT-X Case Tracks', status: '₹50,000 POOL' },
      { label: 'Core Committee & Remote Internships', status: 'APPLICATIONS OPEN' }
    ]
  },
  colleges: {
    id: 'colleges',
    label: 'Colleges & Institutions',
    meta: 'Chapters • Immersion',
    colorHex: '#10b981',
    threeColor: 0x10b981,
    eyebrow: 'For Colleges & Educational Institutions',
    heroTitle: 'Turn campus talent<br/>into industry leaders.',
    heroSub:
      'Establish an official InteractUp Campus Chapter or bring your cohort to our New Delhi University Immersion Programme—bridging classroom theory with live market sprints and executive fluency.',
    primaryCta: { label: 'Generate Chapter MoU', href: '#campus-map' },
    secondaryCta: { label: 'View Delhi Immersion', href: '#campus-map' },
    telemetryTitle: 'Institutional Impact Protocol',
    telemetryCopy:
      'Structured R&D-backed communication labs, placement readiness diagnostics, and national delegation pathways for your students.',
    checklist: [
      { label: 'Verified Pan-India Campus Chapter Charter', status: '45+ ACTIVE' },
      { label: 'New Delhi 4-Day University Immersion', status: 'COHORT READY' },
      { label: 'Faculty & Placement Fluency Audits', status: 'CUSTOM R&D' },
      { label: 'Cross-Campus Case & Debate Hosting', status: 'TURNKEY KIT' }
    ]
  },
  companies: {
    id: 'companies',
    label: 'Companies & Brands',
    meta: 'Talent • Audits • Co-Host',
    colorHex: '#f59e0b',
    threeColor: 0xf59e0b,
    eyebrow: 'For Companies, Brands & Partners',
    heroTitle: 'Tap 6,000+ sharpest<br/>youth minds in India.',
    heroSub:
      'Co-host national hackathons like Nexus, crowdsource live Gen-Z market audits through STRAT-X, and build an early Pre-Placement Interview pipeline vetted across Engineering, Management, Law, and Design.',
    primaryCta: { label: 'Configure Partner ROI', href: '#labs' },
    secondaryCta: { label: 'Sponsor a Challenge', href: '#events' },
    telemetryTitle: 'Corporate & Brand Partner Desk',
    telemetryCopy:
      'Backed by FLIVE Consulting Pvt Ltd execution rigor—convert campus sponsorships into measurable talent pipelines and consumer insights.',
    checklist: [
      { label: 'Vetted Multi-Disciplinary Talent Pool', status: '6,000+ YOUTH' },
      { label: 'Branded Case & Hackathon Tracks', status: '400+ CASES' },
      { label: 'Live Campus Market & Brand Audits', status: 'PAN-INDIA' },
      { label: 'Direct PPI & Internship Shortlisting', status: 'ZERO FRICTION' }
    ]
  },
  founders: {
    id: 'founders',
    label: 'Founders & Communities',
    meta: 'Syndicate • MVP Lab',
    colorHex: '#ec4899',
    threeColor: 0xec4899,
    eyebrow: 'For Aspiring Entrepreneurs & Communities',
    heroTitle: 'Ship bold ventures.<br/>Find your co-builders.',
    heroSub:
      'Join the Blueprint Syndicate to validate MVPs with live user feedback, pitch at Elevate, match with complementary co-founders, and scale grassroots impact through InteractUp Social.',
    primaryCta: { label: 'Run Co-Founder Match', href: '#labs' },
    secondaryCta: { label: 'Explore Connect Circles', href: '#ecosystem' },
    telemetryTitle: 'Blueprint Syndicate Arena',
    telemetryCopy:
      'Weekly builder check-ins, rapid business model stress-testing, and direct mentorship from operators and startup founders.',
    checklist: [
      { label: 'Blueprint Syndicate MVP Sprints', status: 'WEEKLY DEMO' },
      { label: 'Cross-Domain Co-Founder Matchmaking', status: 'TECH + BIZ' },
      { label: 'Elevate Pitch-Off & Investor Feedback', status: 'OPEN TRACK' },
      { label: 'InteractUp Social Grassroots Drives', status: 'IMPACT NGO' }
    ]
  }
};

export const SPEAKER_PROMPTS = {
  jam: [
    'Should universities replace final written exams with live public product demos?',
    'Is AI making Gen-Z sharper communicators or more dependent on templates?',
    'Why soft skills now outweigh CGPA in early-career startup hiring.',
    'One change you would deploy tomorrow to transform Indian campus culture.'
  ],
  mockpress: [
    'You are the Founder of an EdTech startup facing scrutiny over student burnout—defend your roadmap in 30 seconds.',
    'As Head of Campus Innovation, respond to critics saying hackathons reward slides over real engineering.',
    'Your brand’s latest youth campaign went viral for the wrong reason. Deliver your 30-second press statement.'
  ],
  boardroom: [
    'Pitch why a Fortune 500 brand should sponsor a 45-campus youth challenge with InteractUp.',
    'Convince a skeptical Dean to send 60 students to the 4-day New Delhi University Immersion Programme.',
    'Summarize your MVP’s unfair advantage and first 1,000-user acquisition wedge in 30 seconds.'
  ],
  debate: [
    'Remote internships accelerate autonomy vs. in-person mentorship builds irreplaceable tacit judgment.',
    'Generalist builders vs. deep specialists: who wins the AI-native decade?',
    'Community-led brands will outperform paid performance marketing by 2030.'
  ]
};

export const CAMPUS_HUBS = [
  {
    id: 'delhi',
    city: 'New Delhi / NCR',
    badge: 'Flagship Immersion HQ',
    x: 162,
    y: 128,
    chapters: 12,
    members: '1,850+',
    colleges: 'DU North & South Campus, DTU, NSUT, IIIT-D, Ashoka Network',
    summary:
      'Home to InteractUp’s flagship multi-day University Immersion Programme—combining live market sprints, corporate office visits, policy simulations, and behavioral leadership labs.',
    itinerary: [
      { day: 'DAY 01', detail: 'Opening Keynote, Behavioral Baseline & Impromptu JAM Arena' },
      { day: 'DAY 02', detail: 'Live NCR Corporate Immersion & Real-Time Market Audit Sprint' },
      { day: 'DAY 03', detail: 'Blueprint Syndicate Venture Lab & Mock Press Stress-Test' },
      { day: 'DAY 04', detail: 'Grand Jury Pitch, Cultural Mixer & Delegation Certification' }
    ]
  },
  {
    id: 'mumbai',
    city: 'Mumbai & Pune',
    badge: 'Finance & Brand Hub',
    x: 112,
    y: 248,
    chapters: 9,
    members: '1,240+',
    colleges: 'NMIMS, Symbiosis, COEP, St. Xavier’s, IIT-B Circle',
    summary:
      'Western corridor driving The Brand Architect Challenge, FinTech case sprints, and corporate brand partnerships with fast-growing D2C & consulting teams.',
    itinerary: [
      { day: 'TRACK A', detail: 'Brand Architect Live Agency Briefs & Consumer Labs' },
      { day: 'TRACK B', detail: 'FinTech & Consulting Case Cracking with Senior Analysts' },
      { day: 'TRACK C', detail: 'Connect Circles Weekend Storytelling & Theatre Mixers' }
    ]
  },
  {
    id: 'bengaluru',
    city: 'Bengaluru',
    badge: 'Startup & Tech Core',
    x: 158,
    y: 344,
    chapters: 10,
    members: '1,420+',
    colleges: 'RVCE, BMS, PES, Christ University, IIIT-B Community',
    summary:
      'Epicenter for Blueprint Syndicate MVP sprints, Nexus Hackathon technical tracks, and weekend founder-operator mixers across Koramangala and Indiranagar.',
    itinerary: [
      { day: 'SPRINT 1', detail: '48-Hour AI & Full-Stack Product Buildathons' },
      { day: 'SPRINT 2', detail: 'Co-Founder Speed Matchmaking & Architecture Reviews' },
      { day: 'SPRINT 3', detail: 'Elevate Demo Day with Early-Stage Operators' }
    ]
  },
  {
    id: 'hyderabad',
    city: 'Hyderabad & Chennai',
    badge: 'Engineering & Law Axis',
    x: 204,
    y: 306,
    chapters: 8,
    members: '980+',
    colleges: 'BITS Hyd, NALSAR, Anna Univ, SRM, IIT-M Outreach',
    summary:
      'Cross-disciplinary hub uniting engineering builders, medical innovators, and law scholars for parliamentary debates, policy hackathons, and Signal critical-thinking cups.',
    itinerary: [
      { day: 'MODULE 1', detail: 'Parliamentary Debate & Policy Synthesis Rounds' },
      { day: 'MODULE 2', detail: 'Cross-Disciplinary Tech + Legal Case Challenges' },
      { day: 'MODULE 3', detail: 'InteractUp Social School Literacy & Mentorship Drives' }
    ]
  },
  {
    id: 'jaipur',
    city: 'Jaipur & Kolkata',
    badge: 'Rising Chapters',
    x: 242,
    y: 196,
    chapters: 7,
    members: '760+',
    colleges: 'MNIT Jaipur, JU, St. Xavier’s Kolkata, IIM Outreach',
    summary:
      'Rapidly expanding regional chapters powering Network to Net Worth LinkedIn sprints, campus ambassador cohorts, and grassroots InteractUp Social workshops.',
    itinerary: [
      { day: 'PHASE 1', detail: 'Campus Chapter Induction & Core Lead Onboarding' },
      { day: 'PHASE 2', detail: 'Network to Net Worth Personal Branding Bootcamp' },
      { day: 'PHASE 3', detail: 'Regional Qualifier for National Nexus Finals' }
    ]
  }
];

export const EVENTS = [
  {
    id: 'nexus-hackathon',
    title: 'InteractUp Nexus National Hackathon',
    category: 'hackathons',
    status: 'LIVE NOW',
    statusClass: 'status-badge--live',
    prize: '₹50,000 + PPIs',
    team: '1–3 Members',
    audience: 'Web Dev • UI/UX • AI',
    desc: 'Reimagine InteractUp’s national digital identity—design, architect, and deploy a functional next-gen web experience.',
    rounds: [
      'Round 1: Live Website, GitHub Repo, Walkthrough Video & Architecture Doc',
      'Round 2: Live Jury Demo, UX Stress-Test & Engineering Deep Dive',
      'Final Rewards: Cash Prizes worth ₹50,000 + Pre-Placement Interviews'
    ]
  },
  {
    id: 'strat-x',
    title: 'InteractUp STRAT-X Case Championship',
    category: 'strategy',
    status: 'OPEN',
    statusClass: 'status-badge--open',
    prize: '₹30,000 + FLIVE PPI',
    team: '1–4 Members',
    audience: 'MBA • UG • Analysts',
    desc: 'Solve real-world market entry, GTM, and unit-economics cases curated with FLIVE Consulting Pvt Ltd mentors.',
    rounds: [
      'Round 1: 3-Slide Executive Problem Framing & Market Sizing',
      'Round 2: Live Boardroom Defense before Corporate Strategy Panel'
    ]
  },
  {
    id: 'brand-architect',
    title: 'The Brand Architect Challenge',
    category: 'strategy',
    status: 'OPEN',
    statusClass: 'status-badge--open',
    prize: 'Live Brand Mandate',
    team: '1–3 Members',
    audience: 'Marketing • Design',
    desc: 'Craft a full-funnel Gen-Z positioning campaign, visual identity refresh, and campus activation blueprint.',
    rounds: [
      'Round 1: Brand Audit & Positioning Deck Submission',
      'Round 2: Campaign Simulation & Creative Pitch Finale'
    ]
  },
  {
    id: 'signal-debate',
    title: 'SIGNAL: Critical Thinking & Mock Press',
    category: 'speaking',
    status: 'WEEKLY',
    statusClass: 'status-badge--live',
    prize: 'National Citation',
    team: 'Individual',
    audience: 'All Disciplines',
    desc: 'High-pressure impromptu speaking, adversarial press questioning, and crisp 60-second executive synthesis.',
    rounds: [
      'Round 1: 30-Second Speaker Booth Qualifier',
      'Round 2: Live Mock Press & Cross-Examination Finale'
    ]
  },
  {
    id: 'elevate-pitch',
    title: 'ELEVATE — Blueprint Syndicate Pitch-Off',
    category: 'hackathons',
    status: 'UPCOMING',
    statusClass: 'status-badge--upcoming',
    prize: 'Incubation + Credits',
    team: '1–4 Founders',
    audience: 'Student Founders',
    desc: 'Take your early-stage MVP from idea to validated prototype with weekly syndicate check-ins and investor feedback.',
    rounds: [
      'Round 1: MVP Walkthrough & Problem Validation Memo',
      'Round 2: 5-Minute Live Demo Day + Operator Q&A'
    ]
  },
  {
    id: 'core-committee',
    title: 'National Core Committees Selection',
    category: 'leadership',
    status: 'OPEN',
    statusClass: 'status-badge--open',
    prize: 'National Leadership',
    team: 'Individual',
    audience: 'Founder’s Office • Ops',
    desc: 'Join InteractUp’s Skill Development, Corporate & Partnerships, or Social Impact national execution teams.',
    rounds: [
      'Stage 1: Domain Proposal & Strategic Audit Task',
      'Stage 2: Core Leadership & Founder’s Office Panel Interaction'
    ]
  }
];

export const COMMITTEES = [
  {
    code: 'COMMITTEE 01',
    title: 'Skill Development Committee',
    desc: 'Architects Connect Circles, JAM & Mock Press curricula, leadership bootcamps, and public speaking fluency diagnostics across 45+ campuses.'
  },
  {
    code: 'COMMITTEE 02',
    title: 'Corporate & Partnership Committee',
    desc: 'Bridges academia and industry by structuring corporate sponsorships, live market audits with FLIVE Consulting, and PPI recruitment pipelines.'
  },
  {
    code: 'COMMITTEE 03',
    title: 'InteractUp Social (NGO Impact)',
    desc: 'Drives grassroots communication, digital literacy, and youth mentorship workshops across underserved schools and local communities.'
  }
];

export const FAQS = [
  {
    q: 'Do I need prior public speaking or startup experience to join InteractUp?',
    a: 'Not at all. InteractUp welcomes students from Engineering, Medical, Law, Management, Arts & Sciences, plus working professionals. Connect Circles and the 30-Second Speaker Booth are specifically built as zero-judgment launchpads.'
  },
  {
    q: 'How does my college launch an official InteractUp Campus Chapter?',
    a: 'Use the Interactive Campus Hub above to select your region and generate a Chapter MoU Brief. Our Corporate & Partnership Committee onboards student leads within 72 hours with full event kits and immersion eligibility.'
  },
  {
    q: 'How can companies and brands collaborate with InteractUp?',
    a: 'Brands can co-host hackathons (like Nexus), sponsor case competitions (like STRAT-X), run live campus market audits, or hire directly via Pre-Placement Interviews (PPIs). Use the Partner ROI Configurator to model your campaign.'
  },
  {
    q: 'Are Connect Circles and the 30-Second Speaker Booth free?',
    a: 'Yes! Core community speaking circles, live debate mixers, and our browser-based 30-Second Speaker Booth diagnostic are completely free for community members.'
  }
];

export const STORY_SLIDES = [
  {
    id: 'stage-fear',
    num: '01',
    tab: '01. Stage Fluency',
    tag: 'CHAPTER 01 // CONQUER STAGE ANXIETY',
    title: 'From hesitant silence to commanding the microphone in 30 seconds.',
    copy: 'Every great leader starts with a shaky first minute. Our live JAM rounds, Mock Press interrogations, and instant pacing diagnostics turn speaking anxiety into crisp executive presence.',
    metrics: [
      { label: 'AVG WPM TARGET', val: '130–155 WPM' },
      { label: 'FORMAT', val: 'JAM • Mock Press • Debate' }
    ],
    visualBadge: 'LIVE AUDIO DIAGNOSTIC',
    visualTitle: 'Real-Time Cadence & Filler Reduction',
    visualSub: 'Track vocal steadiness and crisp pauses without expensive coaching.'
  },
  {
    id: 'connect-circles',
    num: '02',
    tab: '02. Connect Circles',
    tag: 'CHAPTER 02 // SAFE PEER ECOSYSTEM',
    title: 'Small-group circles that turn campus isolation into lifelong allies.',
    copy: 'Connect Circles pair 8–12 students across Engineering, Law, Medical, Design, and Management in zero-judgment weekly mixers—building emotional resilience and cross-domain friendships.',
    metrics: [
      { label: 'CIRCLE SIZE', val: '8–12 Peers / Pod' },
      { label: 'ACCESS', val: '100% Free & Pan-India' }
    ],
    visualBadge: 'COMMUNITY PULSE',
    visualTitle: '6,000+ Members Across 45+ Campuses',
    visualSub: 'Weekly moderated storytelling, wellness check-ins, and peer feedback loops.'
  },
  {
    id: 'corporate-reality',
    num: '03',
    tab: '03. Corporate Reality',
    tag: 'CHAPTER 03 // ACADEMIA TO BOARDROOM',
    title: 'Solve 400+ real brand cases & immerse inside New Delhi’s industry core.',
    copy: 'In association with FLIVE Consulting Pvt Ltd, students step out of textbooks into multi-day University Immersion sprints, live market audits, STRAT-X strategy battles, and Pre-Placement Interviews.',
    metrics: [
      { label: 'CASE ARCHIVE', val: '400+ Live Briefs' },
      { label: 'OUTCOME', val: 'Direct Corporate PPIs' }
    ],
    visualBadge: 'FLIVE × INTERACTUP',
    visualTitle: 'New Delhi 4-Day Immersion Protocol',
    visualSub: 'Pedagogy workshops, corporate visits, behavioral tracking & jury defense.'
  },
  {
    id: 'blueprint-ventures',
    num: '04',
    tab: '04. Ship & Lead',
    tag: 'CHAPTER 04 // BLUEPRINT SYNDICATE',
    title: 'Match with co-founders, ship MVPs, and lead National Core Committees.',
    copy: 'Aspiring founders prototype inside Blueprint Syndicate and pitch at Elevate, while community architects run Skill Development, Corporate Partnerships, and InteractUp Social NGO drives.',
    metrics: [
      { label: 'SYNDICATE', val: '14-Day MVP Sprints' },
      { label: 'LEADERSHIP', val: '3 National Committees' }
    ],
    visualBadge: 'VENTURE & NGO IMPACT',
    visualTitle: 'From First Prototype to National Scale',
    visualSub: 'Backed by Founder’s Office mentorship and pan-India campus distribution.'
  }
];

export const VOICES = [
  {
    quote: '“My first Connect Circle cured my dread of impromptu rounds. Two months later I cleared a consulting PPI right after STRAT-X.”',
    author: 'Ananya Verma',
    role: 'DU North Campus • STRAT-X Finalist'
  },
  {
    quote: '“The 4-day New Delhi University Immersion gave our engineering cohort sharper boardroom articulation than an entire semester of electives.”',
    author: 'Dr. R. Kulkarni',
    role: 'Faculty Placement Advisor • Pune Chapter'
  },
  {
    quote: '“Co-hosting a Gen-Z brand audit with InteractUp delivered 400+ genuinely usable campus insights and 18 standout PPI hires.”',
    author: 'Siddharth Nair',
    role: 'Growth Lead • Partner Brand'
  },
  {
    quote: '“Through Blueprint Syndicate I met my technical co-founder from Bengaluru while I handled GTM from Delhi—we shipped our MVP in 12 days.”',
    author: 'Kabir Malhotra',
    role: 'Student Founder • Elevate Cohort'
  },
  {
    quote: '“Leading InteractUp Social drives taught me real operational grit—coordinating 40+ student volunteers across local schools.”',
    author: 'Meera Krishnan',
    role: 'National Core Committee • Chennai'
  }
];
