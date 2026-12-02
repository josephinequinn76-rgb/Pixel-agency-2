export type PortfolioCategory =
  | 'ALL'
  | 'WEBSITES'
  | 'UI/UX'
  | 'BRANDING'
  | 'AI VIDEO'
  | 'ANIMATION'
  | 'AUTOMATION'
  | 'MOBILE APPS';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  tags: string[];
  visualType:
    | 'web'
    | 'nocode'
    | 'uiux'
    | 'branding'
    | 'email'
    | 'aivideo'
    | 'animation'
    | 'automation'
    | 'mobile';
  details: string;
  deliverables: string[];
  typicalTimeline: string;
}

export const STUDIO_EMAIL = 'prodigital.pixel.agency@gmail.com';

export const AI_VIDEO_DRIVE_URL =
  'https://drive.google.com/drive/folders/1-OioQDtS2REAWPlviRnzBT8yG1xBAJ1k';

export const FIVERR_URL = 'https://www.fiverr.com/sellers/shilley/edit';

export interface PortfolioProject {
  id: string;
  slug: string;
  number: string;
  title: string;
  category: Exclude<PortfolioCategory, 'ALL'>;
  secondaryCategories: Exclude<PortfolioCategory, 'ALL'>[];
  year: string;
  stack: string[];
  overview: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  image?: string;
  externalDriveUrl?: string;
  visualVariant:
    | 'nova'
    | 'lumen'
    | 'velora'
    | 'nexus'
    | 'orbit'
    | 'aurel'
    | 'motion'
    | 'northstar';
  featuredSpan?: 'wide' | 'tall' | 'standard';
  isDemoConcept: true;
}

export interface SpecialistRole {
  id: string;
  role: string;
  discipline: string;
  focus: string;
  capabilities: string[];
  tools: string[];
  availability: string;
}

export interface StatField {
  id: string;
  label: string;
  displayValue: string;
  numericTarget?: number;
  suffix?: string;
  statement: string;
  verified: boolean;
}

export interface TechGroup {
  category: string;
  items: { name: string; role: string }[];
}

export interface ProcessStage {
  number: string;
  title: string;
  subtitle: string;
  summary: string;
  checkpoints: string[];
}

