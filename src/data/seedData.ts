import type { GalleryPhoto, JobOpening, ProjectItem, ServiceItem } from '../types';

// Realistic small-business photographs
export const IMAGES = {
  logo: '/assets/aistudio/Main_2x_eaabfb50.png',
  heroVeltriq: '/src/assets/images/tech_small_office_team_1798023508898.jpg',
  heroInfra: '/assets/aistudio/ChatGPT_Image_Dec_24__2026__03_17_25_PM_42f1f4ca.png',
  infraRoadWork: '/assets/aistudio/9b74ff4a6b639de709767e7db2a7ced6_41bc7bbc.jpg',
  techCampusErp: '/assets/aistudio/a9d0dba972db96ed36692097a64850d7_0c9d5d5e.jpg',
  techCloudNetwork: '/assets/aistudio/aaa5933e469a6b31483f7162e2a9d4dd_2b42d923.jpg',
  infraCommercialTower: '/assets/aistudio/be050df975961d78b080888108d9dd79_60f29ae6.jpg',
  infraMachinery: '/src/assets/images/infra_small_excavator_1798023507523.jpg',
} as const;

export interface ShowcaseMediaItem {
  id: string;
  title: string;
  category: 'Web & Cloud' | 'ERP & CRM' | 'AI & Automation' | 'Managed IT';
  caption: string;
  imageUrl: string;
}

// Verified user-provided ASJ Veltriq Technologies Pvt Ltd artwork
export const VELTRIQ_SHOWCASE_MEDIA: ShowcaseMediaItem[] = [
  {
    id: 'vt-web-design',
    title: 'Professional Website Designing',
    category: 'Web & Cloud',
    caption: 'Modern, responsive, fast, and SEO-friendly websites built for desktop, tablet, and mobile.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_2.45.44_PM__3__d7d3aa71.jpeg',
  },
  {
    id: 'vt-erp-software',
    title: 'ERP Software Suite',
    category: 'ERP & CRM',
    caption: 'Unified platform covering HR, finance, sales, inventory, production, and purchase workflows.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_2.45.44_PM__2__f136ceb3.jpeg',
  },
  {
    id: 'vt-crm-software',
    title: 'CRM Software',
    category: 'ERP & CRM',
    caption: 'Lead management, sales tracking, customer insights, and relationship workflows in one console.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_2.45.44_PM__1__bdc975ab.jpeg',
  },
  {
    id: 'vt-cloud-services',
    title: 'Cloud Technology Services',
    category: 'Web & Cloud',
    caption: 'Secure cloud adoption, connectivity, backup architecture, and scalable infrastructure modernization.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_2.45.44_PM_4aab4646.jpeg',
  },
  {
    id: 'vt-agentic-ai',
    title: 'Agentic AI Solutions',
    category: 'AI & Automation',
    caption: 'Structured autonomous workflows that plan, decide, automate, and execute multi-step operations.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_2.45.45_PM__1__f410fa79.jpeg',
  },
  {
    id: 'vt-voice-ai',
    title: 'Voice AI Agents',
    category: 'AI & Automation',
    caption: '24/7 conversational voice assistants for customer support, sales qualification, and bookings.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_2.45.45_PM__2__e23dcf7a.jpeg',
  },
  {
    id: 'vt-ai-automation',
    title: 'AI & Business Automation',
    category: 'AI & Automation',
    caption: 'Connected lead capture, data extraction, process automation, notifications, and live reporting.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_2.45.45_PM__3__32dcbb9c.jpeg',
  },
  {
    id: 'vt-ai-solutions-suite',
    title: 'Enterprise AI Solutions',
    category: 'AI & Automation',
    caption: 'AI agents, chatbots, knowledge assistants, multi-agent workflows, analytics, and low-code tools.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_2.45.45_PM_0056aef6.jpeg',
  },
  {
    id: 'vt-ai-business',
    title: 'AI Workflow Assistants',
    category: 'AI & Automation',
    caption: 'Turn repetitive manual business tasks into automated, measurable operations.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_2.45.43_PM_28cfc251.jpeg',
  },
  {
    id: 'vt-managed-it',
    title: 'Managed IT Services',
    category: 'Managed IT',
    caption: 'Cloud solutions, cybersecurity, infrastructure management, and round-the-clock monitoring.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_2.45.46_PM__1__0c209ea4.jpeg',
  },
  {
    id: 'vt-it-support',
    title: 'IT Support & Maintenance',
    category: 'Managed IT',
    caption: 'Dedicated 24/7 helpdesk, system health monitoring, proactive updates, and security care.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_2.45.46_PM_afa43ec1.jpeg',
  },
  {
    id: 'vt-datacenter-management',
    title: 'Datacenter Management',
    category: 'Managed IT',
    caption: 'Operations, VM & network storage, fiber cabling, redundancy, thermal care, and TIA 942 / ISO 9000 compliance.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-25_at_10.21.01_AM_6134e7ac.jpeg',
  },
  {
    id: 'vt-datacenter-maintenance',
    title: 'Data Center Maintenance',
    category: 'Managed IT',
    caption: 'Keep your infrastructure running 24/7 with proactive maintenance for optimal performance and security.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-25_at_10.21.04_AM_3d3d9773.jpeg',
  },
];

