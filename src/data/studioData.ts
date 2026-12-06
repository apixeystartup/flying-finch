export const STUDIO_IMAGES = {
  heroShowreel: '/src/assets/images/hero_showreel_1796525921532.jpg',
  serviceRotoAfter: '/src/assets/images/roto_keying_plate_1796525921938.jpg',
  serviceRotoBefore: '/src/assets/images/roto_keying_plate_1796525921938.jpg',
  servicePaintAfter: '/src/assets/images/paint_prep_plate_1796525922948.jpg',
  portfolio1: '/src/assets/images/portfolio_ember_1796525922706.jpg',
  portfolio2: '/src/assets/images/portfolio_last_watch_1796525924285.jpg',
  portfolio3: '/src/assets/images/portfolio_after_hours_1796525923207.jpg',
} as const;

export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  kicker: string;
  caption: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-showreel',
    image: STUDIO_IMAGES.heroShowreel,
    alt: 'Flying Finch cinematic visual effects hero frame',
    kicker: 'Visual Effects • CGI • Compositing',
    caption: 'Obsidian Canyon — 4K Master Composite',
  },
  {
    id: 'slide-ember',
    image: STUDIO_IMAGES.portfolio1,
    alt: 'Ember feature film volumetric fire and ash visual effects',
    kicker: 'Feature Film • Volumetric FX • Matchmove',
    caption: 'Ember — Pyro & Atmospheric Integration',
  },
  {
    id: 'slide-last-watch',
    image: STUDIO_IMAGES.portfolio2,
    alt: 'The Last Watch brutalist coastal fortress world building',
    kicker: 'World Building • USD Matte Extension',
    caption: 'The Last Watch — Coastal Fortress',
  },
  {
    id: 'slide-after-hours',
    image: STUDIO_IMAGES.portfolio3,
    alt: 'After Hours nocturnal street invisible visual effects',
    kicker: 'Paint & Prep • Invisible Compositing',
    caption: 'After Hours — Anamorphic Night Plate',
  },
];

export interface ServiceItem {
  id: string;
  title: string;
  ariaLabel: string;
  image: string;
  imageAlt: string;
  compareBeforeImage: string;
  compareAfterImage: string;
  beforeLabel: string;
  afterLabel: string;
  summary: string;
  deliverables: string[];
  turnaround: string;
  pipeline: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'roto-keying',
    title: 'Roto-Keying',
    ariaLabel: 'Service: Roto-keying',
    image: STUDIO_IMAGES.serviceRotoBefore,
    imageAlt: 'Rotoscoping and Roto-keying',
    compareBeforeImage: STUDIO_IMAGES.serviceRotoBefore,
    compareAfterImage: STUDIO_IMAGES.heroShowreel,
    beforeLabel: 'Raw Soundstage Plate',
    afterLabel: 'Final Environment Composite',
    summary:
      'Sub-pixel edge retention across motion blur, fine hair, glass refraction, and atmospheric haze for feature film and episodic plates.',
    deliverables: ['4K EXR Alpha Mattes', 'Despill & Edge Integration', 'Multi-Pass Channel Splits'],
    turnaround: '24–48h per sequence',
    pipeline: 'NukeX / Silhouette / Custom Neural Matte',
  },
  {
    id: 'paint-prep',
    title: 'Paint & Prep',
    ariaLabel: 'Service: Paint and prep',
    image: STUDIO_IMAGES.servicePaintAfter,
    imageAlt: 'Paint and prep cleanup',
    compareBeforeImage: STUDIO_IMAGES.serviceRotoBefore,
    compareAfterImage: STUDIO_IMAGES.servicePaintAfter,
    beforeLabel: 'On-Set Rig & Markers',
    afterLabel: 'Clean Architectural Plate',
    summary:
      'Invisible wire, rig, tracking marker, and crew cleanup preserving native film grain, lens breathing, and optical falloff.',
    deliverables: ['Wire & Rig Removal', 'Beauty & Set Cleanup', 'Matched Grain Plates'],
    turnaround: '24–72h per shot batch',
    pipeline: 'Nuke / Mocha Pro / Temporal Inpainting',
  },
  {
    id: 'camera-tracking',
    title: 'Camera-Tracking',
    ariaLabel: 'Service: Camera tracking',
    image: STUDIO_IMAGES.portfolio1,
    imageAlt: 'Matchmove and camera tracking',
    compareBeforeImage: STUDIO_IMAGES.portfolio1,
    compareAfterImage: STUDIO_IMAGES.heroShowreel,
    beforeLabel: 'Distorted Anamorphic Plate',
    afterLabel: 'Solved 3D Camera & Point Cloud',
    summary:
      'Sub-millimeter 3D camera solving, lens distortion grid calibration, and LiDAR geo-alignment for complex handheld and aerial shots.',
    deliverables: ['FBX / Alembic Camera Rigs', 'ST-Map Lens Grids', 'Proxy Scene Geometry'],
    turnaround: '12–36h per camera take',
    pipeline: '3DEqualizer / PFTrack / USD Scene Export',
  },
  {
    id: 'roto-animation',
    title: 'Roto-Animation',
    ariaLabel: 'Service: Roto-animation',
    image: STUDIO_IMAGES.portfolio2,
    imageAlt: 'Rotomation and roto-animation',
    compareBeforeImage: STUDIO_IMAGES.portfolio2,
    compareAfterImage: STUDIO_IMAGES.servicePaintAfter,
    beforeLabel: 'Live-Action Performance Plate',
    afterLabel: 'Matched CG Proxy Geometry',
    summary:
      'Frame-accurate skeletal and hard-surface object tracking allowing seamless shadow casting, cloth interaction, and volumetric relighting.',
    deliverables: ['Animated Character Proxies', 'Vehicle & Prop Matchmove', 'Contact Shadow Catchers'],
    turnaround: '48–72h per hero character',
    pipeline: 'Maya / Houdini / KeenTools',
  },
];

