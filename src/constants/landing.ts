import {
  Activity,
  Bot,
  Cable,
  Camera,
  CloudSun,
  Gauge,
  MonitorCog,
  Share2,
  ShieldCheck,
  Store,
  Workflow,
  type LucideIcon,
} from 'lucide-react';

export type Feature = {
  title: string;
  text: string;
  detail: string;
  Icon: LucideIcon;
};

export type RoadmapItem = {
  phase: string;
  title: string;
  text: string;
  state: 'active' | 'passive';
  /** The text names the Raspberry Pi on purpose (see scripts/check-wording.mjs). */
  mentionsPi?: boolean;
};

export type BuildIdea = {
  title: string;
  text: string;
  worksOn: string;
  Icon: LucideIcon;
  /** The card names the Raspberry Pi on purpose (see scripts/check-wording.mjs). */
  mentionsPi?: boolean;
};

export type HowItWorksStep = {
  label: string;
  text: string;
  status: string;
  link?: { label: string; href: string };
};

export type PlatformId = 'pi' | 'mac' | 'windows';

export type CapabilityRow = {
  label: string;
  pi: boolean;
  mac: boolean;
  windows: boolean;
  /** The row names the Raspberry Pi on purpose (see scripts/check-wording.mjs). */
  mentionsPi?: boolean;
};

export const statusLabels = {
  available: 'Available',
  availableNow: 'Available now',
  inProgress: 'In progress',
  next: 'Next',
  comingSoon: 'Coming soon',
} as const;

const appRepo = 'https://github.com/edge-studio-technology/edge-studio';

export const externalLinks = {
  github: appRepo,
  docs: `${appRepo}/wiki`,
  issues: `${appRepo}/issues`,
  releases: `${appRepo}/releases`,
  installScript: `${appRepo}/blob/main/install.sh`,
  installGuides: `${appRepo}#installation-on-raspberry-pi`,
  installGuidePi: `${appRepo}#installation-on-raspberry-pi`,
  installGuideMac: `${appRepo}#installation-on-macos`,
  installGuideWindows: `${appRepo}#installation-on-windows`,
  verifiedInstall: `${appRepo}#verified-install-recommended`,
  capabilities: `${appRepo}/blob/main/docs/guides/supported-capabilities.md`,
  marketplace: 'https://market.edgestudio.technology/',
  // LEGACY (package 0 scaffold): removed at merge once package C stops using them.
  gettingStarted: `${appRepo}/wiki/Getting-Started`,
  starterProjects: `${appRepo}/wiki/Starter-Projects`,
} as const;

export const piInstallCommand =
  'curl -fsSL https://raw.githubusercontent.com/edge-studio-technology/edge-studio/main/install.sh | sudo bash';

export const landingCopy = {
  eyebrow: 'Local-first · runs on your own hardware',
  heroTitle: 'Build projects that can',
  heroAccent: 'prove what happened.',
  heroText:
    'Connect sensors, cameras, devices and web services. Edge Studio runs on your own Raspberry Pi, Mac or Windows PC and creates records of real-world data that anyone can check.',
  heroPlatforms: 'Raspberry Pi · Mac · Windows',
  downloadCta: 'Download',
  githubLink: 'View on GitHub',
  marketplaceLink: 'Marketplace',
  docsLink: 'Docs',

  downloadEyebrow: 'Download',
  downloadTitle: 'Get Edge Studio for the computer it will run on.',
  downloadText:
    'Three builds, all free and open source. Each keeps its data on that computer and only sends what you choose to connect.',
  downloadYourComputer: 'Your computer',
  downloadVersion: 'Version',
  downloadReleaseNotes: 'Release notes',
  capabilitiesTitle: 'What works where',
  capabilitiesText:
    'The desktop app offers everything that does not need Raspberry Pi hardware.',
  capabilitiesSource: 'Full capability guide',
  downloadLinks: {
    releases: 'All releases',
    installGuides: 'Install guides',
    source: 'Source code',
  },

  whyProofEyebrow: 'Why proof?',
  whyProofTitle:
    'Your devices already sense the world. Edge Studio helps them prove what happened.',
  whyProofText:
    'Weather stations, cameras, robots, energy monitors and home automation systems all produce useful data. Edge Studio helps that data carry proof with it.',

  buildIdeasEyebrow: 'Project ideas',
  buildIdeasTitle: 'Start with a project you already have.',
  buildIdeasText:
    'Proof is most useful when it is attached to something real. Pick a build that already creates data, then decide where a checkable record adds value.',
  buildIdeasWorksOn: 'Works on',
  buildIdeasMoreLabel: 'More ideas',

  howItWorksEyebrow: 'How Edge Studio works',
  howItWorksTitle:
    'Start with something you are already building, then add a proof layer.',

  featuresEyebrow: 'One local workbench',
  featuresTitle:
    'Connect, automate and prove real-world data — right at the edge.',
  dashboardTitle: 'Operate from one local dashboard',
  dashboardText:
    'See the health of the computer it runs on, your connected devices, workflow runs, proof records, the Minima node and the Integritas connection at a glance.',
  dashboardBullets: [
    'Manage devices, workflows, proofs, wallet and updates',
    'Review device reads and every workflow run',
    'Keep configuration and history on your own computer',
  ],

  poweredByEyebrow: 'Powered by Minima and Integritas',
  poweredByTitle:
    'Edge Studio brings the trust building blocks together on your own computer.',
  poweredByText:
    'Run a Minima node locally, manage wallet and node health, and use Integritas to create proof records for the files and workflow data you choose.',

  roadmapEyebrow: 'Roadmap',
  roadmapTitle: 'From verified device data to an edge builder economy.',
  roadmapText:
    'Edge Studio starts with verifiable device data, then expands toward places where builders can sell, share, combine and extend what they create.',

  closingTitle: 'Build the first proof-enabled projects.',
  closingText:
    'Download Edge Studio, connect a data source, create a verifiable record, and share it on the Data Marketplace.',
  closingPrimaryCta: 'Download Edge Studio',
  closingSecondaryCta: 'Browse the Marketplace',
  closingFeedbackText:
    'Open a GitHub issue, request a device guide, or tell us what module/data source you want next.',

  footerText: 'Edge Studio — build verifiable projects on your own hardware.',

  // LEGACY (package 0 scaffold): removed at merge once package C stops using them.
  heroSupport: '',
  installTitle: '',
  installText: '',
  installLink: '',
} as const;