export interface TestimonialItem {
  id: string;
  label: string;
  projectType: string;
  region: string;
  feedback: string;
  rating: number;
  isPlaceholder: true;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const STUDIO_ASSETS = {
  heroSculpture: '/src/assets/images/hero_pixel_sculpture_1796209789948.jpg',
  aboutStudio: '/src/assets/images/about_studio_atelier_1796209790417.jpg',
  novaFinance: '/src/assets/images/work_nova_finance_1796209791240.jpg',
  veloraLuxury: '/src/assets/images/work_velora_luxury_1796209791653.jpg',
  orbitMobile: '/src/assets/images/work_orbit_mobile_1796209791330.jpg',
  aurelCinema: '/src/assets/images/work_aurel_cinema_1796209792638.jpg',
} as const;

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'website-design-development',
    number: '01',
    title: 'Website Design & Development',
    shortDesc:
      'High-converting business websites, editorial landing pages, e-commerce platforms, and custom web applications engineered for speed.',
    tags: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    visualType: 'web',
    details:
      'We architect bespoke frontends and scalable backends tailored to your conversion goals—pairing editorial typography and smooth scroll choreography with sub-second page transitions and clean technical SEO.',
    deliverables: [
      'Custom responsive design & interactive prototype',
      'Production React / Next.js & TypeScript codebase',
      'CMS or API integration & analytics tracking',
      'Core Web Vitals & technical SEO setup',
    ],
    typicalTimeline: '3–6 weeks',
  },
  {
    id: 'no-code-website-development',
    number: '02',
    title: 'No-Code Website Development',
    shortDesc:
      'Flexible Squarespace, WordPress, Wix, Webflow, and Shopify builds structured so your team can publish effortlessly.',
    tags: ['Webflow', 'Shopify', 'WordPress', 'Squarespace', 'Wix'],
    visualType: 'nocode',
    details:
      'When your marketing team needs full editorial autonomy without developer bottlenecks, we design custom themes, modular CMS collections, and high-converting storefront checkouts.',
    deliverables: [
      'Bespoke theme architecture without template bloat',
      'Modular CMS collections & custom product templates',
      'Payment, booking & newsletter integrations',
      'Recorded team handover & editing guide',
    ],
    typicalTimeline: '2–4 weeks',
  },
  {
    id: 'ui-ux-design',
    number: '03',
    title: 'UI/UX Design',
    shortDesc:
      'Intuitive web and mobile interfaces, user journeys, interactive wireframes, and scalable multi-platform design systems.',
    tags: ['Figma', 'Design Systems', 'Prototyping', 'UX Research'],
    visualType: 'uiux',
    details:
      'From initial user flows to token-driven Figma component libraries, we eliminate friction across onboarding, dashboards, and checkout funnels before a single line of code is written.',
    deliverables: [
      'Information architecture & user journey mapping',
      'Interactive clickable Figma prototypes',
      'Component library with light/dark design tokens',
      'Developer-ready specs & interaction notes',
    ],
    typicalTimeline: '2–5 weeks',
  },
  {
    id: 'branding-graphic-design',
    number: '04',
    title: 'Branding & Graphic Design',
    shortDesc:
      'Distinctive brand identities, geometric marks, social campaigns, advertising creatives, and cohesive visual guidelines.',
    tags: ['Brand Identity', 'Logos', 'Ad Creatives', 'Guidelines'],
    visualType: 'branding',
    details:
      'We craft unmistakable visual systems built to hold up at 16px favicons and billboard scale alike—combining logo geometry, color architecture, typography, and campaign templates.',
    deliverables: [
      'Primary monogram, wordmark & responsive logo suite',
      'Typography, color palette & art direction guide',
      'Social media & paid acquisition creative kits',
      'Print-ready & vector source packages',
    ],
    typicalTimeline: '2–4 weeks',
  },
  {
    id: 'email-marketing',
    number: '05',
    title: 'Email Marketing',
    shortDesc:
      'Conversion-focused campaign design, automated lifecycle flows, high-craft newsletters, and customer retention journeys.',
    tags: ['Klaviyo', 'Mailchimp', 'HubSpot', 'Lifecycle Flows'],
    visualType: 'email',
    details:
      'Turn one-time visitors into repeat buyers with modular responsive email templates and behavioral automation covering welcome sequences, cart recovery, and product launches.',
    deliverables: [
      'Custom modular email templates (dark & light safe)',
      'Welcome, abandoned cart & post-purchase flows',
      'Audience segmentation & deliverability audit',
      'A/B subject line & layout testing framework',
    ],
    typicalTimeline: '1–3 weeks',
  },
  {
    id: 'ai-video-production',
    number: '06',
    title: 'AI Video Production',
    shortDesc:
      'Cinematic AI commercials, AI UGC performance ads, product launch films, and high-retention social video assets.',
    tags: ['Runway', 'Kling', 'Veo', 'Sora'],
    visualType: 'aivideo',
    details:
      'We combine generative cinema models with seasoned art direction, sound design, and pacing to produce studio-grade commercials and rapid ad variations at a fraction of traditional shoot timelines.',
    deliverables: [
      'Creative treatment, script & visual storyboard',
      '4K-upscaled hero commercials & social cutdowns',
      'AI UGC ad hooks in 9:16, 4:5 & 16:9 ratios',
      'Licensed voiceover, SFX & colour-graded masters',
    ],
    typicalTimeline: '1–2 weeks',
  },
  {
    id: 'animation-video-editing',
    number: '07',
    title: '2D/3D Animation & Video Editing',
    shortDesc:
      'Kinetic motion graphics, tactile 3D product renders, 2D explainer storytelling, and precision editorial post-production.',
    tags: ['After Effects', 'Premiere Pro', 'DaVinci Resolve', '3D Motion'],
    visualType: 'animation',
    details:
      'Bring complex software, hardware, and brand stories to life through expressive 2D vector motion, photoreal 3D product turntables, and rhythmic narrative editing.',
    deliverables: [
      'Custom 2D/3D product & UI motion sequences',
      'Brand stingers, kinetic typography & Lottie exports',
      'Colour grading & audio mastering in DaVinci Resolve',
      'Multi-aspect ratio social & web-optimized renders',
    ],
    typicalTimeline: '2–4 weeks',
  },
  {
    id: 'ai-automation-workflows',
    number: '08',
    title: 'AI Automation & Workflows',
    shortDesc:
      'Intelligent AI agents, custom chatbots, CRM sync, and end-to-end operational pipelines built on Make, n8n, and Zapier.',
    tags: ['n8n', 'Make', 'Zapier', 'AI Agents'],
    visualType: 'automation',
    details:
      'Eliminate repetitive manual triage across lead qualification, support routing, reporting, and content operations with observable, error-handled automation workflows.',
    deliverables: [
      'Workflow architecture & API integration audit',
      'Custom AI assistants trained on your documentation',
      'Automated CRM, Slack, Notion & billing pipelines',
      'Error-handling alerts & operational documentation',
    ],
    typicalTimeline: '1–3 weeks',
  },
  {
    id: 'mobile-app-development',
    number: '09',
    title: 'Mobile App Development',
    shortDesc:
      'Cross-platform iOS and Android apps built with React Native and Flutter, backed by resilient APIs and clean mobile UX.',
    tags: ['React Native', 'Flutter', 'iOS & Android', 'APIs'],
    visualType: 'mobile',
    details:
      'From consumer utilities to B2B field apps, we handle mobile UX, native-feeling gesture transitions, authentication, push notifications, and App Store / Google Play deployment.',
    deliverables: [
      'Mobile UI/UX flows & interactive prototype',
      'React Native or Flutter iOS & Android builds',
      'Backend API, database & push notification setup',
      'Store submission support & telemetry monitoring',
    ],
    typicalTimeline: '6–12 weeks',
  },
];

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'ALL',
  'WEBSITES',
  'UI/UX',
  'BRANDING',
  'AI VIDEO',
  'ANIMATION',
  'AUTOMATION',
  'MOBILE APPS',
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'nova-finance',
    slug: 'nova-finance',
    number: '01',
    title: 'NOVA FINANCE',
    category: 'WEBSITES',
    secondaryCategories: ['UI/UX'],
    year: '2026',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    overview:
      'Demonstration Concept — High-precision treasury web platform and interactive wealth analytics interface engineered for modern finance teams.',
    challenge:
      'Financial platforms frequently overwhelm visitors with dense spreadsheets above the fold while hiding actual product clarity behind gated demos.',
    solution:
      'Pixel Agency crafted an obsidian-and-lime editorial experience pairing interactive portfolio telemetry previews with crisp typographic hierarchy and sub-second page navigation.',
    deliverables: [
      'Marketing website & conversion architecture',
      'Interactive web app dashboard UI system',
      'Design tokens & component documentation',
    ],
    image: STUDIO_ASSETS.novaFinance,
    visualVariant: 'nova',
    featuredSpan: 'wide',
    isDemoConcept: true,
  },
  {
    id: 'lumen-studio',
    slug: 'lumen-studio',
    number: '02',
    title: 'LUMEN STUDIO',
    category: 'WEBSITES',
    secondaryCategories: ['BRANDING'],
    year: '2026',
    stack: ['React', 'GSAP', 'Tailwind CSS', 'Webflow'],
    overview:
      'Demonstration Concept — Minimal architectural flagship website and visual identity system for a contemporary lighting and spatial design house.',
    challenge:
      'Translate tactile architectural lighting moods onto screens without sacrificing fast page loads or mobile readability.',
    solution:
      'Designed an editorial split-grid showcase featuring scroll-choreographed contrast shifts, restrained lime interaction cues, and modular CMS case study templates.',
    deliverables: [
      'Editorial brand identity & logotype',
      'Custom interactive portfolio website',
      'Modular CMS collection architecture',
    ],
    visualVariant: 'lumen',
    featuredSpan: 'standard',
    isDemoConcept: true,
  },
  {
    id: 'velora',
    slug: 'velora',
    number: '03',
    title: 'VELORA',
    category: 'BRANDING',
    secondaryCategories: ['WEBSITES', 'UI/UX'],
    year: '2026',
    stack: ['Shopify', 'Figma', 'Klaviyo', 'Brand Guidelines'],
    overview:
      'Demonstration Concept — Luxury fragrance & skincare e-commerce experience combining tactile packaging direction with streamlined mobile checkout.',
    challenge:
      'Create an elevated editorial storefront that feels like a gallery monograph while maintaining rapid add-to-bag conversion and automated lifecycle retention.',
    solution:
      'Developed the monochrome basalt visual language, bespoke typography system, custom Shopify storefront flows, and synchronized Klaviyo welcome & replenishment sequences.',
    deliverables: [
      'Full visual identity & packaging system',
      'Custom Shopify storefront & PDP layouts',
      'Automated Klaviyo email retention flows',
    ],
    image: STUDIO_ASSETS.veloraLuxury,
    visualVariant: 'velora',
    featuredSpan: 'standard',
    isDemoConcept: true,
  },
  {
    id: 'nexus-ai',
    slug: 'nexus-ai',
    number: '04',
    title: 'NEXUS AI',
    category: 'AUTOMATION',
    secondaryCategories: ['UI/UX'],
    year: '2026',
    stack: ['n8n', 'Make', 'React', 'TypeScript'],
    overview:
      'Demonstration Concept — Multi-agent AI operations command center uniting automated lead routing, ticket triage, and workflow observability.',
    challenge:
      'Operations leaders needed real-time visibility into dozens of disconnected n8n and webhook pipelines without diving into raw JSON execution logs.',
    solution:
      'Architected a unified control interface displaying live node health, human-in-the-loop approval queues, and automated Slack/CRM synchronization.',
    deliverables: [
      'End-to-end n8n & Make automation blueprints',
      'Custom operator console UI/UX & frontend',
      'Webhook retry & alerting architecture',
    ],
    visualVariant: 'nexus',
    featuredSpan: 'wide',
    isDemoConcept: true,
  },
  {
    id: 'orbit-mobile',
    slug: 'orbit-mobile',
    number: '05',
    title: 'ORBIT MOBILE',
    category: 'MOBILE APPS',
    secondaryCategories: ['UI/UX'],
    year: '2026',
    stack: ['React Native', 'TypeScript', 'Figma', 'Expo'],
    overview:
      'Demonstration Concept — Cross-platform mobile analytics and product telemetry companion app built for founders on the move.',
    challenge:
      'Complex multi-metric dashboards typically break down on 375px screens with cramped charts and awkward touch targets.',
    solution:
      'Built a thumb-friendly card architecture with crisp tabular typography, haptic gesture scrubbing on dark-mode charts, and unified iOS/Android performance.',
    deliverables: [
      'iOS & Android UI/UX system in Figma',
      'React Native application architecture',
      'Interactive chart gestures & push alerts',
    ],
    image: STUDIO_ASSETS.orbitMobile,
    visualVariant: 'orbit',
    featuredSpan: 'standard',
    isDemoConcept: true,
  },
  {
    id: 'aurel-skin',
    slug: 'aurel-skin',
    number: '06',
    title: 'AUREL SKIN',
    category: 'AI VIDEO',
    secondaryCategories: ['BRANDING'],
    year: '2026',
    stack: ['Runway', 'Kling', 'Veo', 'DaVinci Resolve'],
    overview:
      'Demonstration Concept — Cinematic AI-directed product launch film and modular paid social UGC campaign for a botanical serum line.',
    challenge:
      'Deliver studio-grade atmospheric macro visuals and 12 performance ad variants within a two-week launch window without a physical soundstage.',
    solution:
      'Combined custom art-directed AI video generation with precision colour grading in DaVinci Resolve and kinetic typographic end-cards.',
    deliverables: [
      '30-second hero commercial master (16:9 & 9:16)',
      'AI UGC performance hook variations',
      'Sound design & final grade package',
    ],
    image: STUDIO_ASSETS.aurelCinema,
    externalDriveUrl: AI_VIDEO_DRIVE_URL,
    visualVariant: 'aurel',
    featuredSpan: 'wide',
    isDemoConcept: true,
  },
  {
    id: 'motion-lab',
    slug: 'motion-lab',
    number: '07',
    title: 'MOTION LAB',
    category: 'ANIMATION',
    secondaryCategories: ['BRANDING', 'AI VIDEO'],
    year: '2026',
    stack: ['After Effects', 'Premiere Pro', 'Lottie', '3D Motion'],
    overview:
      'Demonstration Concept — Modular 2D/3D kinetic brand system, interactive Lottie micro-animations, and product launch showreel.',
    challenge:
      'Static product screenshots fail to explain multi-step software workflows during investor pitches and homepage hero scrolls.',
    solution:
      'Engineered an interlocking geometric motion language across 2D vector UI callouts, 3D hardware bevels, and lightweight web-ready animations.',
    deliverables: [
      '2D/3D product explainer reel',
      'Web-optimized Lottie & SVG motion assets',
      'Motion timing & easing guidelines',
    ],
    externalDriveUrl: AI_VIDEO_DRIVE_URL,
    visualVariant: 'motion',
    featuredSpan: 'standard',
    isDemoConcept: true,
  },
  {
    id: 'northstar',
    slug: 'northstar',
    number: '08',
    title: 'NORTHSTAR',
    category: 'UI/UX',
    secondaryCategories: ['WEBSITES', 'AUTOMATION'],
    year: '2026',
    stack: ['Next.js', 'Figma', 'HubSpot', 'Tailwind CSS'],
    overview:
      'Demonstration Concept — Enterprise corporate website overhaul and lead-routing transformation for an international logistics advisory.',
    challenge:
      'Legacy multi-region pages suffered from fragmented branding, slow mobile load times, and manual spreadsheet lead handoffs.',
    solution:
      'Unified six regional properties under one responsive Next.js design system with automated HubSpot qualification workflows and clean editorial clarity.',
    deliverables: [
      'Global design system & page templates',
      'Multi-region web architecture',
      'Automated HubSpot lead enrichment flow',
    ],
    visualVariant: 'northstar',
    featuredSpan: 'standard',
    isDemoConcept: true,
  },
];

