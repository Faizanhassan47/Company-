export type PortfolioKind = 'client' | 'internal' | 'demonstration' | 'selected';

export interface CaseStudy {
  id: string;
  slug: string;
  number: string;
  title: string;
  client: string;
  tagline: string;
  category: string;
  filterCategory: 'enterprise' | 'mobile' | 'ecommerce' | 'business-platforms' | 'healthcare' | 'warehouse-sap' | 'company-websites';
  /** How this entry should be presented in the portfolio. Default: selected. */
  portfolioKind?: PortfolioKind;
  year: string;
  role: string;
  services: string[];
  technologies: string[];
  clientProblem: string;
  usersAndContext: string;
  developmentApproach: string;
  technicalArchitecture: string[];
  keyFeatures: { title: string; description: string }[];
  challengesAndDecisions: { challenge: string; decision: string }[];
  outcome: string;
  lessonsOrImprovements: string;
  visualType: 'full-interface' | 'mobile-dual' | 'workflow-diagram' | 'analytics-board' | 'clean-mobile' | 'editorial-poster';
  mockMetrics?: { label: string; value: string }[];
  highlights: string[];
  accentColor?: string;
  liveUrl?: string;
  imageUrl?: string;
  thumbnailUrl?: string;
}

export const PORTFOLIO_KIND_LABEL: Record<PortfolioKind, string> = {
  client: 'Client project',
  internal: 'Internal product',
  demonstration: 'Demonstration project',
  selected: 'Selected work'
};