export const platformCards = {
  pi: {
    name: 'Raspberry Pi',
    summary:
      'Full hardware support: camera, GPIO pins, I2C sensors and an SPI display.',
    how: 'Install with one command, then open Edge Studio from a browser on your network.',
    commandLabel: 'Install command',
    verifiedLink: 'Verified install: pin a release and check its checksum',
    requirementsLabel: 'Requirements',
    requirements:
      'Raspberry Pi OS or another Debian-based Linux, an internet connection and sudo. The installer sets up Docker if it is missing.',
    guideLink: 'Raspberry Pi install guide',
  },
  mac: {
    name: 'Mac',
    summary:
      'Everything that needs no Pi hardware, with its own Minima node. Runs in the menu bar.',
    appleSilicon: 'Apple Silicon',
    intel: 'Intel',
    whichMac:
      'Which Mac do I have? Apple menu → About This Mac. A chip named “Apple M…” is Apple Silicon; otherwise it is Intel.',
    firstLaunchLabel: 'First launch',
    firstLaunch:
      'Edge Studio is not yet signed by Apple. Try to open it once, then choose System Settings → Privacy & Security → Open Anyway.',
    update: 'To update, install the newer release over the old one.',
    guideLink: 'Mac install guide',
  },
  windows: {
    name: 'Windows',
    summary:
      'Everything that needs no Pi hardware, with its own Minima node. Runs in the tray and updates itself.',
    button: 'Download for Windows',
    requirements:
      'Windows 10 and 11, 64-bit. Installs for your user only, no admin rights needed.',
    signedLabel: 'Signed by Minima AG',
    smartScreen:
      'While a release is new, SmartScreen may show “Windows protected your PC”. Check that the publisher is Minima AG, then choose More info → Run anyway.',
    guideLink: 'Windows install guide',
  },
} as const;

export const capabilityRows: CapabilityRow[] = [
  {
    label: 'Raspberry Pi Camera',
    pi: true,
    mac: false,
    windows: false,
    mentionsPi: true,
  },
  {
    label: 'GPIO pins, buttons and motion sensors',
    pi: true,
    mac: false,
    windows: false,
  },
  {
    label: 'I2C sensors (temperature, humidity, light)',
    pi: true,
    mac: false,
    windows: false,
  },
  { label: 'SPI display', pi: true, mac: false, windows: false },
  {
    label: 'The computer’s own system data',
    pi: true,
    mac: true,
    windows: true,
  },
  {
    label: 'HTTP, webhook and MQTT devices, including ESP32 boards',
    pi: true,
    mac: true,
    windows: true,
  },
  { label: 'Workflows', pi: true, mac: true, windows: true },
  { label: 'Integritas proofs', pi: true, mac: true, windows: true },
  { label: 'Data Marketplace', pi: true, mac: true, windows: true },
  { label: 'Minima node and wallet', pi: true, mac: true, windows: true },
];

export const proofReasons = [
  {
    title: 'Where it came from',
    text: 'Link records back to the device or project that created them.',
  },
  {
    title: 'When it happened',
    text: 'Preserve a timestamped history of physical-world events.',
  },
  {
    title: 'Whether it changed',
    text: 'Make tampering or later edits visible instead of invisible.',
  },
] as const;

