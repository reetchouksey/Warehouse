/**
 * Centralized business-oriented copy and value propositions for CargoProof.
 */

export const BRAND = {
  name: 'CargoProof',
  subtitle: 'Warehouse Verification',
  repoUrl: '#capabilities',
  copyright: '© 2026 CargoProof.',
  prototypeNotice:
    'CargoProof provides automated warehouse activity monitoring and dispatch verification. Visual records empower supervisors to confirm stock movements and resolve disputes quickly.',
};

export const CONTACT_INFO = {
  team: 'Depot Onboarding & Support Team',
  phone: 'Available on Pilot Request',
  email: 'contact@cargoproof.in',
  supportEmail: 'support@cargoproof.in',
  address: 'Bhopal – Mandideep Industrial Corridor, Madhya Pradesh, India',
  hours: 'Mon – Sat, 8:00 AM – 8:00 PM IST',
  pilotTurnaround: 'On-site pilot setup within 24–48 hours across MP & central mandis',
};

export const NAV_LINKS = [
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Coverage', href: '#integrations' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
  { label: 'FAQ', href: '#faq' },
];

export const HERO_CONTENT = {
  eyebrow: 'AUTOMATED WAREHOUSE VERIFICATION',
  headlineLead: 'Know what crossed your warehouse bay.',
  headlineAccent: 'Prove it on your own site.',
  subheadline:
    'CargoProof turns existing warehouse camera feeds into verified gunny-bag counts, vehicle gate approvals, and load-volume checks—eliminating pilferage and dispatch disputes with zero monthly cloud fees.',
  primaryCta: 'Request site pilot',
  secondaryCta: 'See how it works',
  scopeLine:
    'Seamless integration with your existing security cameras and daily dispatch operations.',
};

export const WORKS_WITH = [
  { name: 'Existing Depot CCTV', note: 'No camera upgrades required' },
  { name: 'Gunny-Bag Counting', note: 'Inward & outward tallies' },
  { name: 'Vehicle Gate Control', note: 'Automated number plate log' },
  { name: 'Load Volume Audits', note: 'Fast truck capacity checks' },
  { name: 'Order Reconciliation', note: 'Match proof to manifests' },
  { name: 'Multi-Depot Control', note: 'Unified regional oversight' },
  { name: 'Supervisor Sign-Off', note: 'Human-verified daily stock' },
  { name: '12 Regional Languages', note: 'Built for floor teams' },
];

export const FOUNDER_NOTE = {
  eyebrow: 'Why We Built This',
  title: 'Cameras alone do not reconcile a wheat godown.',
  paragraphs: [
    'Most warehouse software assumes clean barcodes on every pallet or fast internet at all times. On an Indian wheat warehouse floor, neither holds: 50 kg gunny bags overlap on workers’ shoulders, lighting shifts through the day, and mandi internet frequently drops mid-dispatch.',
    'Real operations across grain depots taught us two practical rules: first, a clean counting lane paired with your existing CCTV beats costly hardware overhauls; second, automated counting should never finalize stock without a supervisor’s confirmation.',
    'So we built CargoProof around simple human verification. Every stock movement, truck load check, and gate entry is captured with clear visual evidence—staying provisional until your supervisor confirms the numbers.',
  ],
  signature: 'Depot Operations & Advisory Team · CargoProof',
  builtForTitle: 'Who CargoProof is built for',
  builtFor: [
    'Grain depots and mandi storage bays eliminating loading shrinkage',
    'Loading-bay supervisors reconciling sales orders against visual IN/OUT proof',
    'Multi-site warehouse owners managing regional godowns (Bhopal, Mandideep, Sehore, Raisen)',
    'Security gate teams verifying delivery trucks before raising the barrier',
  ],
  notForTitle: 'Who this is NOT for',
  notFor: [
    'Teams expecting unverified stock estimates from a single glance at a deep stack',
    'Secretive staff monitoring without clear worker visibility and consent',
    'Operations looking for passive CCTV recording without active dispatch reconciliation',
  ],
};