export const PROJECTS: CaseStudy[] = [
  {
    id: 'glucotrack-cgm',
    slug: 'glucotrack-cgm',
    number: '00',
    title: 'GlucoTrack CGM Platform',
    client: 'Healthcare & Medical Devices',
    tagline: 'A Continuous Glucose Monitoring (CGM) platform containing a mobile app, web API, and BLE hardware simulator.',
    imageUrl: '/projects/glucotrack-phones.png',
    thumbnailUrl: '/projects/glucotrack-phones.png',
    category: 'Healthcare & Mobile Platform',
    filterCategory: 'healthcare',
    portfolioKind: 'selected',
    year: '2026',
    role: 'Full-Stack & Mobile Architecture',
    services: ['Mobile Application', 'Backend REST API', 'Bluetooth Low Energy (BLE)', 'Hardware Simulation'],
    technologies: ['.NET MAUI', 'C#', 'ASP.NET Core', 'Entity Framework Core', 'SQL Server'],
    clientProblem: 'Patients needed a comprehensive way to monitor glucose levels, synchronize with a CGM sensor over Bluetooth, and track history, trends, and alerts securely.',
    usersAndContext: 'Patients tracking daily glucose levels, logging meals and insulin, and syncing device data securely.',
    developmentApproach: 'Developed an end-to-end architecture with a cross-platform .NET MAUI mobile app connecting to a Windows BLE GATT peripheral simulator and an ASP.NET Core backend.',
    technicalArchitecture: [
      'Mobile Client: Cross-platform .NET MAUI targeting Android, iOS, Mac Catalyst, and Windows with MVVM.',
      'Backend: ASP.NET Core Web API with Entity Framework Core and JWT bearer authentication.',
      'Hardware Simulator: .NET Windows application using Windows GATT server APIs to imitate a CGM device.',
      'Database: Microsoft SQL Server for patient profiles, device metadata, measurements, and tokens.'
    ],
    keyFeatures: [
      {
        title: 'Bluetooth Sensor Integration',
        description: 'Android BLE scanning, GATT discovery, and diagnostic verification with CGM sensors.'
      },
      {
        title: 'Real-time Glucose Dashboard',
        description: 'Clinical dashboard showing current glucose, trends, reports, alerts, and time-in-range summaries.'
      },
      {
        title: 'Robust Security',
        description: 'JWT authentication, hashed passwords, rotating refresh tokens, and rate-limiting.'
      }
    ],
    challengesAndDecisions: [
      {
        challenge: 'Reliable BLE communication and parsing diagnostic commands from hardware.',
        decision: 'Built a specialized protocol parser to exchange frames and validate checksums with the BLE peripheral.'
      }
    ],
    outcome: 'Delivered a strong foundation including secure accounts, device diagnostic verification, API registration, and a multi-tab clinical dashboard.',
    lessonsOrImprovements: 'Next steps include completing the live glucose ingestion pipeline and generating automated alerts from bulk data.',
    visualType: 'clean-mobile',
    mockMetrics: [
      { label: 'Security', value: 'JWT & Hashing' },
      { label: 'Connectivity', value: 'BLE GATT' },
      { label: 'Platform', value: '.NET MAUI' }
    ],
    highlights: ['Cross-platform Mobile', 'BLE Hardware Sync', 'Clinical Dashboard', 'ASP.NET Web API']
  },
  {
    id: 'dome-enterprise',
    slug: 'dome-enterprise',
    number: '01',
    title: 'DOME — Operations Software',
    client: 'Internal product case study',
    tagline: 'Operations software case study: workflows, role-based access, audit trails, and reporting in one system.',
    imageUrl: '/projects/dome.png',
    thumbnailUrl: '/projects/dome.png',
    category: 'Business operations and reporting',
    filterCategory: 'enterprise',
    portfolioKind: 'internal',
    year: '2024',
    role: 'Product design and full-stack engineering',
    services: ['Operations workflows', 'Role-based access', 'Audit trails', 'Reporting'],
    technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'SQL Server'],
    clientProblem: 'Operational work was spread across disconnected tools and manual processes, making permissions, handoffs, and reporting harder to manage consistently.',
    usersAndContext: 'Intended for operational teams that need shared workflows, controlled access, and reporting across day-to-day business activity.',
    developmentApproach: 'Tekmora developed DOME as a modular operations system with shared interface patterns, role-based permissions, audit logging, and reporting views shaped around the work people needed to complete.',
    technicalArchitecture: [
      'Frontend: React application with shared table and workflow patterns across modules so each area feels familiar without forcing one giant screen.',
      'API layer: Node.js/Express services for authentication, permissions, and business operations, with role checks close to the data mutations that matter.',
      'Database: Relational schema supporting operational records, access control, and reporting queries without exporting everything to spreadsheets.',
      'Auditability: Logging for relevant changes so activity can be reviewed later when handoffs or approvals are questioned.',
      'Performance stance: Paginated lists and focused filters instead of loading full operational tables into the browser at once.'
    ],
    keyFeatures: [
      {
        title: 'Operational workflows',
        description: 'Structured processes for managing day-to-day operational work in one place.'
      },
      {
        title: 'Role-based permissions',
        description: 'Access controls that determine which actions different users are allowed to perform.'
      },
      {
        title: 'Reporting views',
        description: 'Reporting functionality for reviewing operational information without relying only on manual exports.'
      },
      {
        title: 'Audit trails',
        description: 'Records of relevant changes so teams can review what happened and when.'
      }
    ],
    challengesAndDecisions: [
      {
        challenge: 'Supporting different operational modules without creating disconnected interfaces.',
        decision: 'Used shared layout and table patterns so each module stays consistent while keeping domain data separated.'
      },
      {
        challenge: 'Keeping larger operational datasets usable in the browser.',
        decision: 'Relied on paginated data loading and focused filtering instead of rendering everything at once.'
      }
    ],
    outcome: 'DOME provides a single operations system where workflows, permissions, audit history, and reporting can be handled together. Quantified improvements are not published here without verified baseline measurements.',
    lessonsOrImprovements: 'Future work can extend notifications, deeper reporting, and additional operational modules as requirements expand.',
    visualType: 'full-interface',
    mockMetrics: [
      { label: 'Focus', value: 'Operations' },
      { label: 'Access model', value: 'Role-based' },
      { label: 'Traceability', value: 'Audit trails' }
    ],
    highlights: ['Workflows', 'Permissions', 'Reporting', 'Audit trails']
  },
  {
    id: 'matrix-field-service',
    slug: 'matrix-field-service',
    number: '02',
    title: 'Matrix Field Service Application',
    client: 'Field Operations & Equipment Maintenance',
    tagline: 'A field-service mobile application supporting technicians, customers and operational teams.',
    imageUrl: '/projects/matrix.png',
    thumbnailUrl: '/projects/matrix.png',
    category: 'Mobile Field Operations',
    filterCategory: 'mobile',
    portfolioKind: 'selected',
    year: '2023 — 2024',
    role: 'Mobile Architecture & API Integration',
    services: ['Cross-Platform Mobile App', 'Offline Sync Engine', 'Geolocation Dispatch', 'Digital Work Orders'],
    technologies: ['React Native', 'Expo', 'Node.js', 'SQLite'],
    clientProblem: 'Field service technicians previously relied on physical paper job sheets and patchy messaging apps to report maintenance visits, part replacements, and customer signatures. This resulted in delayed billing cycles, lost job records, and zero real-time tracking.',
    usersAndContext: 'Engineers on the move operating in low-connectivity industrial sites, customer support coordinators dispatching emergency repairs, and clients signing off service completion.',
    developmentApproach: 'Tekmora engineered an offline-first mobile client using local SQLite persistence and queued synchronization for job logs and photographic evidence when connectivity returns, including retry and conflict-handling requirements.',
    technicalArchitecture: [
      'Mobile Client: React Native & Expo with a field-usable UI, local SQLite state, and forms that work without a live connection.',
      'Sync Engine: Bidirectional delta-sync with conflict handling and media chunking so large photo uploads do not block the job record.',
      'Backend: Node.js service for job dispatch endpoints and notification channels when connectivity returns.',
      'Storage: Object storage for timestamped and geocoded repair evidence attached to each work order.',
      'Connectivity stance: Jobs, signatures, and evidence stay on-device until a clean sync window is available—no silent data loss on weak coverage.'
    ],
    keyFeatures: [
      {
        title: 'Offline-First Work Orders',
        description: 'Complete inspection forms, capture diagnostic measurements, and collect signatures with zero connectivity.'
      },
      {
        title: 'Digital Signature & Evidence Capture',
        description: 'High-resolution photo annotation with timestamp and GPS coordinate watermarks for verification.'
      },
      {
        title: 'Intelligent Job Dispatching',
        description: 'Direct push notifications with navigation routing, priority tags, and customer historical service logs.'
      },
      {
        title: 'Spare Parts Requisition',
        description: 'Real-time inventory lookup allowing technicians to claim replacement items straight from mobile vans.'
      }
    ],
    challengesAndDecisions: [
      {
        challenge: 'Unreliable 3G/4G coverage at remote industrial facilities causing dropped submissions.',
        decision: 'Implemented an asynchronous persistence queue with optimistic UI updates and background synchronization workers.'
      },
      {
        challenge: 'Battery drain and thermal throttling caused by continuous GPS tracking.',
        decision: 'Employed geofencing and motion-activity triggers instead of high-frequency GPS polling.'
      }
    ],
    outcome:
      'Field work orders, evidence capture, and sync were brought into one mobile workflow designed for low-connectivity sites. Specific billing-cycle or reliability percentages are not published here without verified operational baselines.',
    lessonsOrImprovements: 'Later improvements can include faster authenticated login for gloved field use and richer parts-lookup during jobs.',
    visualType: 'mobile-dual',
    mockMetrics: [
      { label: 'Mode', value: 'Offline-first' },
      { label: 'Client', value: 'React Native' },
      { label: 'Sync', value: 'Queued uploads' }
    ],
    highlights: ['Offline SQLite Sync', 'Digital Work Orders', 'GPS Geocoding', 'React Native & Expo']
  },
  {
    id: 'warehouse-grn-automation',
    slug: 'warehouse-grn-automation',
    number: '03',
    title: 'Warehouse & GRN Automation',
    client: 'Selected logistics and distribution operation',
    tagline: 'Warehouse receiving software for document intake, purchase-order matching, batch checks, and SAP Business One commit.',
    imageUrl: '/projects/warehouse.png',
    thumbnailUrl: '/projects/warehouse.png',
    category: 'Warehouse Automation & SAP Integration',
    filterCategory: 'warehouse-sap',
    portfolioKind: 'selected',
    year: '2024',
    role: 'System integration and warehouse workflow engineering',
    services: ['Document parsing', 'PO reconciliation', 'Batch and expiry checks', 'SAP B1 integration'],
    technologies: ['Node.js', 'Express', 'SQL Server', 'SAP Business One DI API', 'React'],
    clientProblem:
      'Receiving teams manually compared vendor Goods Receipt Notes (GRNs) and packing slips against open SAP Business One purchase orders. Line-by-line checks slowed the dock, made lot and batch entry error-prone, and delayed stock visibility.',
    usersAndContext:
      'Warehouse receiving staff, supervisors handling exceptions, and inventory or procurement roles reviewing mismatches before stock is committed.',
    developmentApproach:
      'Tekmora Solutions built a receiving workflow that ingests delivery documents, matches lines to open purchase orders, highlights discrepancies, validates batch details when required, and commits verified receipts into SAP Business One only after checks pass.',
    technicalArchitecture: [
      'Document intake: Parsing pipeline for PDF and image delivery documents to extract vendor, PO, and line details.',
      'Reconciliation: Rule-based matching against open purchase orders with tolerance and exception flags.',
      'SAP layer: Connector that creates Goods Receipt PO transactions after validation, with retry handling for busy periods.',
      'Receiving UI: Touch-friendly console that shows matches, mismatches, and what still needs a human decision.',
      'Failure handling: Validated dock work is kept even when SAP is temporarily slow, so the team does not re-enter clean lines from scratch.',
      'Partial acceptance: Clean shipment lines can progress while disputed SKUs or quantities stay in an exception path.'
    ],
    keyFeatures: [
      {
        title: 'Purchase-order matching',
        description: 'Compare inbound shipment lines against open POs so mismatches are visible before stock is committed.'
      },
      {
        title: 'Batch and lot checks',
        description: 'Capture and validate batch or expiry details when the warehouse process requires them.'
      },
      {
        title: 'SAP Business One commit',
        description: 'Push verified receipts into SAP after checks pass, instead of re-keying from paper at the dock.'
      },
      {
        title: 'Exception handling',
        description: 'Route short shipments, wrong SKUs, and other discrepancies for supervisor review.'
      }
    ],
    challengesAndDecisions: [
      {
        challenge: 'Vendor documents did not follow one consistent layout.',
        decision:
          'Used templated extraction with fuzzy matching on SKU aliases so new vendors could be onboarded without rewriting the whole pipeline.'
      },
      {
        challenge: 'SAP could lock or slow down during concurrent receiving activity.',
        decision:
          'Queued commits with rate limits and retries so failed receipts could be reattempted without losing the validated dock work.'
      },
      {
        challenge: 'Not every mismatch should block the entire shipment.',
        decision:
          'Separated clean lines from exceptions so verified items could progress while disputed lines stayed visible for review.'
      }
    ],
    outcome:
      'Receiving moved from paper-heavy, line-by-line SAP re-entry to a structured dock workflow with document intake, PO checks, exception review, and verified SAP Business One commits. Quantified time savings are not published here without a verified before-and-after baseline from the operation.',
    lessonsOrImprovements:
      'Next useful extensions include pallet label triggers at confirmation and broader vendor template coverage as new document formats appear.',
    visualType: 'workflow-diagram',
    mockMetrics: [
      { label: 'Focus', value: 'Receiving' },
      { label: 'Integration', value: 'SAP B1' },
      { label: 'Workflow', value: 'GRN + PO match' }
    ],
    highlights: ['Document intake', 'PO reconciliation', 'Batch checks', 'SAP B1 integration']
  },
  {
    id: 'shoestops',
    slug: 'shoestops',
    number: '04',
    title: 'Shoestops',
    client: 'Shoestops Retail & Footwear',
    tagline: 'A MERN-based e-commerce platform with product management, secure authentication, an administration dashboard and dynamic product routing.',
    imageUrl: '/projects/shoestops.png',
    thumbnailUrl: '/projects/shoestops.png',
    category: 'E-Commerce Platform',
    filterCategory: 'ecommerce',
    year: '2024',
    role: 'Full-Stack Web Engineering',
    services: ['E-Commerce Platform', 'Admin Dashboard', 'User Authentication', 'Product Catalog Engine'],
    technologies: ['Next.js', 'Tailwind CSS', 'MongoDB', 'Express', 'Node.js'],
    clientProblem: 'The brand required a bespoke e-commerce storefront with high conversion velocity, granular inventory controls, fast dynamic product indexing, and a responsive administrative backend to handle multi-variant footwear lines.',
    usersAndContext: 'Consumers shopping across diverse shoe categories and internal staff managing product variants, pricing tiers, and fulfillment statuses.',
    developmentApproach: 'Tekmora engineered a high-performance Next.js storefront combined with an Express/Node.js API and MongoDB database, implementing server-side rendering for optimal search indexing and instantaneous category transitions.',
    technicalArchitecture: [
      'Storefront: Next.js with optimized dynamic image delivery, performance-tested routing, and accessible checkout forms.',
      'API & Auth: Node.js/Express with JWT session management and role-guarded administrative endpoints.',
      'Data Model: Document schema in MongoDB tailored for multi-attribute footwear (sizes, colorways, inventory bins).'
    ],
    keyFeatures: [
      {
        title: 'Dynamic Product Routing & SEO',
        description: 'Server-rendered product pages with automated OpenGraph tags and search-optimized URL structures.'
      },
      {
        title: 'Administrative Inventory Hub',
        description: 'Complete CRUD management for footwear variants, discount schedules, and order fulfillment states.'
      },
      {
        title: 'Secure Customer Authentication',
        description: 'JWT authorization for customer order tracking, saved wishlists, and encrypted payment handoffs.'
      },
      {
        title: 'Multi-Variant Filtering',
        description: 'Instant client-side filter engine by size, color, brand, and pricing with zero reload delay.'
      }
    ],
    challengesAndDecisions: [
      {
        challenge: 'Managing complex shopping cart persistence across mobile and desktop browser sessions.',
        decision: 'Implemented an synchronized local storage and server session fallback strategy.'
      }
    ],
    outcome: 'Delivered a responsive storefront and administrative workflow for product and catalog updates. Conversion impact and production response times are not published without verified analytics and test conditions.',
    lessonsOrImprovements: 'Integrating real-time courier tracking webhooks and additional payment gateway providers.',
    visualType: 'full-interface',
    mockMetrics: [
      { label: 'Experience', value: 'Responsive storefront' },
      { label: 'Catalog', value: 'Products + variants' },
      { label: 'Operations', value: 'Admin workflow' }
    ],
    highlights: ['Next.js SSR', 'Dynamic Catalog', 'Admin Console', 'MERN Architecture']
  },
  {
    id: 'comments-fusion',
    slug: 'comments-fusion',
    number: '05',
    title: 'Comments Fusion',
    client: 'Business Automation & Engagement Platform',
    tagline: 'A full-stack engagement automation platform with authentication, protected routes, dashboards and campaign workflows.',
    imageUrl: '/projects/comments-fusion.png',
    thumbnailUrl: '/projects/comments-fusion.png',
    category: 'Business Automation Platform',
    filterCategory: 'business-platforms',
    year: '2024',
    role: 'Full-Stack Engineering & System Architecture',
    services: ['Automation Workflows', 'Campaign Management', 'User Dashboards', 'API Scheduling Engine'],
    technologies: ['Next.js', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
    clientProblem: 'Marketing teams and business development specialists spent hours each week manually tracking and scheduling targeted outreach and professional network engagement campaigns across multiple accounts.',
    usersAndContext: 'Growth managers, agency teams, and business executives executing structured multi-channel audience engagement strategies.',
    developmentApproach: 'Tekmora developed a secure, scalable web automation platform with protected routes, intuitive operational dashboards, and scheduled campaign workers with strict rate-limiting compliance.',
    technicalArchitecture: [
      'Frontend: Next.js application tailored for rich interactive dashboards and real-time campaign monitors.',
      'Backend: Node.js worker queues handling scheduling algorithms and asynchronous task dispatching.',
      'Security: Granular tokenized authorization with rate-limit protection and audit logs.'
    ],
    keyFeatures: [
      {
        title: 'Scheduled Campaign Engine',
        description: 'Configure and monitor structured outreach and engagement workflows with time-zone awareness.'
      },
      {
        title: 'Protected Route Architecture',
        description: 'Strict role-guarded views isolating tenant configurations and campaign analytics.'
      },
      {
        title: 'Interactive Operations Console',
        description: 'Live visual indicators for pending, active, and completed engagement cycles.'
      }
    ],
    challengesAndDecisions: [
      {
        challenge: 'Ensuring automation queues run reliably without encountering external platform rate limits.',
        decision: 'Engineered exponential backoff retries and intelligent jitter delays across all scheduled workers.'
      }
    ],
    outcome: 'Delivered authenticated campaign workflows, dashboards, and automation controls. Time savings and production uptime are not published without verified usage and monitoring records.',
    lessonsOrImprovements: 'Added customizable reporting exports and multi-tenant team collaboration roles.',
    visualType: 'workflow-diagram',
    mockMetrics: [
      { label: 'Workflow', value: 'Campaign automation' },
      { label: 'Access', value: 'Authenticated routes' },
      { label: 'Interface', value: 'Operations dashboard' }
    ],
    highlights: ['Scheduled Workflows', 'Protected Dashboards', 'Queue Processing', 'Next.js & Node']
  },
  {
    id: 'transcend-healthcare',
    slug: 'transcend-healthcare',
    number: '06',
    title: 'Transcend Healthcare',
    client: 'Healthcare Services & Medical Group',
    tagline: 'A healthcare website with dynamic routing, CMS-managed content, multilingual support and URL-based navigation.',
    imageUrl: '/projects/transcend-healthcare.png',
    thumbnailUrl: '/projects/transcend-healthcare.png',
    category: 'Healthcare Website & CMS',
    filterCategory: 'healthcare',
    year: '2023',
    role: 'Frontend Engineering & CMS Architecture',
    services: ['CMS Integration', 'Multi-Language Support', 'Dynamic Routing', 'Medical Directory Engine'],
    technologies: ['Next.js', 'Strapi CMS', 'Tailwind CSS', 'i18n Localization'],
    clientProblem: 'The healthcare provider needed a fast, accessible, multilingual digital platform where non-technical medical staff could easily update specialist directories, departmental clinical schedules, and patient intake resources without code deployments.',
    usersAndContext: 'Patients seeking reliable medical guidance and appointment routing across diverse languages, alongside hospital administrative staff updating clinical listings.',
    developmentApproach: 'Tekmora architected a headless CMS structure using Strapi with Next.js static generation and incremental regeneration to support cached delivery and multilingual navigation.',
    technicalArchitecture: [
      'Frontend: Next.js with SSG and ISR supporting cacheable global page delivery.',
      'Headless CMS: Strapi CMS with custom content types for clinicians, facilities, and care programs.',
      'Localization: Native i18n routing preserving SEO parameters across language locales.'
    ],
    keyFeatures: [
      {
        title: 'Multilingual Patient Experience',
        description: 'Comprehensive i18n localization allowing instant language toggle without page reloads.'
      },
      {
        title: 'Dynamic Clinical Directory',
        description: 'Filterable specialist and department directories powered by structured headless CMS data.'
      },
      {
        title: 'URL-Aware Navigation',
        description: 'Context-sensitive menus adapting automatically to active medical divisions and language roots.'
      }
    ],
    challengesAndDecisions: [
      {
        challenge: 'Maintaining accessible contrast and strict WCAG AA healthcare standards across all color themes.',
        decision: 'Implemented an audited design token palette with verified 7:1 contrast ratios for critical patient text.'
      }
    ],
    outcome: 'Delivered a multilingual healthcare information site with CMS-managed specialist, department, and patient-resource content. Audience, performance, and publishing-time outcomes are not stated without verified analytics and test records.',
    lessonsOrImprovements: 'Added downloadable patient preparation PDFs dynamically rendered from CMS records.',
    visualType: 'editorial-poster',
    mockMetrics: [
      { label: 'Delivery', value: 'Static + incremental' },
      { label: 'Languages', value: 'Multilingual' },
      { label: 'Content', value: 'Headless CMS' }
    ],
    highlights: ['Headless CMS', 'i18n Localization', 'WCAG AA Accessibility', 'Next.js & Strapi']
  },
  {
    id: 'sap-b1-production-dashboard',
    slug: 'sap-b1-production-dashboard',
    number: '07',
    title: 'SAP Business One Production Dashboard',
    client: 'Industrial Manufacturing & Plant Operations',
    tagline: 'Production and inventory visibility pulled from SAP Business One into one operating view.',
    imageUrl: '/projects/sap-b1.png',
    thumbnailUrl: '/projects/sap-b1.png',
    category: 'Manufacturing & SAP Integration',
    filterCategory: 'warehouse-sap',
    year: '2023 — 2024',
    role: 'Full-Stack Architecture & Data Engineering',
    services: ['Manufacturing Intelligence', 'Production Floor Monitor', 'SAP B1 Data Warehouse', 'OEE & Yield Analytics'],
    technologies: ['React', 'TypeScript', 'Node.js', 'SQL Server', 'SAP Business One'],
    clientProblem: 'Plant managers and production directors had no real-time visibility into active production orders, scrap percentages, machine idle time, or true bill-of-materials (BOM) cost variances until month-end SAP reports were compiled.',
    usersAndContext: 'Factory floor supervisors, manufacturing plant managers, quality assurance leads, and financial cost controllers needing live floor metrics on overhead monitors and tablets.',
    developmentApproach: 'Tekmora Solutions engineered a real-time analytics portal backed by an optimized read-replica database connected to SAP Business One, delivering production KPIs and live bottleneck tracking.',
    technicalArchitecture: [
      'Data extraction: SQL reads against the SAP Business One tables needed for production orders, issues, and receipts—kept off the interactive write path where possible.',
      'Aggregation layer: Node.js service that prepares shift and order status for the dashboard instead of forcing heavy joins in the browser.',
      'Frontend: Practical production and inventory views for plant monitors and tablets, focused on operating status rather than decorative charts.',
      'Refresh model: Dashboard data refreshes on a controlled interval so managers see current status without hammering the live SAP transaction database.',
      'Separation of concerns: Reporting reads are isolated from day-to-day SAP posting so visibility work does not compete with operational locks.'
    ],
    keyFeatures: [
      {
        title: 'Live Floor Telemetry',
        description: 'Real-time tracking of active production orders, current stage completion, and remaining shift targets.'
      },
      {
        title: 'BOM Cost & Scrap Analysis',
        description: 'Instant comparison between planned versus actual raw material usage and scrap generation.'
      },
      {
        title: 'Machine Utilization & OEE',
        description: 'Tracking availability, performance efficiency, and quality rates across discrete manufacturing lines.'
      }
    ],
    challengesAndDecisions: [
      {
        challenge: 'Heavy queries directly against production SAP tables caused database lockups.',
        decision: 'Designed a lightweight read-replica sync mechanism with indexed materialized views for real-time dashboards.'
      },
      {
        challenge: 'Managers still needed familiar SAP fields without learning a new reporting language.',
        decision: 'Mapped dashboard tiles to the same production and inventory concepts already used in SAP Business One, instead of inventing parallel metrics.'
      }
    ],
    outcome:
      'Leadership could review production and inventory status from SAP Business One in an operating dashboard instead of waiting on month-end exports. Quantified scrap or line-count improvements are not published here without a verified baseline from the plant.',
    lessonsOrImprovements: 'Useful next steps include export views for maintenance planning based on machine operating hours.',
    visualType: 'analytics-board',
    mockMetrics: [
      { label: 'Focus', value: 'Visibility' },
      { label: 'Source', value: 'SAP B1' },
      { label: 'Delivery', value: 'Dashboard' }
    ],
    highlights: ['Production status', 'SAP B1 data', 'Inventory view', 'Plant floor monitors']
  },
  {
    id: 'quran-ayat-app',
    slug: 'quran-ayat-app',
    number: '08',
    title: 'Quran / Ayat Mobile Application',
    client: 'Digital Product & Mobile Experience',
    tagline: 'A calm mobile Islamic companion for Quran reading, ayah reflection, prayer calculations, and daily spiritual features.',
    imageUrl: '/projects/ayat.png',
    thumbnailUrl: '/projects/ayat.png',
    category: 'Mobile Application',
    filterCategory: 'mobile',
    portfolioKind: 'demonstration',
    year: '2023',
    role: 'Mobile Product Design & Engineering',
    services: ['Mobile App Design', 'React Native Development', 'Offline Audio & Text Storage', 'Astronomical Calculations'],
    technologies: ['React Native', 'Expo', 'TypeScript', 'SQLite', 'Audio Engine'],
    clientProblem: 'Many existing religious applications are cluttered with intrusive ads, noisy animations, confusing menus, and aggressive monetization that disrupt spiritual focus.',
    usersAndContext: 'Global users seeking a respectful, minimalist, and dependable daily companion for recitation, ayah bookmarking, accurate prayer times, and offline tafsir reading.',
    developmentApproach: 'Tekmora built a serene, distraction-free mobile client with calibrated Arabic typography, smooth verse scrolling, offline SQLite text database, and accurate local prayer calculation algorithms.',
    technicalArchitecture: [
      'Mobile Framework: React Native with Expo bare workflow and optimized typography rendering for Arabic Uthmani script.',
      'Storage: Completely bundled local SQLite database containing 6,236 verses, translations, and word-by-word metadata.',
      'Audio Player: Background audio streaming engine supporting reciter selection and ayah-by-ayah synchronized highlighting.',
      'Algorithms: Native celestial math algorithms computing accurate prayer times based on user coordinates.'
    ],
    keyFeatures: [
      {
        title: 'Calibrated Arabic Typography',
        description: 'Carefully typeset Uthmani script with adjustable font sizing, diacritics clarity, and night reading themes.'
      },
      {
        title: 'Offline Recitation',
        description: 'Complete Quran text and multiple translations accessible without internet connection.'
      },
      {
        title: 'Precise Astronomical Prayer Times',
        description: 'Offline mathematical calculation based on GPS latitude/longitude with custom juristic methods.'
      }
    ],
    challengesAndDecisions: [
      {
        challenge: 'Maintaining Arabic glyph rendering and ligatures across varying Android OEM devices.',
        decision: 'Implemented custom font rendering wrappers with strict line-height and baseline alignments.'
      }
    ],
    outcome: 'Delivered an offline-capable reading experience with a calm interface and advertisement-free product design. Public rating claims are withheld pending verifiable store evidence.',
    lessonsOrImprovements: 'Introduced customizable thematic collections and daily ayah reflection widgets.',
    visualType: 'clean-mobile',
    mockMetrics: [
      { label: 'Experience', value: 'Advertisement-free' },
      { label: 'Offline Verses', value: '6,236' },
      { label: 'Storage', value: 'Offline SQLite' }
    ],
    highlights: ['Serene Minimalist UI', 'Uthmani Typography', 'Offline SQLite', 'Advertisement-Free Design']
  },
  {
    id: 'citi-books-platform',
    slug: 'citi-books-platform',
    number: '09',
    title: 'Citi Books',
    client: 'Citi Books',
    tagline:
      'WordPress WooCommerce storefront for Islamic books, stationery, school supplies, and office tools — with catalog search, categories, and cart checkout.',
    imageUrl: '/projects/citi-store.png',
    thumbnailUrl: '/projects/citi-store.png',
    category: 'WordPress E-commerce',
    filterCategory: 'ecommerce',
    portfolioKind: 'client',
    year: '2023 — 2024',
    role: 'WordPress & WooCommerce store build',
    services: [
      'WordPress storefront',
      'WooCommerce catalog',
      'Category and search setup',
      'Cart and checkout'
    ],
    technologies: ['WordPress', 'WooCommerce', 'PHP', 'MySQL', 'Elementor'],
    clientProblem:
      'Citi Books needed an online store customers could use to browse Islamic books, stationery, and school supplies, search the catalog, and check out without visiting the shop in person.',
    usersAndContext:
      'Shoppers browsing Islamic stories, test-prep titles, coloring books, fine arts supplies, and everyday stationery, then adding items to a cart and completing purchase online.',
    developmentApproach:
      'Tekmora built the store on WordPress with WooCommerce for products, categories, cart, and checkout, configured for a clear retail catalog experience across desktop and mobile.',
    technicalArchitecture: [
      'CMS: WordPress for pages, navigation, and content management.',
      'Commerce: WooCommerce for products, inventory, cart, and checkout flows.',
      'Data: MySQL for products, orders, customers, and catalog metadata.',
      'Presentation: Theme and page-builder layout tuned for category landing pages and product discovery.'
    ],
    keyFeatures: [
      {
        title: 'Product catalog',
        description: 'Browse books and supplies by category — Islamic books, test preparation, coloring books, fine arts, and stationery.'
      },
      {
        title: 'Search',
        description: 'Find titles and supplies quickly from the storefront search.'
      },
      {
        title: 'Cart and checkout',
        description: 'Add items to cart and complete purchase through WooCommerce checkout.'
      },
      {
        title: 'Responsive storefront',
        description: 'Same catalog experience on laptop and phone so customers can shop from either device.'
      }
    ],
    challengesAndDecisions: [
      {
        challenge: 'A wide mix of books and stationery needed clear browsing paths.',
        decision: 'Organized WooCommerce categories around how shoppers shop — stories, exam prep, arts, and school supplies — instead of a flat product dump.'
      },
      {
        challenge: 'Staff needed to manage products without custom engineering for every update.',
        decision: 'Kept catalog ownership in WordPress/WooCommerce admin so the team can add products, prices, and categories themselves.'
      }
    ],
    outcome:
      'Delivered a live WordPress WooCommerce storefront for Citi Books with searchable catalog, category browsing, cart, and checkout on desktop and mobile.',
    lessonsOrImprovements:
      'Useful next steps include richer product filters, related-title recommendations, and streamlined order notifications for fulfillment.',
    visualType: 'editorial-poster',
    mockMetrics: [
      { label: 'Platform', value: 'WordPress' },
      { label: 'Commerce', value: 'WooCommerce' },
      { label: 'Catalog', value: 'Books + supplies' }
    ],
    highlights: ['WordPress', 'WooCommerce', 'Catalog + search', 'Cart checkout']
  },
  {
    id: 'fitness-mobile-app',
    slug: 'fitness-mobile-app',
    number: '10',
    title: 'Fitness Mobile Application',
    client: 'Health & Athletic Training',
    tagline: 'A cross-platform React Native fitness tracking and workout regimen application with offline logging and progress analytics.',
    imageUrl: '/projects/fitness.png',
    thumbnailUrl: '/projects/fitness.png',
    category: 'Mobile Application',
    filterCategory: 'mobile',
    portfolioKind: 'demonstration',
    year: '2023',
    role: 'Mobile Engineering & UI Architecture',
    services: ['Mobile App Development', 'Offline Telemetry', 'Interactive Workout Engine', 'Health Analytics'],
    technologies: ['React Native', 'Expo', 'TypeScript', 'Node.js', 'SQLite'],
    clientProblem: 'Fitness enthusiasts and personal training clients needed an offline-resilient training app that tracks workout routines, rest intervals, and progressive overload metrics without requiring continuous cell reception in subterranean gyms.',
    usersAndContext: 'Athletes following custom training programs and personal trainers assigning structured workout splits.',
    developmentApproach: 'Tekmora built a React Native client with a local workout timer, SQLite log storage, and synchronization of cloud metrics when connected.',
    technicalArchitecture: [
      'Mobile Framework: React Native with Expo and native haptic triggers for rest interval timing.',
      'Persistence: Local SQLite caching for full offline workout execution and historical logs.',
      'Analytics: Custom visualization of 1RM estimates, volume loads, and consistency streaks.'
    ],
    keyFeatures: [
      {
        title: 'Zero-Latency Workout Execution',
        description: 'Quick set logging, rest timer overlays, and previous weight benchmarks displayed in real time.'
      },
      {
        title: 'Progressive Overload Analytics',
        description: 'Visual volume progression graphs and estimated 1-rep maximum calculations.'
      },
      {
        title: 'Offline Capability',
        description: 'Complete workout tracking and historical reference without internet dependence.'
      }
    ],
    challengesAndDecisions: [
      {
        challenge: 'Maintaining timer precision when app is backgrounded or screen locks during rest intervals.',
        decision: 'Implemented native background timer notifications and state timestamp diffing.'
      }
    ],
    outcome: 'Delivered a training companion for workout planning, local logging, timers, and progress views. Retention and logging-speed outcomes are not published without verified product analytics.',
    lessonsOrImprovements: 'Added customizable workout split templates and superset pairing tools.',
    visualType: 'clean-mobile',
    mockMetrics: [
      { label: 'Logging', value: 'Local-first' },
      { label: 'Mode', value: 'Offline-capable' },
      { label: 'Progress', value: 'Workout analytics' }
    ],
    highlights: ['React Native', 'Offline SQLite', 'Haptic Rest Timer', 'Volume Analytics']
  },
  {
    id: 'leoedge-dashboard',
    slug: 'leoedge-dashboard',
    number: '11',
    title: 'LeoEdge Dashboard',
    client: 'Corporate Operations & HR Management',
    tagline: 'A full-stack operations and HR portal for tracking employee attendance, automated payroll deductions, and administrative reporting.',
    imageUrl: '/projects/leoedge.png',
    thumbnailUrl: '/projects/leoedge.png',
    category: 'Corporate HR & Operations',
    filterCategory: 'enterprise',
    year: '2023',
    role: 'Full-Stack Engineering',
    services: ['HR Management System', 'Attendance Tracking', 'Payroll Automation', 'Role-Based Access'],
    technologies: ['Next.js', 'Tailwind CSS', 'MongoDB', 'Express', 'Node.js'],
    clientProblem: 'The company struggled with manual attendance reconciliation and complex payroll deduction calculations that caused frequent administrative bottlenecks and payroll delays.',
    usersAndContext: 'HR managers calculating monthly payroll and employees reviewing their attendance records, leave balances, and salary slips.',
    developmentApproach: 'Tekmora architected a unified operations dashboard focused on deterministic payroll calculations, audit logs, and clear data visualization.',
    technicalArchitecture: [
      'Frontend: Next.js with custom data grids and exportable payroll reports.',
      'Backend: Node.js/Express API with custom business logic for attendance-based salary calculations.',
      'Security: JWT authentication with granular permissions for HR admins and general staff.'
    ],
    keyFeatures: [
      {
        title: 'Automated Payroll Deductions',
        description: 'Calculates net salary automatically based on clocked hours, late policies, and approved leaves.'
      },
      {
        title: 'Centralized Employee Directory',
        description: 'Comprehensive repository of personnel records, department assignments, and contract details.'
      },
      {
        title: 'Granular Role Permissions',
        description: 'Role-based access separating confidential payroll data from general company dashboards.'
      }
    ],
    challengesAndDecisions: [
      {
        challenge: 'Handling complex date-time attendance logs across multi-shift operational schedules.',
        decision: 'Standardized all timestamps to UTC on the backend with client-side localization and shift rule sets.'
      }
    ],
    outcome: 'Delivered attendance, payroll-deduction, and administrative reporting workflows. Processing-time and accuracy outcomes are withheld pending verified operational baselines.',
    lessonsOrImprovements: 'Added direct batch salary disbursement CSV export for bank integrations.',
    visualType: 'analytics-board',
    mockMetrics: [
      { label: 'Workflow', value: 'Attendance + payroll' },
      { label: 'Controls', value: 'Deduction rules' },
      { label: 'Security', value: 'JWT RBAC' }
    ],
    highlights: ['HR Automation', 'Payroll Engine', 'Next.js & Node', 'Role Permissions']
  },
  {
    id: 'hyperblock-studio',
    slug: 'hyperblock-studio',
    number: '12',
    title: 'HyperBlock Studio',
    client: 'Creative Technology & Web Studio',
    tagline: 'A modern, dynamic web platform with rich interactive animations, API-driven project showcases, and responsive UI architecture.',
    imageUrl: '/projects/hyperblock.png',
    thumbnailUrl: '/projects/hyperblock.png',
    category: 'Creative Tech & Web Platform',
    filterCategory: 'company-websites',
    year: '2024',
    role: 'Frontend Architecture & Creative Engineering',
    services: ['Creative Web Platform', 'Interactive UI Architecture', 'API Integrations', 'Performance Tuning'],
    technologies: ['Next.js', 'Tailwind CSS', 'Framer Motion', 'REST APIs'],
    clientProblem: 'The studio needed a standout digital presence that communicated high engineering capability, creative precision, and interactive excellence without degrading page speed or search visibility.',
    usersAndContext: 'Prospective commercial clients and international technology partners reviewing past case studies and technical capabilities.',
    developmentApproach: 'Tekmora developed a sophisticated Next.js platform utilizing hardware-accelerated Framer Motion interactions, dynamic API data fetching, and an editorial dark aesthetic.',
    technicalArchitecture: [
      'Frontend: Next.js with server-side rendering for critical content and optimized client-side motion.',
      'Animation: Hardware-accelerated CSS and Framer Motion transforms respecting prefers-reduced-motion.',
      'API: REST integration for dynamic project portfolio updates and contact pipelines.'
    ],
    keyFeatures: [
      {
        title: 'Precision Micro-Interactions',
        description: 'Subtle hover states, page transition cues, and interactive portfolio showcases.'
      },
      {
        title: 'Dynamic Project Showcase',
        description: 'Server-rendered project gallery with dynamic tag filtering and high-resolution media handling.'
      },
      {
        title: 'Optimized Mobile Responsiveness',
        description: 'Tailored mobile layouts that simplify motion while maintaining visual drama.'
      }
    ],
    challengesAndDecisions: [
      {
        challenge: 'Balancing complex visual transitions with 90+ Lighthouse performance scores.',
        decision: 'Employed lazy loading for off-screen media and lightweight CSS transforms over heavy canvas rendering.'
      }
    ],
    outcome: 'Delivered an interactive project showcase with responsive layouts and motion-aware presentation. Brand and enquiry impact are not published without verified analytics.',
    lessonsOrImprovements: 'Added interactive case-study carousels with keyboard arrow navigation.',
    visualType: 'full-interface',
    mockMetrics: [
      { label: 'Experience', value: 'Interactive showcase' },
      { label: 'Layout', value: 'Responsive' },
      { label: 'Motion', value: 'Reduced-motion aware' }
    ],
    highlights: ['Next.js SSR', 'Framer Motion', 'Editorial Styling', 'Responsive Design']
  },
  {
    id: 'grabzer',
    slug: 'grabzer',
    number: '13',
    title: 'Grabzer',
    client: 'On-Demand Consumer Platform',
    tagline: 'A multilingual web application with dynamic API data handling, token-based authentication, global state management, and pagination.',
    imageUrl: '/projects/grabzer.png',
    thumbnailUrl: '/projects/grabzer.png',
    category: 'Consumer Web Application',
    filterCategory: 'business-platforms',
    year: '2023',
    role: 'Frontend Engineering & State Architecture',
    services: ['Multilingual Web App', 'Global State Management', 'API Integration', 'Pagination Engine'],
    technologies: ['Next.js', 'Tailwind CSS', 'i18n', 'REST APIs'],
    clientProblem: 'The platform needed a fast, scalable frontend architecture capable of managing complex real-time search state, multi-language localization, and smooth pagination across dense item listings.',
    usersAndContext: 'Consumers browsing and ordering services across multiple regional markets and languages.',
    developmentApproach: 'Tekmora built a structured Next.js application leveraging optimized React state boundaries, centralized API wrappers, and comprehensive localization.',
    technicalArchitecture: [
      'Frontend: Next.js with modular component architecture and responsive CSS.',
      'State: Domain-scoped React state preventing unnecessary parent re-renders.',
      'Localization: Multi-locale routing supporting dynamic language transitions.'
    ],
    keyFeatures: [
      {
        title: 'Global State Management',
        description: 'Efficient session and cart management across multi-page user flows.'
      },
      {
        title: 'Dynamic API Pagination',
        description: 'Performant infinite loading and indexed pagination for large item directories.'
      },
      {
        title: 'Multilingual Support',
        description: 'Complete localization affecting content strings, dates, and layout alignment.'
      }
    ],
    challengesAndDecisions: [
      {
        challenge: 'Preventing state thrashing during rapid filter updates across large catalog queries.',
        decision: 'Implemented debounced query parameters with URL query synchronization.'
      }
    ],
    outcome: 'Engineered a resilient frontend that scaled smoothly across international user demographics.',
    lessonsOrImprovements: 'Refactored legacy UI components to clean design tokens for easier brand skinning.',
    visualType: 'editorial-poster',
    mockMetrics: [
      { label: 'Languages', value: 'Multi-Locale' },
      { label: 'Data', value: 'Paginated API' },
      { label: 'Rendering', value: 'Cached UI state' }
    ],
    highlights: ['Next.js', 'i18n Localization', 'State Optimization', 'Pagination Engine']
  },
  {
    id: 'grabzer-admin',
    slug: 'grabzer-admin',
    number: '14',
    title: 'Grabzer Admin Dashboard',
    client: 'Platform Operations & Administration',
    tagline: 'A secure admin dashboard featuring JWT authentication, global state handling, protected routes, and data management console.',
    imageUrl: '/projects/grabzer-admin.png',
    thumbnailUrl: '/projects/grabzer-admin.png',
    category: 'Admin Operations Dashboard',
    filterCategory: 'enterprise',
    year: '2023',
    role: 'Frontend Architecture & Security Implementation',
    services: ['Admin Console', 'Security Architecture', 'Data Management Tables', 'Protected Routes'],
    technologies: ['Next.js', 'Tailwind CSS', 'JWT Auth', 'REST APIs'],
    clientProblem: 'Operational support teams lacked a centralized, secure interface to manage multilingual listings, moderate customer orders, and configure localized platform parameters.',
    usersAndContext: 'Platform administrators, customer operations staff, and catalog moderators managing day-to-day operations.',
    developmentApproach: 'Tekmora developed a utility-first, high-density operations dashboard focused on speed of execution, data integrity, and strict access control.',
    technicalArchitecture: [
      'Frontend: Next.js with high-density data tables, search filters, and batch action modals.',
      'Security: JWT session validation with route guards and automatic token refresh protocols.'
    ],
    keyFeatures: [
      {
        title: 'Protected Route Guards',
        description: 'Client and server-side authorization ensuring only verified administrative personnel access sensitive views.'
      },
      {
        title: 'High-Density Operations Tables',
        description: 'Optimized tables designed for fast data scanning, filtering, and batch status updates.'
      },
      {
        title: 'Audit Logging & Action Trails',
        description: 'Visual status history tracking administrative modifications across catalog records.'
      }
    ],
    challengesAndDecisions: [
      {
        challenge: 'Maintaining secure session state without exposing tokens to client-side script injection.',
        decision: 'Implemented secure cookie-based token handling with server-side validation layers.'
      }
    ],
    outcome: 'Delivered protected administrative workflows for data management and review. Efficiency gains are not published without a verified operational baseline.',
    lessonsOrImprovements: 'Added exportable audit logs and role-specific dashboard home widgets.',
    visualType: 'analytics-board',
    mockMetrics: [
      { label: 'Workflow', value: 'Data review' },
      { label: 'Security Tier', value: 'JWT RBAC' },
      { label: 'Data Density', value: 'High' }
    ],
    highlights: ['Protected Routes', 'Admin Console', 'Data Tables', 'Security Guards']
  },
  {
    id: 'seven-koncepts',
    slug: 'seven-koncepts',
    number: '15',
    title: 'Seven Koncepts',
    client: 'Design & Corporate Profiling',
    tagline: 'A corporate profile website with dynamic API data, interactive showcase sliders, and a responsive component-based UI.',
    imageUrl: '/projects/seven-koncepts.png',
    thumbnailUrl: '/projects/seven-koncepts.png',
    category: 'Corporate Website',
    filterCategory: 'company-websites',
    year: '2022',
    role: 'Web Engineering & Component Architecture',
    services: ['Corporate Web Platform', 'Interactive UI Architecture', 'API Integration', 'Responsive Design'],
    technologies: ['React', 'JavaScript', 'CSS Modules', 'REST APIs'],
    clientProblem: 'The enterprise needed a modern, refined corporate website to articulate their services, showcase key enterprise case studies, and facilitate corporate inquiries.',
    usersAndContext: 'Corporate decision makers, prospective enterprise partners, and industry peers exploring agency capabilities.',
    developmentApproach: 'Tekmora created a clean single-page application experience using React, emphasizing smooth transitions, structured typography, and responsive presentation.',
    technicalArchitecture: [
      'Frontend: React.js application with modular CSS architecture for brand consistency.',
      'Interactivity: Custom touch-enabled content sliders and modal showcase drawers.'
    ],
    keyFeatures: [
      {
        title: 'Dynamic Portfolio Showcase',
        description: 'Organized presentation of corporate projects and service offerings.'
      },
      {
        title: 'Responsive Grid Architecture',
        description: 'Seamless visual layout across desktop, tablet, and mobile viewports.'
      },
      {
        title: 'Lead Generation Inquiries',
        description: 'Validated contact form with direct routing to executive sales teams.'
      }
    ],
    challengesAndDecisions: [
      {
        challenge: 'Delivering smooth carousel interactions on touch devices without adding heavy external dependencies.',
        decision: 'Configured optimized, lightweight touch-event handlers with native momentum scrolling.'
      }
    ],
    outcome: 'Delivered a responsive corporate profile and project presentation. Enquiry and brand-impact outcomes are not published without verified analytics.',
    lessonsOrImprovements: 'Migrated styling to modern CSS custom properties for effortless theme updates.',
    visualType: 'clean-mobile',
    mockMetrics: [
      { label: 'Layout', value: 'Responsive' },
      { label: 'Content', value: 'Project showcase' },
      { label: 'Integration', value: 'API data' }
    ],
    highlights: ['React.js', 'Corporate Platform', 'Touch Sliders', 'Responsive UI']
  },
  {
    id: 'bombay-fifty',
    slug: 'bombay-fifty',
    number: '16',
    title: 'Bombay Fifty',
    client: 'Hospitality & Culinary Group',
    tagline: 'A restaurant website with API-driven menu management, responsive culinary presentation, and seamless customer interaction.',
    imageUrl: '/projects/bombay-fifty.png',
    thumbnailUrl: '/projects/bombay-fifty.png',
    category: 'Hospitality & Web Experience',
    filterCategory: 'company-websites',
    year: '2022',
    role: 'Frontend Engineering & API Integration',
    services: ['Hospitality Web Experience', 'Dynamic Menu Engine', 'Responsive UI', 'Location Integration'],
    technologies: ['React', 'JavaScript', 'PHP', 'REST APIs'],
    clientProblem: 'The restaurant group required an appetizing, mobile-first web experience that allowed kitchen managers to update daily culinary specials and seasonal menus dynamically.',
    usersAndContext: 'Diners exploring menu offerings on mobile devices, checking opening hours, and booking table reservations.',
    developmentApproach: 'Tekmora engineered a responsive React frontend that consumes structured menu data from an API backend, prioritizing image fidelity and rapid menu filtering.',
    technicalArchitecture: [
      'Frontend: React with responsive component hierarchy and fast touch interactions.',
      'Backend Integration: REST API integration connecting to restaurant management endpoints.'
    ],
    keyFeatures: [
      {
        title: 'Dynamic Culinary Menu',
        description: 'Real-time categorization of appetizers, mains, beverages, and daily chef specials.'
      },
      {
        title: 'Mobile-First Navigation',
        description: 'Optimized touch navigation allowing quick access to directions, hours, and reservation links.'
      },
      {
        title: 'Rich Culinary Presentation',
        description: 'High-contrast typography and clear layout highlighting dietary tags and ingredients.'
      }
    ],
    challengesAndDecisions: [
      {
        challenge: 'Ensuring fast load times on cellular mobile connections while presenting rich imagery.',
        decision: 'Implemented responsive image sizes with modern WebP formatting and lazy loading.'
      }
    ],
    outcome: 'Delivered a responsive restaurant website with API-driven menu content and customer contact paths. Traffic and reservation outcomes are not published without verified analytics.',
    lessonsOrImprovements: 'Added direct WhatsApp concierge reservation integration for instant booking confirmations.',
    visualType: 'full-interface',
    mockMetrics: [
      { label: 'Experience', value: 'Responsive menu' },
      { label: 'Content', value: 'API-driven' },
      { label: 'Contact', value: 'Reservation path' }
    ],
    highlights: ['React', 'Dynamic Menu', 'Hospitality Experience', 'Mobile-First']
  },
  {
    id: 'lb908-dashboard',
    slug: 'lb908-dashboard',
    number: '17',
    title: 'LB908 Dashboard',
    client: 'Commercial Business Network',
    tagline: 'A business promotion network and dashboard with API-based listings, shout-out features, user accounts, and profile management.',
    imageUrl: '/projects/lb908.png',
    thumbnailUrl: '/projects/lb908.png',
    category: 'Business Promotion Network',
    filterCategory: 'business-platforms',
    year: '2022',
    role: 'Web Application Development',
    services: ['Dashboard Development', 'User Profile Management', 'API Directory Engine', 'Member Interactions'],
    technologies: ['PHP', 'JavaScript', 'REST APIs', 'SQL'],
    clientProblem: 'A regional commercial network required a centralized member directory where businesses could manage their public promotional profiles, publish shout-outs, and discover commercial partners.',
    usersAndContext: 'Member business owners maintaining their company profiles and browsing verified regional enterprise listings.',
    developmentApproach: 'Tekmora developed a reliable portal with structured profile management tools, dynamic directory search, and interactive member promotion features.',
    technicalArchitecture: [
      'Frontend: Responsive JavaScript application with search filters and profile editing forms.',
      'Backend: Custom PHP services managing session authentication, profile media, and directory listings.'
    ],
    keyFeatures: [
      {
        title: 'Business Profile Hub',
        description: 'Tools for members to maintain service offerings, operating locations, and contact channels.'
      },
      {
        title: 'Interactive Shout-Out System',
        description: 'Community feed allowing member enterprises to endorse and cross-promote partner services.'
      },
      {
        title: 'Dynamic Business Directory',
        description: 'Categorized commercial listings with keyword search and region filters.'
      }
    ],
    challengesAndDecisions: [
      {
        challenge: 'Ensuring seamless search and filter responses across hundreds of member profiles.',
        decision: 'Implemented optimized database indexing and client-side cached lookup routines.'
      }
    ],
    outcome: 'Delivered a member portal for business listings, profiles, service information, and member interactions. Availability outcomes are not published without monitored production evidence.',
    lessonsOrImprovements: 'Modernized the frontend to modular component structures for enhanced long-term scalability.',
    visualType: 'analytics-board',
    mockMetrics: [
      { label: 'Member Network', value: 'Active' },
      { label: 'Platform', value: 'Member portal' },
      { label: 'Directory', value: 'Search + listings' }
    ],
    highlights: ['Business Portal', 'Directory Search', 'Member Network', 'PHP & SQL']
  },
  {
    id: 'islamabad-prime-builders',
    slug: 'islamabad-prime-builders',
    number: '18',
    title: 'Islamabad Prime Builders',
    client: 'Islamabad Prime Builders',
    tagline:
      'Real-estate client portal and admin dashboard for apartment and plot payments, installment schedules, and booking records — MySQL, Node.js, and React.',
    imageUrl: '/projects/islamabad-prime-builders.png',
    thumbnailUrl: '/projects/islamabad-prime-builders.png',
    category: 'Real Estate Operations Dashboard',
    filterCategory: 'enterprise',
    portfolioKind: 'client',
    year: '2025',
    role: 'Full-stack dashboard and portal engineering',
    services: [
      'Payment management',
      'Installment schedules',
      'Apartment and plot booking records',
      'Client portal'
    ],
    technologies: ['React', 'Next.js', 'Node.js', 'Express', 'MySQL'],
    clientProblem:
      'Sales and finance teams tracked apartment and plot bookings, installment plans, and payment status across spreadsheets and disconnected notes. Clients needed a clear view of what they owed and what they had already paid.',
    usersAndContext:
      'Internal staff managing unit inventory and collections, plus buyers checking installment status through a client portal tied to Islamabad Prime Builders projects.',
    developmentApproach:
      'Tekmora Solutions built a React / Next.js dashboard and Node.js API on MySQL for payment and installment management across apartments and plots, with a public marketing site and a separate client portal for buyer access.',
    technicalArchitecture: [
      'Frontend: React and Next.js admin/client interfaces for units, installment plans, and payment history.',
      'Backend: Node.js API for bookings, payment posting, installment generation, and account status.',
      'Data: MySQL tables for properties (apartments/plots), customers, schedules, and payment ledger entries.',
      'Delivery: Public site at islamabadprimebuilders.com with client-portal access for authenticated buyers.'
    ],
    keyFeatures: [
      {
        title: 'Payment management',
        description: 'Record and review payments against apartment and plot bookings with a clear status per unit.'
      },
      {
        title: 'Installment management',
        description: 'Define installment plans for apartments and plots, track due amounts, and mark installments as paid or outstanding.'
      },
      {
        title: 'Apartment and plot inventory',
        description: 'Keep booking and ownership status aligned with the units clients are purchasing.'
      },
      {
        title: 'Client portal access',
        description: 'Give buyers a portal path to review their payment and installment position without emailing the office for every update.'
      }
    ],
    challengesAndDecisions: [
      {
        challenge: 'Installment plans differ by unit type and sales plan.',
        decision:
          'Modeled schedules per booking so apartments and plots can use different installment structures without hard-coding one plan for every unit.'
      },
      {
        challenge: 'Staff and buyers needed different views of the same ledger.',
        decision:
          'Separated admin dashboard capabilities from the client portal while sharing the same payment and installment records in MySQL.'
      }
    ],
    outcome:
      'Delivered a React and Node.js dashboard on MySQL for payment and installment management of apartments and plots, with a live public site and client portal. Quantified collection improvements are not published without verified baselines.',
    lessonsOrImprovements:
      'Useful next steps include automated installment reminders and exportable collection reports for finance.',
    visualType: 'analytics-board',
    liveUrl: 'https://islamabadprimebuilders.com/',
    mockMetrics: [
      { label: 'Stack', value: 'React · Next.js · MySQL' },
      { label: 'Focus', value: 'Payments + installments' },
      { label: 'Units', value: 'Apartments & plots' }
    ],
    highlights: ['Payment management', 'Installment plans', 'Apartments & plots', 'React · Next.js · MySQL']
  }
];