export interface InfraShowcaseItem {
  id: string;
  title: string;
  category: 'Bitumen & Asphalt' | 'Trimix & Concrete' | 'Site Development';
  caption: string;
  imageUrl: string;
}

// Verified user-provided ASJ Infraprojects artwork
export const INFRA_SHOWCASE_MEDIA: InfraShowcaseItem[] = [
  {
    id: 'infra-bitumen-heat',
    title: 'Bitumen Road Work — Heat. Pressure. Strength.',
    category: 'Bitumen & Asphalt',
    caption:
      'Heat-applied and pressure-compacted bituminous road surfacing engineered for long-lasting durability and maximum bond.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_3.29.19_PM__2__a12b6167.jpeg',
  },
  {
    id: 'infra-bitumen-layers',
    title: 'Bitumen Road Work — Engineered Multi-Layer Pavement',
    category: 'Bitumen & Asphalt',
    caption:
      'Precision-built road cross-sections combining foundation, base, and binder layers for dependable everyday traffic.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_3.29.20_PM_f870ed44.jpeg',
  },
  {
    id: 'infra-asphalt-paving',
    title: 'Asphalt & Bitumen Paving',
    category: 'Bitumen & Asphalt',
    caption:
      'Mechanized asphalt paver and roller execution built for smooth, reliable industrial and arterial road corridors.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_3.29.19_PM__1__2fa9d639.jpeg',
  },
  {
    id: 'infra-trimix-road',
    title: 'Trimix Road Work & Concrete Surfaces',
    category: 'Trimix & Concrete',
    caption:
      'Heavy-duty Trimix vacuum-dewatered concrete flooring and roads delivering level, durable industrial and residential finishes.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_3.29.19_PM_88df01ac.jpeg',
  },
  {
    id: 'infra-building-roads',
    title: 'Complete Road & Site Development Process',
    category: 'Site Development',
    caption:
      'End-to-end execution covering black soil removal, drainage line fitting, moram metal leveling and rolling, cement roads, and concrete flooring.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_3.29.18_PM_ca2fca81.jpeg',
  },
];

export const IMAGE_PRESETS = [
  { label: 'Veltriq Office Team', url: IMAGES.heroVeltriq, division: 'veltriq' as const },
  { label: 'Campus ERP Studio', url: IMAGES.techCampusErp, division: 'veltriq' as const },
  { label: 'IT Server Setup', url: IMAGES.techCloudNetwork, division: 'veltriq' as const },
  ...VELTRIQ_SHOWCASE_MEDIA.map((m) => ({
    label: `Veltriq: ${m.title}`,
    url: m.imageUrl,
    division: 'veltriq' as const,
  })),
  ...INFRA_SHOWCASE_MEDIA.map((m) => ({
    label: `Infra: ${m.title}`,
    url: m.imageUrl,
    division: 'infra' as const,
  })),
  { label: 'Excavation & Road Work', url: IMAGES.heroInfra, division: 'infra' as const },
  { label: 'Local Road Paving', url: IMAGES.infraRoadWork, division: 'infra' as const },
  { label: 'Steel Welding Workshop', url: IMAGES.infraCommercialTower, division: 'infra' as const },
  { label: 'Plot Excavation Work', url: IMAGES.infraMachinery, division: 'infra' as const },
];