export const CAPABILITIES = [
  {
    id: 'boundary',
    number: '01',
    tag: 'Inward & Outward Counting',
    title: 'Accurate bag counting with duplicate protection',
    description:
      'Monitors a dedicated loading bay path to log every inward or outward gunny bag—ensuring active movements are recorded accurately while stationary stacks are never double-counted.',
    specs: [
      'Reliably distinguishes carried gunny bags from loading workers',
      'Prevents duplicate entries or accidental recounting of the same dispatch batch',
      'Exports visual proof clips and summary tallies for instant audit resolution',
    ],
  },
  {
    id: 'truck',
    number: '02',
    tag: 'Truck Load Audits',
    title: 'Fast truck-load volume estimates with zero delays',
    description:
      'Review loaded trucks directly at the bay to receive low, standard, and high bag capacity estimates—helping supervisors quickly spot shortages or over-loading without manual steps.',
    specs: [
      'Works cleanly from standard side or rear bay views without slowing crews down',
      'Highlights cargo load coverage clearly before trucks depart the bay',
      'Keeps stock registers strictly protected under final supervisor approval',
    ],
  },
  {
    id: 'anpr',
    number: '03',
    tag: 'Automated Gate Control',
    title: 'Evidence-backed gate & vehicle number verification',
    description:
      'Automatically logs approaching commercial vehicles and matches truck number plates against expected gate passes—giving security teams and depot managers fast entry control.',
    specs: [
      'Recognizes state and national commercial vehicle number plates cleanly',
      'Saves cropped entry and exit vehicle photos with every dispatch log',
      'Flags unreadable or unscheduled trucks for immediate supervisor review',
    ],
  },
  {
    id: 'face-checks',
    number: '04',
    tag: 'Authorized Crew Check-In',
    title: 'Consent-based shift verification with strict privacy',
    description:
      'Verify authorized loading crews and shift supervisors on-site with explicit consent—strengthening depot accountability while keeping worker data completely private on-premise.',
    specs: [
      'Quick on-site verification with zero unauthorized photo storage',
      'Supports verified crew lists per depot for trusted contractor oversight',
      'All staff records remain strictly private inside your own facility',
    ],
  },
];

export const CHANGELOG_ITEMS = [
  {
    date: '29 Sep 2026',
    area: 'Multi-Site Oversight',
    summary:
      'Added multi-warehouse directory, regional depot labels, combined cross-site alert center, and improved mobile display layouts.',
  },
  {
    date: '28 Sep 2026',
    area: 'Regional Languages',
    summary:
      'Added 12-language offline dashboard support and dedicated workflow views for Truck Loading, Inventory, Workers, and Security Gate.',
  },
  {
    date: '27 Sep 2026',
    area: 'Truck Capacity Checks',
    summary:
      'Added quick truck-load volume scenarios alongside automated bag and vehicle movement tracking.',
  },
  {
    date: 'Sep 2026',
    area: 'Gate Pass & Crew Verification',
    summary:
      'Introduced commercial vehicle gate verification and consent-based on-site worker check-ins.',
  },
];

export const PRICING_TIERS = [
  {
    name: 'Standard Depot Edition',
    badge: 'Single Facility',
    price: 'Free',
    cadence: 'single-warehouse deployment',
    description:
      'Run the complete movement verification and dispatch dashboard on your own depot computer using your existing cameras.',
    points: [
      'Full dashboard for bag tallies, vehicle gate logs, and dispatch reports',
      'Automated bag counting, truck capacity, and gate pass verification',
      'Printed bay-calibration guide & 12 regional language options',
      'Works with your own bay footage and supervisor sign-off',
    ],
    cta: 'See how it works',
    action: 'how-it-works',
  },
  {
    name: 'Enterprise Site Pilot',
    badge: 'Guided Rollout',
    price: 'Custom Scope',
    cadence: 'per warehouse / multi-site rollout',
    description:
      'Hands-on bay setup guidance, tailored accuracy tuning for your facility, and direct manifest reconciliation.',
    points: [
      'On-site camera angle audit & counting-lane lighting optimization',
      'Custom calibration for your specific bag types and fleet traffic',
      'Cross-warehouse alert center for regional management oversight',
      'Dedicated onboarding specialist & floor supervisor training in local languages',
    ],
    cta: 'Request site pilot',
    action: 'pilot',
    featured: true,
  },
];

export const DOCS_SECTIONS = [];

export const FAQS = [
  {
    q: 'How is this different from standard warehouse CCTV recording?',
    a: 'Standard CCTV only records passive video that managers have to manually inspect hours after a discrepancy occurs. CargoProof actively counts gunny bags as they cross your bay line, verifies gate vehicles, and links visual evidence straight to your daily dispatch manifests.',
  },
  {
    q: 'Is our warehouse footage or worker information uploaded to the internet?',
    a: 'No. Everything operates completely on-site inside your own warehouse with zero reliance on cloud servers. Your dispatch history, vehicle logs, and visual evidence stay 100% private under your ownership.',
  },
  {
    q: 'Why does CargoProof keep stock totals pending supervisor confirmation?',
    a: 'In real grain godowns, stacks overlap and loaders sometimes block camera views. Automated tallies give supervisors instant, objective counts—while keeping final balance updates strictly under human sign-off guarantees clean inventory books.',
  },
  {
    q: 'Do we need expensive new cameras or sensors to start a pilot?',
    a: 'No. CargoProof works with standard fixed security cameras already mounted over your loading bays and entry gates. With clear overhead lighting in your counting lane, you can start without costly equipment replacements.',
  },
  {
    q: 'How easily can our floor supervisors learn and use the system?',
    a: 'The interface is built specifically for warehouse floor teams and supports 12 regional languages. Supervisors can inspect tagged clips, verify gate entries, and approve dispatches within minutes.',
  },
];