export const HIRING_MODES = {
  solo: {
    id: 'solo' as const,
    badge: 'Single-Discipline Focus',
    title: 'Hire One Expert',
    headline: 'Direct senior execution — fast, focused, one-to-one.',
    description:
      'Ideal when you need a single dedicated specialist embedded directly into your Slack or sprint cadence—whether for a landing page, UI/UX sprint, AI workflow, or motion campaign.',
    benefits: [
      'Direct communication with the specialist building your work',
      'Personal project attention with zero agency telephone game',
      'Focused execution built for rapid sprints and single services',
      'Flexible weekly retainers or clearly scoped fixed milestones',
    ],
    cta: 'Book a Specialist',
    idealFor: 'Landing pages · UI/UX sprints · Email flows · AI automations · Video edits',
  },
  team: {
    id: 'team' as const,
    badge: 'Full Multidisciplinary Squad',
    title: 'Hire a Creative Team',
    headline: 'A coordinated squad across design, code, AI, and motion.',
    description:
      'Built for ambitious product launches, full brand-to-web builds, and cross-platform initiatives where brand direction, engineering, automation, and video must move in lockstep.',
    benefits: [
      'Multiple senior specialists working under one unified art direction',
      'Combined expertise across web, mobile, brand, AI, and motion',
      'Coordinated delivery with structured weekly milestone reviews',
      'Seamless handoffs between Figma systems, codebases, and launch media',
    ],
    cta: 'Assemble Your Team',
    idealFor: 'Full rebrands · Custom SaaS & apps · Product launches · Multi-channel growth',
  },
};