export const SEED_SERVICES: ServiceItem[] = [
  // ASJ Veltriq Technologies Pvt Ltd (6 core offerings)
  {
    id: 'srv-veltriq-01',
    division: 'veltriq',
    order: 1,
    title: 'Website and Software Development',
    summary:
      'Clean, mobile-friendly websites, billing portals, and custom web apps built for local businesses, shops, and growing teams.',
    capabilities: [
      'Business websites & landing pages',
      'Custom web & billing software',
      'Mobile-responsive layouts',
      'Testing & ongoing updates',
    ],
    metricLabel: 'Built for desktop & mobile',
    status: 'active',
  },
  {
    id: 'srv-veltriq-02',
    division: 'veltriq',
    order: 2,
    title: 'School and College ERP Solutions',
    summary:
      'Simple school and college management software covering admissions, attendance, fee records, timetables, exams, and parent updates.',
    capabilities: [
      'Online admissions & fee tracking',
      'Student & staff attendance',
      'Exam marksheets & reports',
      'Library & transport records',
    ],
    metricLabel: 'Used by local schools & institutes',
    status: 'active',
  },
  {
    id: 'srv-veltriq-03',
    division: 'veltriq',
    order: 3,
    title: 'Cloud Computing and SaaS',
    summary:
      'Cloud setup, email and file backups, web hosting management, and easy-to-use online software tools without heavy server costs.',
    capabilities: [
      'Cloud hosting & domain setup',
      'Automated daily data backups',
      'Business email & shared drives',
      'Smooth app deployment',
    ],
    metricLabel: 'Practical, low-maintenance setup',
    status: 'active',
  },
  {
    id: 'srv-veltriq-04',
    division: 'veltriq',
    order: 4,
    title: 'IT Infrastructure and Networking',
    summary:
      'Office LAN wiring, reliable Wi-Fi coverage, router and firewall setup, CCTV networking, and basic server rack organization.',
    capabilities: [
      'Office LAN & fiber cabling',
      'Wi-Fi & router configuration',
      'Basic firewall & access setup',
      'CCTV & printer networking',
    ],
    metricLabel: 'Clean wiring for offices & schools',
    status: 'active',
  },
  {
    id: 'srv-veltriq-05',
    division: 'veltriq',
    order: 5,
    title: 'Data Analytics and Digital Transformation',
    summary:
      'Move away from paper registers and scattered Excel sheets with clear monthly dashboards, sales summaries, and automated reports.',
    capabilities: [
      'Simple sales & stock dashboards',
      'Spreadsheet-to-software migration',
      'Automated daily/monthly reports',
      'Easy visual charts & tracking',
    ],
    metricLabel: 'Clearer everyday business records',
    status: 'active',
  },
  {
    id: 'srv-veltriq-06',
    division: 'veltriq',
    order: 6,
    title: 'IT Consulting and Support',
    summary:
      'Friendly technical guidance, regular software maintenance, troubleshooting, and hands-on staff training whenever you need help.',
    capabilities: [
      'Software & hardware advice',
      'Call & WhatsApp tech support',
      'System updates & security checks',
      'Staff onboarding & training',
    ],
    metricLabel: 'Direct support when you call',
    status: 'active',
  },
  {
    id: 'srv-veltriq-07',
    division: 'veltriq',
    order: 7,
    title: 'Datacenter Management & Maintenance',
    summary:
      'Keep your server rooms and IT infrastructure running 24/7 with structured cabling, proactive hardware care, thermal and power oversight, and security compliance.',
    capabilities: [
      'VM & network storage, fiber testing',
      'Patch panel setup & troubleshooting',
      'Redundancy, electrical & thermal care',
      'TIA 942, ISO 9000 & PII security',
    ],
    metricLabel: '24/7 proactive uptime & care',
    status: 'active',
  },
  // ASJ Infraprojects (4 core business activities)
  {
    id: 'srv-infra-01',
    division: 'infra',
    order: 1,
    title: 'Excavation and Earthworks',
    summary:
      'Soil excavation, plot leveling, foundation digging, trenching, and backfilling for homes, shops, warehouses, and small commercial sites.',
    capabilities: [
      'Plot & foundation excavation',
      'Utility & drainage trenching',
      'Soil leveling & rolling',
      'Earth loading & backfilling',
    ],
    metricLabel: 'Direct site supervision',
    status: 'active',
  },
  {
    id: 'srv-infra-02',
    division: 'infra',
    order: 2,
    title: 'Demolition Works',
    summary:
      'Safe breaking and dismantling of old buildings, walls, concrete floors, and sheds with proper debris loading and clean site handover.',
    capabilities: [
      'Old building & wall demolition',
      'Concrete & floor breaking',
      'Shed & steel dismantling',
      'Debris clearing & disposal',
    ],
    metricLabel: 'Safe & tidy site clearing',
    status: 'active',
  },
  {
    id: 'srv-infra-03',
    division: 'infra',
    order: 3,
    title: 'Road Works and Site Development',
    summary:
      'Black soil removal, moram metal leveling and rolling, drainage lines, bitumen and Trimix concrete roads, and everyday plot development.',
    capabilities: [
      'Bitumen & asphalt road work',
      'Trimix & cement concrete roads',
      'Moram leveling & compaction',
      'Drainage line fitting',
    ],
    metricLabel: 'Durable local & industrial roads',
    status: 'active',
  },
  {
    id: 'srv-infra-04',
    division: 'infra',
    order: 4,
    title: 'Fabrication and Welded Structures',
    summary:
      'Custom steel fabrication for sheds, gates, staircases, railings, frames, and welded structural repairs completed accurately on time.',
    capabilities: [
      'Shed frames & steel trusses',
      'Gates, grills & railings',
      'Arc & MIG welding works',
      'On-site fitting & painting',
    ],
    metricLabel: 'Workshop & on-site welding',
    status: 'active',
  },
];

