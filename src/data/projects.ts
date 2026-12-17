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
    title: 'Circle CGM — Continuous Glucose Monitoring',
    client: 'Digital Healthcare & IoT',
    tagline:
      'IoT healthcare platform: Flutter patient app, BLE CGM sensor SDK, Node.js/Express API, MySQL, Socket.IO realtime, Family Circle sharing, and a React admin portal — replacing the legacy .NET MAUI stack.',
    imageUrl: '/projects/glucotrack-phones.png',
    thumbnailUrl: '/projects/glucotrack-phones.png',
    category: 'Digital Healthcare — IoT CGM Platform',
    filterCategory: 'healthcare',
    portfolioKind: 'client',
    year: '2025 — 2026',
    role: 'Full-stack healthcare & IoT engineering — Flutter, Node.js, MySQL, BLE, React portal',
    services: [
      'Flutter patient application',
      'BLE CGM sensor SDK integration',
      'Node.js backend & MySQL',
      'Family Circle sharing',
      'React web administration portal',
      'Alerts, wellness & realtime sync'
    ],
    technologies: [
      'Flutter',
      'Dart',
      'Node.js',
      'Express',
      'MySQL',
      'Socket.IO',
      'Firebase Cloud Messaging',
      'React',
      'Vite',
      'Bluetooth LE'
    ],
    clientProblem:
      'Patients using wearable continuous glucose sensors needed a reliable way to collect BLE readings, survive reconnects and offline periods, see trends and alerts, log wellness activity, and share live glucose with authorized family — while clinicians/admins needed a web portal over the same data. An earlier .NET MAUI / ASP.NET / SQL Server stack was superseded by the active Flutter + Node.js + MySQL architecture.',
    usersAndContext:
      'Patients on Android/iOS (package aima_cgm) monitoring sensors and wellness; authorized Family Circle contacts receiving shared glucose; administrators using the web portal for users, sensors, live monitor, analytics, and logs.',
    developmentApproach:
      'Built Circle CGM as a unified IoT platform: Flutter app + local cgm_sdk for BLE/FFF0 protocol, QR onboarding, warm-up and 14-day sessions; Node.js/Express REST + Socket.IO hubs; MySQL for users, sessions, measurements, alerts, family links, and wellness; React/Vite portal; FCM for alerts. Optimized the home screen to a single aggregated dashboard API with TTL cache, and hardened BLE reconnection (Android foreground service, iOS bluetooth-central restoration, progressive retry, 0xD3 historical backfill).',
    technicalArchitecture: [
      'Patient app: Flutter/Dart (aima_cgm) — home dashboard, sensor management, history, reports, alerts/rules, Family Circle, wellness (meals/water/activity), profile and settings; local encrypted storage and offline sync queue.',
      'CGM SDK: BLE scan/pair/activate, QR parameter parse (sendSn, deviceName, receiveSn, slope, intercept, l3–l5, g3–g5), FFF0 glucose service, warm-up tracking, live reception, historical recovery, background collection, auto-reconnect.',
      'Sensor lifecycle: QR — BLE connect — activate — server-controlled 120-minute warm-up — active monitoring — expire/replace; sensor_sessions (warming_up / active / ended) so reopen/reconnect does not restart warm-up incorrectly.',
      'Backend: Node.js/Express — Auth, Profile, Devices, Sensors, SensorSessions, Glucose, Family, alerts/rules, Wellness, notification-endpoints, admin, home/dashboard, hubs/glucose, health; activate/session/ready sensor endpoints.',
      'Data: MySQL entities for Users, Profiles, CGMDevices, Sensors, Sensor Sessions, GlucoseMeasurements, DailyGlucoseSummaries, Alerts/Rules, Family Links, Wellness Records/Reminders, Notification Endpoints.',
      'Realtime & push: Socket.IO broadcasts to patient app, Family Circle, and web portal; Firebase Cloud Messaging for glucose alerts, sensor events, and wellness reminders.',
      'Web portal: React.js + Vite — dashboard, users, sensors, devices, live monitor, analytics, logs, settings, plus patient history/alerts/wellness/family views.',
      'Security & scale: JWT + refresh, Helmet, HSTS/HTTPS, CORS, HPP, rate limiting, payload guards, overload protection; K6 stress tests; home API aggregation with ~2-minute TTL and in-flight dedupe for low-RAM Android targets.',
      'Legacy note: Prior CGM.PatientApp (.NET MAUI) and CGM.Api (ASP.NET Core / SignalR / SQL Server) are inactive — current source of truth is Flutter + Node.js + MySQL + Socket.IO.'
    ],
    keyFeatures: [
      {
        title: 'Real-time glucose dashboard',
        description:
          'Latest reading, trends, sensor status (e.g. days remaining), and daily wellness summaries from an aggregated home dashboard API.'
      },
      {
        title: 'BLE sensor integration & QR onboarding',
        description:
          'Scan sensor QR, pair over BLE, activate session, track warm-up, receive live glucose, recover history, and reconnect with progressive retries and single-flight protection.'
      },
      {
        title: 'Server-managed sensor lifecycle',
        description:
          '120-minute warm-up and ~14-day sensor life stored in sensor_sessions so app restarts and Bluetooth reconnects preserve session state.'
      },
      {
        title: 'Glucose sync & offline queue',
        description:
          'Validate readings locally, queue when offline, bulk upload with duplicate/sequence protection, then broadcast authorized updates over Socket.IO.'
      },
      {
        title: 'History, reports & PDF',
        description:
          'Daily/date-filtered history, charts, averages, hourly and daily summaries, statistics, and shareable/PDF report paths (clinical validation still required).'
      },
      {
        title: 'Family Circle',
        description:
          'Invitation codes, authorized linking, shared glucose, realtime updates, family notifications, and removable connections for caregivers.'
      },
      {
        title: 'Alerts & notifications',
        description:
          'Configurable high/low thresholds, alert history, patient and family FCM notifications, sensor events, and wellness reminders.'
      },
      {
        title: 'Wellness management',
        description:
          'Meal, water, and activity tracking with reminder preferences and timezone-aware scheduling alongside glucose history.'
      },
      {
        title: 'React administration portal',
        description:
          'Platform dashboard, users, sensors, devices, live monitor, analytics, logs, and settings on the same MySQL-backed APIs.'
      },
      {
        title: 'Performance for constrained devices',
        description:
          'Target support for ~2 GB Android phones via fewer API calls, local caching, leaner charts/image cache, and limited in-memory glucose history.'
      }
    ],
    challengesAndDecisions: [
      {
        challenge: 'Bluetooth drops and background limits interrupt continuous glucose collection.',
        decision:
          'Hardened reconnection with Android connected-device foreground service, iOS bluetooth-central + state restoration, progressive retry, identity restore, notification re-subscribe, and 0xD3 historical backfill when available.'
      },
      {
        challenge: 'Reopening the app or reconnecting BLE incorrectly restarted warm-up.',
        decision:
          'Moved session state (started_at, warmup_ends_at, status) to the server so warm-up remains authoritative across reconnects.'
      },
      {
        challenge: 'Home screen hammered multiple APIs on low-memory phones.',
        decision:
          'Introduced GET /api/home/dashboard aggregation with HomeRepository TTL cache and in-flight request deduplication.'
      },
      {
        challenge: 'Patients need caregivers to see glucose without sharing the primary login.',
        decision:
          'Built Family Circle with invitation linking, permissioned Socket.IO updates, and FCM alerts for authorized contacts.'
      },
      {
        challenge: 'Legacy .NET stack diverged from the active product.',
        decision:
          'Standardized on Flutter patient app, Node.js/Express, MySQL, and Socket.IO; treat MAUI/ASP.NET repositories as legacy only.'
      }
    ],
    outcome:
      'Circle CGM is an active IoT healthcare platform combining wearable BLE sensors with a Flutter patient app, Node.js/MySQL backend, Socket.IO realtime, Family Circle sharing, wellness tracking, and a React admin portal. Physical sensor end-to-end reliability and clinical validation remain verification items.',
    lessonsOrImprovements:
      'Pending focus: full BLE lifecycle testing on real devices, Family Circle E2E, report/PDF acceptance, 2 GB device performance validation, and medical/regulatory review before clinical reliance.',
    visualType: 'clean-mobile',
    mockMetrics: [
      { label: 'Mobile', value: 'Flutter — BLE SDK' },
      { label: 'Backend', value: 'Node.js — MySQL' },
      { label: 'Realtime', value: 'Socket.IO — FCM' }
    ],
    highlights: [
      'Flutter + BLE CGM SDK',
      'Sensor warm-up & sync',
      'Family Circle sharing',
      'React admin portal'
    ]
  },
  {
    id: 'ems-employee-management',
    slug: 'ems-employee-management',
    number: '01',
    title: 'EMS — Employee Management System',
    client: 'Enterprise client',
    tagline:
      'Web and mobile employee management platform for workforce overview, attendance, leave requests, departments, reporting, and employee self-service.',
    imageUrl: '/projects/ems.png',
    thumbnailUrl: '/projects/ems.png',
    category: 'Employee Management · Web + Mobile',
    filterCategory: 'enterprise',
    portfolioKind: 'client',
    year: '2024 — 2025',
    role: 'Full-stack HR and workforce platform engineering',
    services: [
      'Employee directory & overview',
      'Attendance tracking',
      'Leave request workflows',
      'Department & reporting views',
      'Mobile employee self-service'
    ],
    technologies: [
      'React',
      'React Native',
      'Expo',
      'Node.js',
      'Express',
      'SQL Server'
    ],
    clientProblem:
      'HR and managers tracked headcount, daily attendance, and leave approvals across spreadsheets and chat threads. Employees needed a simple mobile path to check in, request leave, view salary slips, and manage their profile without chasing the office for every update.',
    usersAndContext:
      'HR admins and managers on the web dashboard for employee overview, attendance trends, department breakdown, leave approvals, and reports; employees on mobile self-service for check-in, leave requests, salary slips, profile, and upcoming leave.',
    developmentApproach:
      'Built EMS as a React web administration console plus a React Native/Expo mobile self-service app on a Node.js/Express API and SQL Server — centering attendance, leave workflows, departments, and workforce reporting in one permission-aware system.',
    technicalArchitecture: [
      'Web: React dashboard with employee overview KPIs, attendance trend charts, department breakdown, leave request queue, and modules for Employees, Attendance, Leave Requests, Departments, Reports, and Settings.',
      "Mobile: React Native/Expo self-service for today's attendance status, leave request, salary slip, profile, and upcoming leave.",
      'API: Node.js/Express REST services for employees, attendance check-in, leave submit/approve, departments, and reporting aggregates.',
      'Data: SQL Server stores employee records, attendance events, leave requests/status, department assignments, and report snapshots.',
      'Access: Role-based views so managers approve leave and review workforce metrics while employees only see their own self-service actions.'
    ],
    keyFeatures: [
      {
        title: 'Employee overview dashboard',
        description:
          'Total employees, present today, on leave, and pending requests — plus attendance trends and department breakdown for quick workforce visibility.'
      },
      {
        title: 'Employee directory',
        description:
          'Maintain employee records and departmental assignments from the admin console.'
      },
      {
        title: 'Attendance tracking',
        description:
          'Record and review daily attendance, including mobile check-in status for employees in the field or office.'
      },
      {
        title: 'Leave request workflows',
        description:
          'Employees submit leave; managers review period, type (annual, sick, personal), and approve or keep pending — with recent requests listed on the dashboard.'
      },
      {
        title: 'Departments & reports',
        description:
          'Department distribution views and workforce reports for HR and leadership.'
      },
      {
        title: 'Mobile self-service',
        description:
          "Employees check today's attendance, request leave, open salary slips, update profile, and see upcoming leave without admin intervention."
      }
    ],
    challengesAndDecisions: [
      {
        challenge: 'Managers need a single workforce snapshot without opening every HR spreadsheet.',
        decision:
          'Centered the web experience on an Employee Overview with KPIs, attendance trends, department mix, and a live leave queue.'
      },
      {
        challenge: 'Employees expect self-service on their phones for routine HR tasks.',
        decision:
          'Shipped a dedicated mobile self-service flow for check-in, leave, salary slip, and profile alongside the admin web console.'
      },
      {
        challenge: 'Leave approvals must stay visible and actionable for HR.',
        decision:
          'Kept leave status (approved/pending) and request details (employee, department, period, type) in a dashboard table with clear workflow states.'
      }
    ],
    outcome:
      'EMS delivers a web and mobile Employee Management System for workforce overview, attendance, leave workflows, departments, reporting, and employee self-service — reducing manual HR back-and-forth.',
    lessonsOrImprovements:
      'Useful next steps include richer shift rules, automated leave balance policies, and exportable payroll attendance packs.',
    visualType: 'full-interface',
    mockMetrics: [
      { label: 'Platforms', value: 'Web + Mobile' },
      { label: 'Focus', value: 'Attendance · Leave' },
      { label: 'Users', value: 'HR · Employees' }
    ],
    highlights: [
      'Employee overview dashboard',
      'Attendance & leave workflows',
      'Mobile self-service',
      'Departments & reports'
    ]
  },
  {
    id: 'service-manager-system',
    slug: 'service-manager-system',
    number: '02',
    title: 'Service Manager System',
    client: 'Enterprise client',
    tagline:
      "Mobile field service app for today's visit plan, service tickets, equipment QR scan, on-site progress timeline, and visit completion.",
    imageUrl: '/projects/service-manager.png',
    thumbnailUrl: '/projects/service-manager.png',
    category: 'Field Service · Mobile',
    filterCategory: 'mobile',
    portfolioKind: 'client',
    year: '2023 — 2025',
    role: 'Mobile field service engineering',
    services: [
      'Daily field plan & visit lists',
      'Service ticket lifecycle',
      'Equipment QR scanning',
      'On-site progress tracking',
      'Visit completion workflows'
    ],
    technologies: [
      'React Native',
      'Expo',
      'TypeScript',
      'Node.js',
      'Vision Camera'
    ],
    clientProblem:
      'Field technicians managed analyzer inspections, calibrations, and routine service visits with fragmented schedules and unclear ticket status. They needed a mobile home for assigned/completed/pending work, ticket timelines, equipment QR validation, and a clear complete-visit action.',
    usersAndContext:
      "Service managers and field technicians using Android/iOS for today's field plan, service visit lists, ticket detail (reported → assigned → on site), equipment QR scan, and visit completion.",
    developmentApproach:
      "Built Service Manager System as a React Native/Expo TypeScript app with a Node.js API — focused on today's field plan counters, service visit cards, ticket timelines, Vision Camera QR scanning, and complete-visit actions.",
    technicalArchitecture: [
      "Mobile: React Native + Expo with Home, Visits, Scan, and Profile navigation; today's field plan summary (assigned, completed, pending) and service visit list with status tags.",
      'Tickets: Service ticket detail with equipment, location, and timeline stages (Reported, Assigned, On Site) culminating in Complete Visit.',
      'QR: Vision Camera scan flow to validate equipment before or during a visit.',
      'API: Node.js services for visit assignment, ticket status updates, and equipment lookup.',
      'Delivery: Android and iOS builds for technicians working on-site at customer labs and facilities.'
    ],
    keyFeatures: [
      {
        title: "Today's field plan",
        description:
          "At-a-glance assigned, completed, and pending counts so technicians know the day's workload immediately."
      },
      {
        title: 'Service visits list',
        description:
          'Scheduled visits with location, time window, and status (In Progress, Pending, Assigned) plus view-all navigation.'
      },
      {
        title: 'Service ticket detail',
        description:
          'Ticket ID, equipment, customer location, and a clear Reported ? Assigned ? On Site timeline.'
      },
      {
        title: 'Scan equipment QR',
        description:
          'Validate the correct analyzer or device on site before completing the visit.'
      },
      {
        title: 'Complete visit',
        description:
          'Primary action to finish the service visit once on-site work and equipment checks are done.'
      }
    ],
    challengesAndDecisions: [
      {
        challenge: 'Technicians lose time switching between schedules, tickets, and equipment IDs.',
        decision:
          'Unified Home (field plan + visits), ticket detail, and Scan in one mobile flow with a single Complete Visit action.'
      },
      {
        challenge: 'Wrong equipment at a site wastes a visit.',
        decision:
          'Added an explicit Scan Equipment QR step on the ticket screen before completion.'
      },
      {
        challenge: 'Managers and techs need shared status language.',
        decision:
          'Standardized visit and ticket statuses (Assigned, Pending, In Progress) with a visible on-site timeline.'
      }
    ],
    outcome:
      'Service Manager System gives field technicians a focused mobile app for daily visit plans, service tickets, equipment QR validation, and visit completion — improving on-site clarity and follow-through.',
    lessonsOrImprovements:
      'Useful next steps include offline visit queues, richer parts/consumables capture, and manager dispatch dashboards.',
    visualType: 'mobile-dual',
    mockMetrics: [
      { label: 'Platforms', value: 'Android · iOS' },
      { label: 'Focus', value: 'Visits · Tickets' },
      { label: 'Field ops', value: 'QR · Complete visit' }
    ],
    highlights: [
      "Today's field plan",
      'Service tickets & timeline',
      'Equipment QR scan',
      'Complete visit workflow'
    ]
  },
  {
    id: 'warehouse-grn-automation',
    slug: 'warehouse-grn-automation',
    number: '03',
    title: 'WMS — Warehouse Management System',
    client: 'Enterprise healthcare & diagnostics client',
    tagline:
      'Enterprise warehouse and inventory platform for multiple company environments: goods receipt/GRN, issues, transfers, purchasing, dispatch, expiry reporting, and SAP Business One sync via SQL Server and DI API proxy.',
    imageUrl: '/projects/warehouse.png',
    thumbnailUrl: '/projects/warehouse.png',
    category: 'Enterprise Warehouse & Inventory — SAP Business One',
    filterCategory: 'warehouse-sap',
    portfolioKind: 'client',
    year: '2024 — 2025',
    role: 'Full-stack WMS engineering — React, Node.js, SQL Server, SAP B1 DI API',
    services: [
      'Warehouse dashboard & inventory',
      'Goods receipt / GRN & goods issue',
      'Inventory transfer & dispatch',
      'Purchasing & shipment tracking',
      'Warehouse reporting & expiry',
      'SAP Business One integration'
    ],
    technologies: [
      'React',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'SQL Server',
      'SAP Business One',
      'DI API'
    ],
    clientProblem:
      'multiple company environments warehouse teams needed a centralized, user-friendly operational layer for receiving, stock movement, purchasing visibility, dispatch, and expiry/aging reporting — while staying synchronized with SAP Business One (separate SAP company databases) instead of re-keying every transaction in the ERP alone.',
    usersAndContext:
      'Warehouse staff and management across multiple company environments using a shared React web app with company selection (each company or all companies where supported). Company-sensitive screens include goods receipt/issue, transfer, delivery challan, GRN, shipment/dispatch tracking, and warehouse reports. Complements EMS (workforce) and PMS (production) as the warehouse-focused SAP-integrated application.',
    developmentApproach:
      'Built WMS as React.js + Vite + Tailwind on a Node.js/Express REST API against Microsoft SQL Server, reading ERP inventory/PO data from SAP company databases and posting applicable warehouse documents through a SAP DI API proxy (OIGN, OPDN, OIGE). Multi-company flows, WMS_Permissions / WMS_UserPermission access control, advanced warehouse reporting (batch/serial/non-tracked), and a simplified Room Alert iframe environmental monitor were developed as part of the operational platform.',
    technicalArchitecture: [
      'Frontend: React.js, Vite, Tailwind — warehouse dashboard, inventory, item master, GR/GI, transfers, receiving/GRN, purchase requests/PO tracking, shipment & dispatch, delivery challan, customer returns, reports, environmental monitoring, access control.',
      'Backend: Node.js/Express — SQL Server connectivity, company selection, inventory business logic, reporting filters/pagination, permission checks, DI API proxy communication; endpoints such as /api/inventory/goods-receipt, goods-issue, transfers, /api/receiving/grn.',
      'SAP path: Operational reports from ERP SQL (OITM, OPOR/POR1, etc.); transaction posting via DI API proxy to separate SAP company databases (including dedicated test company databases). Receipt docs OIGN vs OPDN treated as distinct business purposes.',
      'WMS persistence: WMS_InventoryTransferHeader / Lines for transfers; dispatch operational records; WMS_Permissions and WMS_UserPermission; proposed WMS_UserCompanyAccess for user-level company isolation.',
      'Inventory model: Warehouse-wise stock with batch-managed, serial-managed, and non-tracked items; expiry/shelf-life and aging reports critical for medical/diagnostic products.',
      'Reporting: Stock retail, on-hand by warehouse, item list, stock expiry, shelf life, inventory aging, slow/non-moving, stock-out, delivery challan/equipment, inventory transfer, PO tracking, zero-value GRN, serial-wise GRN, item-wise purchase/history; company-specific SAP DB selection and dynamic filters.',
      'Room Alert: Simplified scope — two embedded environmental dashboards via iframe and on-demand live readings; no stored sensor history, jobs, or excursion workflows.',
      'End-to-end flow: Purchase request — PO (SAP) — shipment tracking — goods receiving & GRN — inventory management — goods issue / transfer / dispatch — warehouse reports & analytics.'
    ],
    keyFeatures: [
      {
        title: 'Warehouse dashboard',
        description:
          'Central visibility into inventory items, available stock, pending POs, goods received, pending dispatches, expiring stock, transfers, and stock-outs.'
      },
      {
        title: 'Multi-company multiple company environments',
        description:
          'Shared application with company selector; company parameter drives SAP database and authorized operations for receipt, issue, transfer, GRN, dispatch, and reports.'
      },
      {
        title: 'Inventory management',
        description:
          'Item master, warehouse-wise availability, batch/serial/non-tracked handling, expiry and shelf-life reporting, and inventory movement visibility.'
      },
      {
        title: 'Goods Receipt & GRN',
        description:
          'Identify company/shipment, review PO/receipt info, record quantities, validate warehouse/items, submit via backend, and post through SAP DI API (OIGN / OPDN as applicable).'
      },
      {
        title: 'Goods Issue & Inventory Transfer',
        description:
          'Issue stock with company/item/warehouse quantities (OIGE); move stock between warehouses with header/line transfer records (WMS_InventoryTransferHeader/Lines).'
      },
      {
        title: 'Purchasing & shipment tracking',
        description:
          'Purchase requests through PO, supplier shipment tracking, and receiving into GRN — plus PO tracking, item-wise purchase, purchase history, zero-value GRN, and serial-wise GRN reports.'
      },
      {
        title: 'Dispatch & delivery challan',
        description:
          'Outgoing dispatch tracking, delivery challan, equipment/serial delivery records, and customer-related delivery information.'
      },
      {
        title: 'Expiry, aging & warehouse reports',
        description:
          'Stock expiry, remaining shelf life, aging bands, slow/non-moving and stock-out analysis, plus extensive inventory, purchase, and delivery reporting with period/warehouse filters.'
      },
      {
        title: 'Environmental monitoring (Room Alert)',
        description:
          'Embedded Room Alert temperature/room dashboards for warehouse environmental visibility without custom sensor storage or excursion workflows.'
      },
      {
        title: 'Access control',
        description:
          'Module permissions via WMS_Permissions / WMS_UserPermission, with proposed company-level authorization so single-company or multi-company managers see the right operations.'
      }
    ],
    challengesAndDecisions: [
      {
        challenge: 'One app must serve multiple company environments without mixing company ERP data.',
        decision:
          'Company selector plus backend-enforced company context for SAP reads/posts; planned user-level company access (WMS_UserCompanyAccess) after isolation review found gaps.'
      },
      {
        challenge: 'Medical/diagnostic inventory needs batch, serial, and non-tracked reporting correctly.',
        decision:
          'Report logic distinguishes tracking types; corrected serial inventory reporting for warehouse 06 and refined period/warehouse filters across purchase and stock reports.'
      },
      {
        challenge: 'Warehouse staff need usable workflows without living inside SAP screens.',
        decision:
          'Built React operational modules that read ERP SQL for visibility and post transactions through a DI API proxy, keeping SAP as system of record.'
      },
      {
        challenge: 'Receipt documents in SAP are not interchangeable.',
        decision:
          'Support applicable OIGN vs OPDN paths explicitly rather than treating all goods receipts as one document type.'
      },
      {
        challenge: 'Environmental monitoring scope risked over-engineering.',
        decision:
          'Simplified Room Alert to iframe dashboards and on-demand readings; disabled unused pressure-room entries instead of building sensor history/jobs/emails.'
      }
    ],
    outcome:
      'WMS is an enterprise warehouse management system for multiple company environments that centralizes inventory, GRN receiving, goods issues, stock transfers, purchasing/shipment tracking, dispatch, expiry reporting, and SAP Business One integration through React, Node.js, SQL Server, and DI API services — giving warehouse staff a customized operational platform on top of the ERP.',
    lessonsOrImprovements:
      'Confirm completion of company-level authorization, Room Alert embed rollout, transfer approval/SAP posting lifecycle, and customer-returns inspection workflows against the current repositories.',
    visualType: 'workflow-diagram',
    mockMetrics: [
      { label: 'Companies', value: 'Multi-company' },
      { label: 'ERP', value: 'SAP Business One' },
      { label: 'Focus', value: 'Warehouse — GRN — Dispatch' }
    ],
    highlights: [
      'SAP B1 DI API + SQL',
      'GRN — Issue — Transfer',
      'Multi-company inventory',
      'Expiry & warehouse reports'
    ]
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
    title: 'PMS — Production Management System',
    client: 'Enterprise manufacturing client',
    tagline:
      'SAP Business One–integrated manufacturing platform: production orders and lifecycle stages, demand forecasting, BOM/material planning, machine efficiency, and quantity-based production analytics.',
    imageUrl: '/projects/pms.png',
    thumbnailUrl: '/projects/pms.png',
    category: 'Enterprise Manufacturing — SAP Business One',
    filterCategory: 'warehouse-sap',
    portfolioKind: 'client',
    year: '2024 — 2025',
    role: 'Full-stack manufacturing systems engineering — React, Node.js, SQL Server, SAP B1',
    services: [
      'Production dashboard & orders',
      'Demand forecasting & planning',
      'BOM & raw material planning',
      'Machine efficiency analytics',
      'Issue/receipt from production',
      'SAP Business One integration'
    ],
    technologies: [
      'React',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'SQL Server',
      'SAP Business One'
    ],
    clientProblem:
      'Production, planning, and management teams needed centralized visibility into manufacturing orders, material readiness, machine utilization, and demand-driven recommendations — without waiting on month-end SAP exports or manually reconciling BOM, inventory, and purchase pipelines.',
    usersAndContext:
      'Production teams releasing and monitoring orders; planning teams balancing demand, stock, and purchasing; management reviewing dashboards, machine efficiency, and product-wise output. Complements WMS (warehouse) and EMS (workforce) as the manufacturing-focused SAP-integrated application.',
    developmentApproach:
      'Built PMS as a React.js + Vite + Tailwind web app on a Node.js/Express API against Microsoft SQL Server, reading SAP Business One manufacturing, inventory, sales, and purchasing data. Extended standard SAP production statuses (Planned/Released/Closed/Cancelled) with a derived ProductionLifecycleStage, and delivered quantity-based planning/forecasting separate from any financial cost views.',
    technicalArchitecture: [
      'Frontend: React, Vite, Tailwind — production dashboard, orders, planning, demand forecasting, BOM, raw material planning, PO pipeline, issue/receipt from production, machine efficiency, product-wise and cost analysis (cost kept separate from planning), finished goods, reports, access control, audit logging.',
      'Backend: Node.js/Express + SQL Server — paginated production orders with search/sort/filters, lifecycle calculation, machine-efficiency aggregation and drill-down (/api/machine-efficiency/machine-efficiency), planning and forecast queries.',
      'SAP data: OWOR/WOR1/WOR4 production orders; OITT/ITT1 BOM; OIGE/IGE1 issues (BaseType 202); OIGN/IGN1 receipts; OITM/OITW/OWHS inventory; ORSC/ORCJ resources; OPOR/POR1 purchasing; OINV/INV1 and ORIN/RIN1 for demand history.',
      'Lifecycle stages: Planned — Released — Issued for Production — Partially Completed — Production Completed — Awaiting Closure — Closed (plus Cancelled), derived from valid issue/receipt documents linked to the order.',
      'Planning math: weighted forecast F = 0.50·M1 + 0.30·M2 + 0.20·M3; Planning Demand = max(Forecast, Open Orders); recommended production from planning demand minus eligible available stock and confirmed incoming supply, with safety stock.',
      'Inventory metrics: Physical = OnHand; Available = OnHand — Committed; Incoming = OnOrder; Pending = OpenQty; Shortage = max(0, outstanding demand — allocatable supply).',
      'Access: Role/permission-based module access with centralized audit logging for restricted operational reporting.'
    ],
    keyFeatures: [
      {
        title: 'Production dashboard',
        description:
          'Overview of total/planned/released/completed orders, pending vs actual quantities, machine utilization, and material shortages.'
      },
      {
        title: 'Production order management',
        description:
          'SAP manufacturing orders with planned/completed/remaining quantities, warehouse, project, dates, SAP status, and derived lifecycle stage — with search, pagination, and multi-filters.'
      },
      {
        title: 'Advanced production lifecycle',
        description:
          'Meaningful stages beyond P/R/L/C: Issued for Production, Partially Completed, and Awaiting Closure based on linked issue and receipt documents.'
      },
      {
        title: 'Demand forecasting',
        description:
          'Quantity-based demand analysis (monthly sales, 3/6-month trends, open orders, peak month) with a weighted three-month forecast — no prices, revenue, or margins on the planning dashboard.'
      },
      {
        title: 'Intelligent production recommendations',
        description:
          'Planning demand from max(forecast, open orders), then recommended production quantity with shortage/urgency/stock-coverage categories — recommendations only, not automatic SAP order creation.'
      },
      {
        title: 'BOM & raw material planning',
        description:
          'BOM-driven component requirements (OITT/ITT1) with required vs available vs shortage views before release.'
      },
      {
        title: 'Purchase order pipeline',
        description:
          'Open purchase quantities from OPOR/POR1 feeding confirmed incoming supply into material readiness calculations.'
      },
      {
        title: 'Issue & receipt from production',
        description:
          'Track material issues and finished-goods receipts against production orders to measure progress and remaining quantity.'
      },
      {
        title: 'Machine efficiency',
        description:
          'Available vs used hours, utilization, output per hour, machine-wise summaries, and drill-down to machines and production orders.'
      },
      {
        title: 'Product-wise & cost analysis',
        description:
          'Planned vs actual output by product over time; separate cost/resource-efficiency views kept apart from the quantity-only planning dashboard.'
      }
    ],
    challengesAndDecisions: [
      {
        challenge: 'Four SAP statuses alone do not reflect real shop-floor progress.',
        decision:
          'Introduced ProductionLifecycleStage derived from Issue for Production and Receipt from Production documents while keeping native SAP status filters.'
      },
      {
        challenge: 'Planning must not confuse committed or on-order stock with free inventory.',
        decision:
          'Separated OnHand, Available (OnHand — Committed), Incoming (OnOrder), and OpenQty in shortage and recommendation math.'
      },
      {
        challenge: 'Production planning stakeholders need quantities, not financials.',
        decision:
          'Kept the demand/planning dashboard quantity-based and isolated cost analysis in separate views.'
      },
      {
        challenge: 'Forecasts alone can understate urgent customer demand.',
        decision:
          'Used Planning Demand = max(Forecast, Open Orders) before applying stock and incoming-supply offsets.'
      },
      {
        challenge: 'Heavy multi-source SAP joins for planning and machine efficiency.',
        decision:
          'Centralized aggregation in Node.js/SQL with paginated APIs and machine/order drill-downs instead of browser-side joins.'
      }
    ],
    outcome:
      'PMS is an enterprise production management system that turns SAP Business One manufacturing, inventory, sales, and purchasing data into actionable planning, order lifecycle monitoring, material readiness, machine utilization, and product-wise reporting — supporting better resource use and demand-driven manufacturing decisions.',
    lessonsOrImprovements:
      'Verify current lifecycle-field rollout, forecast formula calibration against live seasons, and whether PMS and related production repositories remain a single codebase or parallel systems.',
    visualType: 'analytics-board',
    mockMetrics: [
      { label: 'Focus', value: 'Production — Planning' },
      { label: 'ERP', value: 'SAP Business One' },
      { label: 'Analytics', value: 'Machines — Demand — BOM' }
    ],
    highlights: [
      'Production lifecycle stages',
      'Demand forecast & MRP',
      'Machine efficiency',
      'SAP B1 manufacturing'
    ]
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
      'Real estate digital platform: a public Next.js website plus an internal Property Sales & Installment Management System for ~140 plots, customers, collections, and outstanding balances.',
    imageUrl: '/projects/islamabad-prime-builders.png',
    thumbnailUrl: '/projects/islamabad-prime-builders.png',
    category: 'Real Estate ERP & Installment Management',
    filterCategory: 'enterprise',
    portfolioKind: 'client',
    year: '2025',
    role: 'Public website and internal operations platform engineering',
    services: [
      'Public real estate website',
      'Plot & customer management',
      'Sales & installment schedules',
      'Payment collection & ledgers',
      'Owner dashboard & reporting'
    ],
    technologies: [
      'Next.js',
      'React',
      'Node.js',
      'Express',
      'MongoDB',
      'MySQL',
      'Tailwind CSS'
    ],
    clientProblem:
      'Islamabad Prime Builders manages around 140 plots — nearly all sold — with customer and payment records kept in manual registers. Buyers pay monthly installments, sometimes partially, in advance, or late. Calculating outstanding balances and overdue payments by hand was slow and error-prone. The business needed a centralized digital system to replace registers and track collections accurately.',
    usersAndContext:
      'Two audiences: public visitors browsing projects, listings, and inquiry forms on the marketing site; and owners, admins, and accountants using the internal Property Sales & Installment Management System for plots, customers, sales, installments, payments, brokering, and financial reporting.',
    developmentApproach:
      'Tekmora built a dual-system platform. The public site is a Next.js marketing and listings experience (Tailwind CSS, Node.js, MongoDB) with project showcase, property search, inquiries, and Lenis smooth scrolling. The internal business system is a React + Node.js/Express operations platform on a relational MySQL schema for plots, customers, sales agreements, installment generation, flexible payment allocation, customer ledgers, broker commissions, and owner-level reporting — so historical data can be entered once and future collections managed digitally.',
    technicalArchitecture: [
      'Public website: Next.js frontend, Tailwind CSS, Node.js services, MongoDB — company profile, project showcase, listings/search, investment pages, inquiry forms, admin content, responsive layout, Lenis smooth scrolling.',
      'Internal operations app: React frontend with Node.js/Express REST API (mysql2) on MySQL — dashboard, plots, customers, sales/booking, installments, payments, ledgers, brokers, reports, users/ACL, settings.',
      'MySQL schema: users, blocks, plots, customers, sales, payment_plans, installments, payments, payment_allocations, settings, audit_logs — with payment_allocations so one payment can cover multiple installments and one installment can be paid across multiple transactions.',
      'Installment engine: compute total price from plot size — price per marla, apply down payment, generate monthly schedules (e.g. 5 Marla — Rs. 550,000 — Rs. 2,750,000 with Rs. 550,000 down and Rs. 25,000 — 88 months), then track paid / partial / pending / overdue.',
      'Payment workflow: select customer — enter received amount — auto-allocate — update installments and balance — generate receipt — supporting full, partial, missed, double, advance, outstanding, and full-settlement payments.',
      'Access control (proposed RBAC): Owner, Admin, Accountant, Viewer with permissions across dashboard, plots, customers, sales, payments, reports, users, and settings.',
      'Migration path: import plot inventory — register customers — link sales — enter agreements and opening balances — generate remaining schedules — verify against physical registers — collect digitally day to day.'
    ],
    keyFeatures: [
      {
        title: 'Public real estate website',
        description:
          'Company profile, project showcase, property listings and search, investment opportunities, inquiry forms, administrative content, and responsive desktop/mobile design with Lenis smooth scrolling.'
      },
      {
        title: 'Owner dashboard',
        description:
          'Operational overview of total/sold plots, customers, total sales, amount received, outstanding balance, monthly collection, overdue installments, trends, recent payments, upcoming dues, plot availability, and broker commissions — without opening every module.'
      },
      {
        title: 'Plot management',
        description:
          'Plot number, block, size (Marla), price per Marla, total price, assigned customer, sale date, and statuses: Available, Reserved, Booked, Sold.'
      },
      {
        title: 'Customer management & ledger',
        description:
          'Customer profiles with purchased plot, sale amount, down payment, monthly installment, amount paid, remaining balance, overdue items, next due date, and full transaction history.'
      },
      {
        title: 'Sales & booking',
        description:
          'Assign plots to customers, record agreements, sale prices, and down payments as the start of each payment plan.'
      },
      {
        title: 'Installment calculation engine',
        description:
          'Generate schedules from plot size, price per Marla, down payment, and monthly installment terms, then track paid, partial, pending, and overdue installments.'
      },
      {
        title: 'Flexible payment allocation',
        description:
          'Record payments and allocate against installments for full, partial, missed, double, advance, outstanding, and full-settlement scenarios with printable receipts.'
      },
      {
        title: 'Broker management',
        description:
          'Broker records, commissions, and commission payment tracking alongside sales.'
      },
      {
        title: 'Reports & exports',
        description:
          'Sales, daily/monthly collections, outstanding balances, overdue and upcoming installments, customer statements, plot inventory, broker commissions, plus PDF/Excel exports and payment receipts.'
      },
      {
        title: 'Users, ACL & settings',
        description:
          'Role-based access for Owner, Admin, Accountant, and Viewer, with business and payment configuration settings.'
      }
    ],
    challengesAndDecisions: [
      {
        challenge:
          '~140 mostly sold plots with years of register-based customer and payment history.',
        decision:
          'Designed a migration-first workflow: import inventory and customers, link sales, record opening balances, generate remaining installment schedules, then verify balances against physical registers before going live on digital collection.'
      },
      {
        challenge:
          'Customers do not always pay the exact monthly installment — partial, advance, double, or missed payments are common.',
        decision:
          'Introduced a payment_allocations model so one payment can cover multiple installments and one installment can be settled across multiple transactions, with automatic allocation and balance updates.'
      },
      {
        challenge:
          'Public marketing and internal finance have different data and UX needs.',
        decision:
          'Split into two systems: Next.js + MongoDB public website for listings and leads, and React + Express + MySQL internal ERP for sales, installments, collections, and reporting.'
      },
      {
        challenge:
          'Owners need a single view of received money, outstanding balances, overdue customers, and upcoming collection.',
        decision:
          'Centered the product on an owner dashboard and reporting suite covering collections, overdue installments, plot availability, and broker commissions.'
      }
    ],
    outcome:
      'Delivered a customized real estate ERP and installment management platform covering the property lifecycle — public marketing site plus internal modules for plots, customers, sales, installment generation, payment collection, outstanding balance monitoring, and financial reporting — so the owner can see how much has been received, what remains outstanding, who is overdue, and what collection is expected next.',
    lessonsOrImprovements:
      'Next priorities include completing historical data migration against register verification, hardening RBAC for production use, and tightening automated reminders for upcoming and overdue installments.',
    visualType: 'analytics-board',
    mockMetrics: [
      { label: 'Plots in scope', value: '~140' },
      { label: 'Public site', value: 'Next.js — MongoDB' },
      { label: 'Internal ERP', value: 'React — MySQL' }
    ],
    highlights: [
      'Public website + internal ERP',
      'Installment engine',
      'Flexible payment allocation',
      'Owner collections dashboard'
    ]
  }
];