export const SPECIALIST_ROLES: SpecialistRole[] = [
  {
    id: 'lead-product-designer',
    role: 'Principal Product & UI/UX Designer',
    discipline: 'UI/UX · Design Systems · Prototyping',
    focus: 'Transforms complex product logic into effortless interfaces, token-driven Figma libraries, and high-converting user journeys.',
    capabilities: ['Product Architecture', 'Figma Design Systems', 'Interactive Prototyping'],
    tools: ['Figma', 'FigJam', 'Framer'],
    availability: 'Available for sprint & retainer engagements',
  },
  {
    id: 'fullstack-architect',
    role: 'Lead Full-Stack Web & Mobile Engineer',
    discipline: 'Web Apps · React Native · Flutter',
    focus: 'Ships resilient, accessible, and fast web platforms and cross-platform mobile applications with clean TypeScript foundations.',
    capabilities: ['React & Next.js', 'React Native & Flutter', 'API & Database Systems'],
    tools: ['TypeScript', 'Next.js', 'React Native'],
    availability: 'Available for end-to-end product builds',
  },
  {
    id: 'ai-automation-engineer',
    role: 'AI & Workflow Automation Architect',
    discipline: 'n8n · Make · AI Agents',
    focus: 'Designs intelligent operational workflows, custom AI assistants, and reliable CRM/API integrations that reclaim team hours.',
    capabilities: ['Workflow Orchestration', 'Custom AI Assistants', 'CRM & Webhook Sync'],
    tools: ['n8n', 'Make', 'Zapier'],
    availability: 'Available for workflow audits & builds',
  },
  {
    id: 'motion-cinema-director',
    role: 'Motion, 3D & AI Video Director',
    discipline: 'AI Video · 2D/3D Motion · Editing',
    focus: 'Directs cinematic product commercials, AI-assisted performance ads, and kinetic 2D/3D animations built to stop the scroll.',
    capabilities: ['AI Commercial Production', '3D & Kinetic Motion', 'Colour & Sound Post'],
    tools: ['After Effects', 'DaVinci Resolve', 'Runway', 'Kling'],
    availability: 'Available for launch & campaign cycles',
  },
  {
    id: 'brand-growth-strategist',
    role: 'Brand Identity & Lifecycle Strategist',
    discipline: 'Branding · Webflow/Shopify · Email',
    focus: 'Unites memorable visual identity systems with no-code storefronts and automated retention email ecosystems.',
    capabilities: ['Visual Identity', 'Shopify & Webflow', 'Klaviyo Retention Flows'],
    tools: ['Shopify', 'Webflow', 'Klaviyo'],
    availability: 'Available for brand & e-commerce launches',
  },
];