export const SEED_PROJECTS: ProjectItem[] = [
  {
    id: 'proj-veltriq-01',
    division: 'veltriq',
    title: 'School & College ERP Setup',
    client: 'Local Education Trust',
    location: 'Pune, Maharashtra',
    category: 'School & College ERP',
    phase: 'completed',
    year: '2025',
    metric: '1,200+ student records moved online',
    summary:
      'Replaced manual paper registers with an easy web-based ERP for daily attendance, fee receipts, and exam marksheets.',
    imageUrl: IMAGES.techCampusErp,
    featured: true,
  },
  {
    id: 'proj-veltriq-02',
    division: 'veltriq',
    title: 'Office Cloud Backup & Network Setup',
    client: 'Regional Trading Office',
    location: 'Pune, Maharashtra',
    category: 'Cloud & Infrastructure',
    phase: 'ongoing',
    year: '2026',
    metric: 'Shared cloud backup across 3 branches',
    summary:
      'Setting up organized office Wi-Fi, wired LAN connections, and automated nightly cloud backups for daily accounting records.',
    imageUrl: IMAGES.techCloudNetwork,
    featured: true,
  },
  {
    id: 'proj-veltriq-03',
    division: 'veltriq',
    title: 'Billing & Inventory Dashboard',
    client: 'Local Hardware Distributor',
    location: 'Pune, Maharashtra',
    category: 'Data Analytics',
    phase: 'completed',
    year: '2024',
    metric: 'Faster weekly stock & sales tracking',
    summary:
      'Built a simple browser dashboard to track daily orders, pending payments, and stock levels in one place.',
    imageUrl: IMAGES.heroVeltriq,
    featured: false,
  },
  {
    id: 'proj-infra-01',
    division: 'infra',
    title: 'Approach Road Surfacing & Rolling',
    client: 'Local Industrial Plot Owners',
    location: 'Pune, Maharashtra',
    category: 'Road Work',
    phase: 'completed',
    year: '2025',
    metric: 'Bitumen road & side drain completed',
    summary:
      'Completed soil removal, moram metal base leveling, roller compaction, and hot-mix bitumen surfacing for an industrial unit approach road.',
    imageUrl: IMAGES.infraRoadWork,
    featured: true,
  },
  {
    id: 'proj-infra-02',
    division: 'infra',
    title: 'Workshop Shed & Steel Truss Fabrication',
    client: 'Shree Ganesh Traders',
    location: 'Pune, Maharashtra',
    category: 'Fabrication',
    phase: 'ongoing',
    year: '2026',
    metric: 'Custom welded frame & roofing shed',
    summary:
      'Fabricated steel I-beams, roof trusses, support columns, and welded sliding gates for a local storage godown.',
    imageUrl: IMAGES.infraCommercialTower,
    featured: true,
  },
  {
    id: 'proj-infra-03',
    division: 'infra',
    title: 'Commercial Plot Excavation & Leveling',
    client: 'Private Commercial Site',
    location: 'Pune, Maharashtra',
    category: 'Excavation',
    phase: 'completed',
    year: '2026',
    metric: 'Full plot cleared & leveled on time',
    summary:
      'Excavated foundation pits, cleared black soil and old debris with tipper loading, and prepared the site for construction.',
    imageUrl: IMAGES.infraMachinery,
    featured: false,
  },
];