export const buildIdeas: BuildIdea[] = [
  {
    title: 'Verified weather station',
    text: 'Publish temperature, humidity and pressure readings with a checkable history.',
    worksOn:
      'Raspberry Pi with an I2C sensor, or any build with an ESP32 board over MQTT',
    Icon: CloudSun,
    mentionsPi: true,
  },
  {
    title: 'Verified camera log',
    text: 'Show when a photo or short video was captured, and that it has not changed since.',
    worksOn: 'Raspberry Pi with a Camera Module',
    Icon: Camera,
    mentionsPi: true,
  },
  {
    title: 'Verified machine log',
    text: 'Record the computer’s own CPU, disk, battery and network status on a schedule, with a proof for each reading.',
    worksOn: 'Raspberry Pi, Mac and Windows',
    Icon: MonitorCog,
    mentionsPi: true,
  },
  {
    title: 'Verified energy monitor',
    text: 'Turn readings from a meter, charger or inverter that speaks HTTP or MQTT into trusted usage data.',
    worksOn: 'Raspberry Pi, Mac and Windows',
    Icon: Gauge,
    mentionsPi: true,
  },
  {
    title: 'Machine passport',
    text: 'Give a machine its own operating and maintenance record from the events it sends.',
    worksOn: 'Raspberry Pi, Mac and Windows',
    Icon: Bot,
    mentionsPi: true,
  },
  {
    title: 'Motion and button log',
    text: 'Record every time a motion sensor or button fires, with the time it happened.',
    worksOn: 'Raspberry Pi with GPIO wiring',
    Icon: Activity,
    mentionsPi: true,
  },
];

export const moreBuildIdeas = [
  'MQTT sensor network',
  'Home automation workflow',
  'Robot event log',
  'Lab experiment record',
  'Greenhouse monitor',
] as const;

export const howItWorksSteps: HowItWorksStep[] = [
  {
    label: 'Connect',
    text: 'Connect the sensors, cameras, devices or web services you already use.',
    status: statusLabels.availableNow,
  },
  {
    label: 'Automate',
    text: 'Build local workflows that trigger on events or schedules, process data and control outputs.',
    status: statusLabels.availableNow,
  },
  {
    label: 'Prove',
    text: 'Create a verifiable record for selected files, readings, images, events or device state.',
    status: statusLabels.availableNow,
  },
  {
    label: 'Share',
    text: 'Publish proof-backed data on the Data Marketplace so others can trust the source.',
    status: statusLabels.availableNow,
    link: { label: 'Open the Marketplace', href: externalLinks.marketplace },
  },
];

export const features: Feature[] = [
  {
    title: 'Devices',
    text: 'Connect HTTP services, webhooks and MQTT on every build, plus GPIO, sensors and the camera on a Raspberry Pi.',
    Icon: Cable,
    detail:
      'Bring web services and physical devices into workflows as readable inputs, capture devices or controllable outputs.',
  },
  {
    title: 'Workflows',
    text: 'Build repeatable local workflows from triggers, data steps, logic and actions.',
    Icon: Workflow,
    detail:
      'Trigger workflows on schedules or events, process data, control outputs, create previews and attach proof stamping where it matters.',
  },
  {
    title: 'Proofs',
    text: 'Create proof records for selected files and workflow data, then verify or export them later.',
    Icon: ShieldCheck,
    detail:
      'Create an auditable link between edge data and a proof record you can check later.',
  },
  {
    title: 'Marketplace',
    text: 'Publish proof-backed data from Edge Studio to the Data Marketplace.',
    Icon: Store,
    detail:
      'Publish a dataset or a live stream from a verified source, and get paid in Minima when buyers purchase it.',
  },
  {
    title: 'Ledger',
    text: 'Run and monitor the Minima ledger, node, wallet, peers, and tokens on your own hardware.',
    Icon: Share2,
    detail:
      'Monitor the Minima ledger, node health, peers, and wallet activity from the same local interface as your edge workflows.',
  },
];

export const roadmap: RoadmapItem[] = [
  {
    phase: statusLabels.availableNow,
    title: 'Prove device data',
    text: 'Create trusted records from sensors, images, events and device state.',
    state: 'active',
  },
  {
    phase: statusLabels.availableNow,
    title: 'Desktop app for Mac and Windows',
    text: 'Run Edge Studio on a Mac or a Windows PC as a desktop app with its own Minima node.',
    state: 'active',
  },
  {
    phase: statusLabels.availableNow,
    title: 'Marketplace',
    text: 'Publish proof-backed datasets and live streams on the Data Marketplace, and get paid in Minima.',
    state: 'active',
  },
  {
    phase: statusLabels.inProgress,
    title: 'Better workflow building',
    text: 'Make building, editing, watching and diagnosing visual workflows more intuitive.',
    state: 'passive',
  },
  {
    phase: statusLabels.next,
    title: 'Guided starter projects',
    text: 'Add device guides, recipes and first workflows for common Raspberry Pi, MQTT, GPIO, camera and sensor setups.',
    state: 'passive',
    mentionsPi: true,
  },
  {
    phase: statusLabels.comingSoon,
    title: 'Data pools',
    text: 'Combine proof-backed data from multiple builders to increase usefulness and value.',
    state: 'passive',
  },
];