// Editable agency capability metrics — keeping public copy honest without unverified fabricated counters.
export const STATS_CONFIG: StatField[] = [
  {
    id: 'disciplines',
    label: 'Core Disciplines',
    displayValue: '09',
    numericTarget: 9,
    suffix: '',
    statement: 'Integrated creative, engineering, AI automation & production services under one roof.',
    verified: true,
  },
  {
    id: 'delivery-model',
    label: 'Global Delivery',
    displayValue: '100%',
    numericTarget: 100,
    suffix: '%',
    statement: 'Remote-first workflows collaborating seamlessly across North America, Europe & beyond.',
    verified: true,
  },
  {
    id: 'engagement-modes',
    label: 'Flexible Hiring',
    displayValue: '1 : Squad',
    statement: 'Engage one dedicated senior specialist or scale into a coordinated creative team.',
    verified: true,
  },
  {
    id: 'verified-metrics',
    label: 'Client Track Record',
    displayValue: 'Verified',
    statement: 'Creative solutions across multiple industries — verified case metrics published upon client sign-off.',
    verified: true,
  },
];

export const TECH_GROUPS: TechGroup[] = [
  {
    category: 'Frontend & Mobile Engineering',
    items: [
      { name: 'React', role: 'Component UI' },
      { name: 'Next.js', role: 'Full-Stack Web' },
      { name: 'TypeScript', role: 'Type-Safe Logic' },
      { name: 'JavaScript', role: 'Web Runtime' },
      { name: 'Tailwind CSS', role: 'Design Tokens' },
      { name: 'React Native', role: 'iOS & Android' },
      { name: 'Flutter', role: 'Cross-Platform' },
    ],
  },
  {
    category: 'No-Code, CMS & Commerce',
    items: [
      { name: 'Webflow', role: 'Visual CMS' },
      { name: 'Shopify', role: 'E-Commerce' },
      { name: 'WordPress', role: 'Custom Themes' },
      { name: 'Squarespace', role: 'Brand Sites' },
      { name: 'Wix', role: 'Rapid Launches' },
    ],
  },
  {
    category: 'UI/UX, Brand & Lifecycle',
    items: [
      { name: 'Figma', role: 'Systems & Prototypes' },
      { name: 'Klaviyo', role: 'Retention Flows' },
      { name: 'Mailchimp', role: 'Campaigns' },
      { name: 'HubSpot', role: 'CRM & Journeys' },
    ],
  },
  {
    category: 'Automation & AI Workflows',
    items: [
      { name: 'n8n', role: 'Self-Hosted Nodes' },
      { name: 'Make', role: 'Visual Scenarios' },
      { name: 'Zapier', role: 'App Connectors' },
    ],
  },
  {
    category: 'Motion, Post & AI Video',
    items: [
      { name: 'After Effects', role: 'Motion Graphics' },
      { name: 'Premiere Pro', role: 'Editorial Cut' },
      { name: 'DaVinci Resolve', role: 'Colour & Finish' },
      { name: 'Runway', role: 'AI Cinema' },
      { name: 'Kling', role: 'Generative Motion' },
      { name: 'Veo', role: 'Video Synthesis' },
      { name: 'Sora', role: 'Concept Film' },
    ],
  },
];