export const SEED_JOBS: JobOpening[] = [
  {
    id: 'job-01',
    division: 'veltriq',
    title: 'Full-Stack Web Developer (React / Node)',
    department: 'Software Team',
    location: 'Pune, Maharashtra / Hybrid',
    workMode: 'Hybrid',
    experience: '1–4 years',
    summary:
      'Help build client websites, school ERP modules, and simple business dashboards using modern web tools.',
    status: 'open',
  },
  {
    id: 'job-02',
    division: 'veltriq',
    title: 'IT & Network Support Executive',
    department: 'IT Support',
    location: 'Pune, Maharashtra',
    workMode: 'On-site',
    experience: '1–3 years',
    summary:
      'Handle office Wi-Fi/LAN setups, software installation, basic troubleshooting, and day-to-day customer support.',
    status: 'open',
  },
  {
    id: 'job-03',
    division: 'infra',
    title: 'Site Supervisor — Excavation & Road Works',
    department: 'Site Work',
    location: 'Pune, Maharashtra',
    workMode: 'On-site',
    experience: '2–5 years',
    summary:
      'Coordinate daily digging, demolition clearing, road leveling, roller work, and worker safety on local sites.',
    status: 'open',
  },
  {
    id: 'job-04',
    division: 'infra',
    title: 'Site Billing & Office Coordinator',
    department: 'Accounts & Site Office',
    location: 'Pune, Maharashtra',
    workMode: 'On-site',
    experience: '1–4 years',
    summary:
      'Maintain daily work logs, prepare simple client quotations and bills, and track material and labor records.',
    status: 'open',
  },
  {
    id: 'job-05',
    division: 'group',
    title: 'Sales & Client Coordinator',
    department: 'Client Relations',
    location: 'Pune, Maharashtra',
    workMode: 'Hybrid',
    experience: '1–3 years',
    summary:
      'Follow up on incoming calls, WhatsApp enquiries, and quotations for both our IT services and site contracting work.',
    status: 'open',
  },
];