export type PortfolioCategory = 'Feature Film' | 'World Building' | 'Visual Effects';

export interface PortfolioProject {
  id: string;
  title: string;
  category: PortfolioCategory;
  year: string;
  client: string;
  shotsDelivered: string;
  resolution: string;
  image: string;
  imageAlt: string;
  featured: boolean;
  synopsis: string;
  breakdownNotes: string;
  disciplines: string[];
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'ember',
    title: 'Ember',
    category: 'Feature Film',
    year: '2025',
    client: 'Northlight Pictures',
    shotsDelivered: '142 Hero Shots',
    resolution: '4K Anamorphic EXR',
    image: STUDIO_IMAGES.portfolio1,
    imageAlt: 'Ember feature film VFX',
    featured: true,
    synopsis:
      'Full-sequence volumetric embers, atmospheric smoke extensions, and multi-plane set cleanup for a theatrical sci-fi drama.',
    breakdownNotes:
      'Combined custom Houdini pyro simulations with neural relighting passes to match practical tungsten firelight across 142 continuous plates.',
    disciplines: ['Compositing', 'Pyro FX', 'Camera-Tracking'],
  },
  {
    id: 'the-last-watch',
    title: 'The Last Watch',
    category: 'World Building',
    year: '2025',
    client: 'Meridian Studios',
    shotsDelivered: '88 Environment Plates',
    resolution: '6K VistaVision',
    image: STUDIO_IMAGES.portfolio2,
    imageAlt: 'The Last Watch world building',
    featured: true,
    synopsis:
      'Brutalist coastal fortress extensions, procedural weather systems, and deep-composited horizon replacement.',
    breakdownNotes:
      'Built modular USD cliffside and monolith assets projected onto LiDAR location scans with subtle optical haze.',
    disciplines: ['Matte Extension', 'USD Lookdev', 'Roto-Animation'],
  },
  {
    id: 'after-hours',
    title: 'After Hours',
    category: 'Visual Effects',
    year: '2024',
    client: 'Kino Collective',
    shotsDelivered: '64 Invisible VFX Shots',
    resolution: '4K Open Gate',
    image: STUDIO_IMAGES.portfolio3,
    imageAlt: 'After Hours visual effects',
    featured: true,
    synopsis:
      'Invisible nocturnal street cleanup, wet-down reflections, and subtle digital crowd multiplication in tight single-take steadicam corridors.',
    breakdownNotes:
      'Seamless paint & prep across 4-minute continuous takes with matched anamorphic halation and film grain.',
    disciplines: ['Paint & Prep', 'Roto-Keying', 'Beauty Cleanup'],
  },
  {
    id: 'glass-harbor',
    title: 'Glass Harbor',
    category: 'Feature Film',
    year: '2024',
    client: 'Aurelia Film Works',
    shotsDelivered: '56 Maritime Shots',
    resolution: '4K DCI',
    image: STUDIO_IMAGES.heroShowreel,
    imageAlt: 'Glass Harbor maritime compositing',
    featured: false,
    synopsis:
      'Storm-tossed ocean horizon extensions and practical miniature tank integration for an international thriller.',
    breakdownNotes:
      'Matched high-speed droplet refraction and overcast specular response between dry-for-wet plates and CG sea states.',
    disciplines: ['Water Sim', 'Roto-Keying', 'Compositing'],
  },
  {
    id: 'monolith-nine',
    title: 'Monolith Nine',
    category: 'World Building',
    year: '2024',
    client: 'Solstice Episodic',
    shotsDelivered: '110 Virtual Set Extensions',
    resolution: '4K ACEScg',
    image: STUDIO_IMAGES.servicePaintAfter,
    imageAlt: 'Monolith Nine architectural set extension',
    featured: false,
    synopsis:
      'Subterranean transit hub and monolithic concrete vault extensions anchored to practical stage foregrounds.',
    breakdownNotes:
      'Maintained strict ACEScg color parity from LED volume capture through final DI grading.',
    disciplines: ['Set Extension', 'Camera-Tracking', 'Paint & Prep'],
  },
  {
    id: 'pale-signal',
    title: 'Pale Signal',
    category: 'Visual Effects',
    year: '2025',
    client: 'Vesper Productions',
    shotsDelivered: '48 Optical FX Shots',
    resolution: '4K Anamorphic',
    image: STUDIO_IMAGES.serviceRotoAfter,
    imageAlt: 'Pale Signal optical effects frame',
    featured: false,
    synopsis:
      'Tactile optical screen replacements, refractive visor reflections, and clean silhouette rotomation.',
    breakdownNotes:
      'Hand-sculpted matte edges preserving subtle condensation and breath vapor in close-up helmet interiors.',
    disciplines: ['Roto-Keying', 'Roto-Animation', 'Screen Inserts'],
  },
];