export const MARQUEE_TECH_LIST = [
  'React',
  'Next.js',
  'TypeScript',
  'JavaScript',
  'Tailwind CSS',
  'Webflow',
  'Shopify',
  'WordPress',
  'Squarespace',
  'Wix',
  'Figma',
  'React Native',
  'Flutter',
  'Make',
  'n8n',
  'Zapier',
  'Klaviyo',
  'Mailchimp',
  'HubSpot',
  'After Effects',
  'Premiere Pro',
  'DaVinci Resolve',
  'Runway',
  'Kling',
  'Veo',
  'Sora',
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    number: '01',
    title: 'Discover',
    subtitle: 'Alignment, strategy & architecture',
    summary:
      'Every project begins with sharp clarity. We unpack your commercial objectives, target audience, technical constraints, and competitive positioning before moving pixels.',
    checkpoints: [
      'Stakeholder discovery & project brief audit',
      'Audience, conversion funnel & technical scope mapping',
      'Clear milestone roadmap, timeline & deliverable lock',
    ],
  },
  {
    number: '02',
    title: 'Design & Create',
    subtitle: 'Craft, engineering & transparent sprints',
    summary:
      'Whether designing a Figma system, coding a Next.js platform, building n8n workflows, or directing an AI commercial, you receive regular staging previews and async updates.',
    checkpoints: [
      'Creative direction, wireframes & interactive prototypes',
      'Clean production code, motion & automation builds',
      'Structured review cycles with zero guesswork',
    ],
  },
  {
    number: '03',
    title: 'Launch & Grow',
    subtitle: 'QA, deployment & long-term momentum',
    summary:
      'Shipping is only the starting line. We verify responsiveness, accessibility, speed, and analytics across devices—then hand over full ownership or stay on for continuous iteration.',
    checkpoints: [
      'Cross-browser, mobile & performance QA testing',
      'Production deployment, SEO checks & team handover',
      'Optional ongoing retainers for optimization & new drops',
    ],
  },
];