export const SEED_GALLERY: GalleryPhoto[] = [
  {
    id: 'gal-01',
    division: 'infra',
    title: 'Bitumen Road Paving Work',
    caption: 'Local two-lane approach road resurfacing and compaction.',
    location: 'Pune, Maharashtra',
    category: 'Road Work',
    imageUrl: IMAGES.infraRoadWork,
    year: '2025',
  },
  {
    id: 'gal-02',
    division: 'infra',
    title: 'Steel Shed & Welding Work',
    caption: 'Welding and fabrication of steel beam truss inside our workshop.',
    location: 'Pune, Maharashtra',
    category: 'Fabrication',
    imageUrl: IMAGES.infraCommercialTower,
    year: '2026',
  },
  {
    id: 'gal-03',
    division: 'infra',
    title: 'Plot Excavation & Soil Loading',
    caption: 'Excavator digging and loading soil onto tipper for site leveling.',
    location: 'Pune, Maharashtra',
    category: 'Excavation',
    imageUrl: IMAGES.infraMachinery,
    year: '2026',
  },
  {
    id: 'gal-04',
    division: 'veltriq',
    title: 'Campus ERP Rollout',
    caption: 'Web-based attendance and fee software setup for a local institute.',
    location: 'Pune, Maharashtra',
    category: 'Campus ERP',
    imageUrl: IMAGES.techCampusErp,
    year: '2025',
  },
  {
    id: 'gal-05',
    division: 'veltriq',
    title: 'Office Network & Rack Setup',
    caption: 'Organized server cabinet and wired office networking setup.',
    location: 'Pune, Maharashtra',
    category: 'IT Setup',
    imageUrl: IMAGES.techCloudNetwork,
    year: '2026',
  },
  {
    id: 'gal-06',
    division: 'veltriq',
    title: 'ASJ Veltriq Workspace',
    caption: 'Our small software development and support team office.',
    location: 'Pune, Maharashtra',
    category: 'Office',
    imageUrl: IMAGES.heroVeltriq,
    year: '2025',
  },
];

export const CORE_VALUES = [
  {
    index: '01',
    title: 'Honest Workmanship',
    description:
      'Whether laying a local bitumen road, welding a steel shed, or building a business website, we do the job properly with no shortcuts.',
  },
  {
    index: '02',
    title: 'Clear Rates & Timelines',
    description:
      'Simple estimates, straightforward billing, and honest delivery schedules so you always know what to expect.',
  },
  {
    index: '03',
    title: 'Safety & Reliability',
    description:
      'Proper protective gear and clean handover on every work site, plus dependable backups and support for our software clients.',
  },
  {
    index: '04',
    title: 'Direct Accountability',
    description:
      'You speak directly with the people doing the work—no call centers, no runaround, and quick follow-up when needed.',
  },
];

export const LEADERSHIP = [
  {
    initials: 'SJ',
    name: 'Sunil Jagtap',
    role: 'Founder — ASJ Group',
    tenure: 'Since 2021',
    bio: 'Started ASJ Infraprojects to handle honest local excavation, road, and fabrication jobs, and later expanded into technology under ASJ Group.',
  },
  {
    initials: 'AJ',
    name: 'Akshay Jagtap',
    role: 'Head - ASJ Group Legal Team',
    tenure: '',
    bio: 'Oversees legal affairs, agreements, compliance, and documentation across ASJ Group.',
  },
  {
    initials: 'AJ',
    name: 'Akash Jagtap',
    role: 'Operations Lead — ASJ Infraprojects',
    tenure: 'Site & Workshop Team',
    bio: 'Looks after daily site supervision, excavation, demolition clearing, road rolling, and welding workshop jobs.',
  },
];