export interface ShowreelChapter {
  id: string;
  timecode: string;
  startSeconds: number;
  endSeconds: number;
  title: string;
  discipline: string;
  image: string;
  caption: string;
}

export const SHOWREEL_DURATION_SECONDS = 102; // 01:42

export const SHOWREEL_CHAPTERS: ShowreelChapter[] = [
  {
    id: 'chapter-1',
    timecode: '00:00',
    startSeconds: 0,
    endSeconds: 26,
    title: 'Flying Finch — Master Opening Sequence',
    discipline: 'CGI & Atmospheric Compositing',
    image: STUDIO_IMAGES.heroShowreel,
    caption: '4K ACEScg master composite with procedural cloud volume and custom optical flares.',
  },
  {
    id: 'chapter-2',
    timecode: '00:26',
    startSeconds: 26,
    endSeconds: 54,
    title: 'Ember — Pyro & Volumetric Integration',
    discipline: 'Feature Film VFX',
    image: STUDIO_IMAGES.portfolio1,
    caption: '142 continuous theatrical plates blending practical tungsten lighting with Houdini pyro.',
  },
  {
    id: 'chapter-3',
    timecode: '00:54',
    startSeconds: 54,
    endSeconds: 78,
    title: 'The Last Watch — World Building',
    discipline: 'USD Matte Extension',
    image: STUDIO_IMAGES.portfolio2,
    caption: 'LiDAR-anchored architectural extensions and deep atmospheric depth compositing.',
  },
  {
    id: 'chapter-4',
    timecode: '01:18',
    startSeconds: 78,
    endSeconds: 102,
    title: 'Invisible Craft — Roto & Paint Breakdown',
    discipline: 'Roto-Keying & Cleanup',
    image: STUDIO_IMAGES.serviceRotoAfter,
    caption: 'Sub-pixel edge retention, wire removal, and matched optical film grain.',
  },
];