// Clearly identified demonstration placeholders until verified client reviews are supplied.
export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: 'sample-fintech',
    label: 'Sample Engagement Feedback (Placeholder)',
    projectType: 'Website Design & UI/UX System',
    region: 'London, UK · Remote',
    feedback:
      'Placeholder summary for verified client review: Structured discovery, clear weekly staging links, and a responsive web architecture built to turn product traffic into qualified demos.',
    rating: 5,
    isPlaceholder: true,
  },
  {
    id: 'sample-ecommerce',
    label: 'Sample Engagement Feedback (Placeholder)',
    projectType: 'Brand Identity, Shopify & Klaviyo',
    region: 'New York, US · Remote',
    feedback:
      'Placeholder summary for verified client review: Unified packaging direction, storefront UX, and automated lifecycle email flows delivered under one coordinated creative team.',
    rating: 5,
    isPlaceholder: true,
  },
  {
    id: 'sample-automation',
    label: 'Sample Engagement Feedback (Placeholder)',
    projectType: 'AI Automation & Video Launch Kit',
    region: 'Toronto, CA · Remote',
    feedback:
      'Placeholder summary for verified client review: Streamlined lead qualification in n8n paired with high-retention AI product ads ready for multi-channel testing.',
    rating: 5,
    isPlaceholder: true,
  },
];