export const JOURNEY_MILESTONES = [
  {
    year: '2021',
    title: 'Started ASJ Infraprojects',
    detail:
      'Began as a local contracting team taking up excavation, earthworks, and small demolition jobs around Pune, Maharashtra.',
  },
  {
    year: '2023',
    title: 'Expanded Into Road & Welding Work',
    detail:
      'Added road leveling, drainage fitting, bitumen/concrete paving, and custom steel fabrication and welded shed works.',
  },
  {
    year: '2026',
    title: 'Started ASJ Veltriq Technologies Pvt Ltd',
    detail:
      'Launched our technology arm to help local schools, colleges, and small businesses move online with websites, ERP, and software.',
  },
  {
    year: '2026',
    title: 'Brought Both Under ASJ Group',
    detail:
      'Organized both businesses under one simple parent name so clients can work directly with the right team.',
  },
  {
    year: '2026',
    title: 'Steady Local Growth',
    detail:
      'Completed road, site clearing, and fabrication works along with website, ERP, and IT support projects for repeat clients.',
  },
  {
    year: '2026',
    title: 'Serving Growing Businesses',
    detail:
      'Focused on honest pricing, reliable site work, and practical digital tools including AI automation and cloud software.',
  },
];

export const MACHINERY_FLEET = [
  { asset: 'Hydraulic Excavator (JCB / Poclain)', units: '2', deployment: 'Plot excavation, digging & trenching', status: 'Available' },
  { asset: 'Concrete & Rock Breaker Attachment', units: '1', deployment: 'Small demolition & floor breaking', status: 'Available' },
  { asset: 'Dumpers / Tippers', units: '3', deployment: 'Soil shifting & debris removal', status: 'Available' },
  { asset: 'Road Roller / Compactor', units: '1', deployment: 'Moram leveling & road rolling', status: 'Available' },
  { asset: 'Concrete Mixer & Vibrator', units: '2', deployment: 'Cement road & Trimix slab work', status: 'Available' },
  { asset: 'Arc & MIG Welding Machines', units: '4', deployment: 'Sheds, gates & steel fabrication', status: 'Available' },
  { asset: 'Gas Cutting & Grinder Kit', units: '3', deployment: 'Dismantling & metal finishing', status: 'Available' },
  { asset: 'Survey Leveling Tools', units: '2', deployment: 'Slope, drain & site alignment', status: 'Available' },
];

export const SAFETY_STANDARDS = [
  {
    code: 'Quality Check',
    title: 'Proper Material & Workmanship',
    detail: 'Correct soil compaction, proper moram and bitumen layers, and strong welded joints checked on every job.',
  },
  {
    code: 'Worker Safety',
    title: 'Protective Gear On Site',
    detail: 'Helmets, gloves, welding shields, and reflective jackets worn during excavation, demolition, and welding work.',
  },
  {
    code: 'Clean Handover',
    title: 'Neat Site Clearing',
    detail: 'We remove leftover debris, waste soil, and scrap steel so the site is ready for the next stage of work.',
  },
  {
    code: 'Honest Timeline',
    title: 'Direct Owner Supervision',
    detail: 'Small-team accountability means direct calls, clear rates, and regular progress updates until completion.',
  },
];

// Interactive preview datasets for Veltriq Technologies Software Dashboard Showcase
export const ERP_ATTENDANCE_DATA = [
  { month: 'Jan', attendance: 92.4, feeCollection: 84 },
  { month: 'Feb', attendance: 94.1, feeCollection: 89 },
  { month: 'Mar', attendance: 91.8, feeCollection: 93 },
  { month: 'Apr', attendance: 95.2, feeCollection: 78 },
  { month: 'May', attendance: 93.7, feeCollection: 86 },
  { month: 'Jun', attendance: 96.0, feeCollection: 95 },
];

export const CLOUD_LOAD_DATA = [
  { time: '04:00', latency: 28, throughput: 410 },
  { time: '08:00', latency: 34, throughput: 980 },
  { time: '12:00', latency: 41, throughput: 1520 },
  { time: '16:00', latency: 37, throughput: 1380 },
  { time: '20:00', latency: 31, throughput: 890 },
  { time: '24:00', latency: 26, throughput: 460 },
];

export const ANALYTICS_REVENUE_DATA = [
  { quarter: 'Q1', digital: 42, operations: 68 },
  { quarter: 'Q2', digital: 54, operations: 71 },
  { quarter: 'Q3', digital: 69, operations: 76 },
  { quarter: 'Q4', digital: 84, operations: 82 },
];