export const FAQ_DATA: FaqItem[] = [
  {
    id: 'services-offered',
    question: 'What services does Pixel Agency offer?',
    answer:
      'Pixel Agency delivers nine integrated capabilities: custom Website Design & Development, No-Code Website Development (Webflow, Shopify, WordPress, Squarespace, Wix), UI/UX Design, Branding & Graphic Design, Email Marketing, AI Video Production, 2D/3D Animation & Video Editing, AI Automation & Workflows (Make, n8n, Zapier), and Mobile App Development (React Native & Flutter).',
  },
  {
    id: 'business-types',
    question: 'What types of businesses do you work with?',
    answer:
      'We partner with ambitious startups, SaaS platforms, e-commerce brands, fintech teams, B2B service firms, and established organizations worldwide that value high-craft design paired with measurable execution.',
  },
  {
    id: 'how-to-start',
    question: 'How do I start a project?',
    answer:
      'Submit your project brief through the enquiry form below or book a discovery call. Within 24 hours, we review your goals, clarify any scope questions, and share a tailored roadmap with timeline and pricing options.',
  },
  {
    id: 'project-cost',
    question: 'How much does a project cost?',
    answer:
      'Investment depends on scope, complexity, and whether you engage a single specialist or a full creative team. Focused sprints (landing pages, email flows, AI videos, or automation pipelines) start around $1,500–$3,000, while comprehensive brand, custom web, or mobile product builds range from $5,000 to $25,000+.',
  },
  {
    id: 'website-timeline',
    question: 'How long does a website take?',
    answer:
      'Focused marketing sites and no-code builds typically launch in 2 to 4 weeks. Custom multi-page web applications, e-commerce ecosystems, or bespoke animated flagships generally take 4 to 8 weeks from kickoff to deployment.',
  },
  {
    id: 'hire-one-specialist',
    question: 'Can I hire one specialist?',
    answer:
      'Yes. Our "Hire One Expert" option connects you directly one-to-one with a senior designer, developer, motion director, or automation architect for focused execution without extra overhead.',
  },
  {
    id: 'hire-full-team',
    question: 'Can I hire a full team?',
    answer:
      'Yes. For multidisciplinary initiatives that span branding, UI/UX, full-stack engineering, AI workflows, and launch video, we assemble a coordinated squad led under a unified creative direction.',
  },
  {
    id: 'revisions',
    question: 'Do you offer revisions?',
    answer:
      'Every milestone includes structured revision rounds. Because we share wireframes, visual directions, and live staging links early and often, feedback is resolved collaboratively before final sign-off.',
  },
  {
    id: 'after-launch',
    question: 'What happens after launch?',
    answer:
      'You receive full ownership of source files, repositories, credentials, and recorded walkthrough documentation. We also run post-launch QA checks to confirm speed, responsiveness, and tracking behave cleanly in production.',
  },
  {
    id: 'existing-website',
    question: 'Can you work with an existing website?',
    answer:
      'Absolutely. We regularly audit, redesign, optimize performance, migrate CMS platforms, or build new interactive features and AI automations directly onto existing websites and codebases.',
  },
  {
    id: 'ongoing-support',
    question: 'Do you provide ongoing support?',
    answer:
      'Yes. Many partners transition into a monthly design, development, or creative production retainer for new landing pages, feature releases, campaign videos, and workflow maintenance.',
  },
];
