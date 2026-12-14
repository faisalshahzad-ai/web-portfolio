export type PageThemeKey =
  | 'home'
  | 'explore'
  | 'collections'
  | 'services'
  | 'about'
  | 'contact';

export interface NavItem {
  label: string;
  path: string;
  theme: PageThemeKey;
  summary: string;
  previewImage: string;
  subLinks?: { label: string; path: string; note: string }[];
}

export interface EditorialWork {
  id: string;
  title: string;
  category:
    | 'Creative Direction'
    | 'Digital Experiences'
    | 'Visual Identity'
    | 'Photography'
    | 'Commerce'
    | 'Lifestyle';
  year: string;
  location: string;
  summary: string;
  deliverable: string;
  image: string;
  objectPosition?: string;
  aspectClass: string;
  accentTone: string;
}

export interface ProductItem {
  id: string;
  title: string;
  collection:
    | 'Signature Objects'
    | 'Modern Living'
    | 'Studio Essentials'
    | 'Creative Editions'
    | 'Digital Collections'
    | 'Exclusive Selections';
  demoPrice: number;
  material: string;
  editionNote: string;
  description: string;
  dimensions: string;
  image: string;
  objectPosition?: string;
  toneSurface: string;
}

export interface ServiceOffering {
  number: string;
  id: string;
  title: string;
  duration: string;
  indicativeRange: string;
  headline: string;
  description: string;
  deliverables: string[];
  image: string;
  objectPosition?: string;
}

export interface StudioMilestone {
  year: string;
  chapter: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const AVENOR_IMAGES = {
  homeHero: '/src/assets/images/home_architectural_hero_1797264361498.jpg',
  exploreAtelier: '/src/assets/images/explore_visual_atelier_1797264360928.jpg',
  collectionsObjects: '/src/assets/images/collections_signature_objects_1797264361959.jpg',
  servicesStudio: '/src/assets/images/services_digital_craft_1797264361595.jpg',
  aboutMonograph: '/src/assets/images/about_brand_monograph_1797264361819.jpg',
  contactGallery: '/src/assets/images/contact_atelier_space_1797264363531.jpg',
} as const;

export const NAV_ITEMS: NavItem[] = [
  {
    label: 'Home',
    path: '/',
    theme: 'home',
    summary: 'Architectural introductions, selected disciplines, and flagship direction.',
    previewImage: AVENOR_IMAGES.homeHero,
  },
  {
    label: 'Explore',
    path: '/explore',
    theme: 'explore',
    summary: 'Curated visual research across identity, spatial stories, and photography.',
    previewImage: AVENOR_IMAGES.exploreAtelier,
    subLinks: [
      { label: 'Creative Direction', path: '/explore?category=Creative+Direction', note: 'Spatial & campaign systems' },
      { label: 'Digital Experiences', path: '/explore?category=Digital+Experiences', note: 'Interactive web craft' },
      { label: 'Visual Identity', path: '/explore?category=Visual+Identity', note: 'Typography & marks' },
      { label: 'Photography', path: '/explore?category=Photography', note: 'Editorial still life' },
    ],
  },
  {
    label: 'Collections',
    path: '/collections',
    theme: 'collections',
    summary: 'Limited objects, studio editions, and digital design systems.',
    previewImage: AVENOR_IMAGES.collectionsObjects,
    subLinks: [
      { label: 'Signature Objects', path: '/collections?collection=Signature+Objects', note: 'Alabaster, walnut & bronze' },
      { label: 'Modern Living', path: '/collections?collection=Modern+Living', note: 'Architectural home pieces' },
      { label: 'Creative Editions', path: '/collections?collection=Creative+Editions', note: 'Print monographs & studies' },
      { label: 'Digital Collections', path: '/collections?collection=Digital+Collections', note: 'Design tokens & motion kits' },
    ],
  },
  {
    label: 'Services',
    path: '/services',
    theme: 'services',
    summary: 'Strategy, identity, interactive web architecture, and commerce design.',
    previewImage: AVENOR_IMAGES.servicesStudio,
    subLinks: [
      { label: 'Creative Strategy', path: '/services#creative-strategy', note: 'Positioning & editorial voice' },
      { label: 'Brand Identity', path: '/services#brand-identity', note: 'Visual systems & wordmarks' },
      { label: 'Website Experiences', path: '/services#website-experiences', note: 'Motion & React craft' },
      { label: 'E-commerce Design', path: '/services#ecommerce-design', note: 'Flagship retail journeys' },
    ],
  },
  {
    label: 'About',
    path: '/about',
    theme: 'about',
    summary: 'Philosophy, studio process, and an international design perspective.',
    previewImage: AVENOR_IMAGES.aboutMonograph,
  },
  {
    label: 'Contact',
    path: '/contact',
    theme: 'contact',
    summary: 'Begin a private conversation, commission brief, or creative enquiry.',
    previewImage: AVENOR_IMAGES.contactGallery,
  },
];

export const HOME_STATS_DEMO = [
  {
    value: '06',
    label: 'Integrated Disciplines',
    note: 'Illustrative Studio Scope',
  },
  {
    value: '24',
    label: 'Editorial Prototypes',
    note: 'Illustrative Demo Archive',
  },
  {
    value: '14',
    label: 'International Timezones Served',
    note: 'Illustrative Studio Reach',
  },
  {
    value: '99.4%',
    label: 'Accessibility Contrast Target',
    note: 'Illustrative QA Benchmark',
  },
];

export const HOME_HIGHLIGHT_SLIDES = [
  {
    id: 'slide-salon',
    kicker: '01 · Spatial Identity',
    title: 'The Limestone Pavilion',
    subtitle: 'Architectural digital flagship crafted around quiet daylight pacing and tactile materials.',
    image: AVENOR_IMAGES.homeHero,
    objectPosition: 'center center',
    route: '/explore?category=Creative+Direction',
  },
  {
    id: 'slide-atelier',
    kicker: '02 · Visual Research',
    title: 'Monolith & Ceramic Study',
    subtitle: 'An ongoing visual index pairing documentary photography with structured editorial systems.',
    image: AVENOR_IMAGES.exploreAtelier,
    objectPosition: 'center center',
    route: '/explore?category=Photography',
  },
  {
    id: 'slide-objects',
    kicker: '03 · Tactile Commerce',
    title: 'Alabaster & Copper Series',
    subtitle: 'Curated object storytelling designed for unhurried inspection and material clarity.',
    image: AVENOR_IMAGES.collectionsObjects,
    objectPosition: 'center center',
    route: '/collections',
  },
  {
    id: 'slide-studio',
    kicker: '04 · Interactive Craft',
    title: 'Twilight Harbor Flagship',
    subtitle: 'Multi-page digital experience balancing midnight atmospheric restraint with crisp typography.',
    image: AVENOR_IMAGES.servicesStudio,
    objectPosition: 'center center',
    route: '/services',
  },
];

export const EXPLORE_CATEGORIES = [
  'All',
  'Creative Direction',
  'Digital Experiences',
  'Visual Identity',
  'Photography',
  'Commerce',
  'Lifestyle',
] as const;

export const EXPLORE_WORKS: EditorialWork[] = [
  {
    id: 'work-limestone-salon',
    title: 'Solstice Limestone Pavilion',
    category: 'Creative Direction',
    year: '2026',
    location: 'Zurich / Milan',
    summary: 'Spatial narrative and digital exhibition architecture shaped by warm natural stone and directional shadow.',
    deliverable: 'Art Direction · Digital Exhibition',
    image: AVENOR_IMAGES.homeHero,
    objectPosition: 'left center',
    aspectClass: 'aspect-[4/3]',
    accentTone: '#D8C8B7',
  },
  {
    id: 'work-northern-atelier',
    title: 'Northern Skylight Studies',
    category: 'Photography',
    year: '2026',
    location: 'Copenhagen',
    summary: 'Documentary studio monograph exploring hand-thrown stoneware forms under diffused northern daylight.',
    deliverable: 'Editorial Photography · Print Layout',
    image: AVENOR_IMAGES.exploreAtelier,
    objectPosition: 'center center',
    aspectClass: 'aspect-[3/4]',
    accentTone: '#A7B0A0',
  },
  {
    id: 'work-alabaster-series',
    title: 'Kanso Light & Timber',
    category: 'Commerce',
    year: '2026',
    location: 'Kyoto / Antwerp',
    summary: 'Direct-to-collector digital flagship celebrating brushed copper lighting and turned walnut vessels.',
    deliverable: 'E-commerce UX · Product Framing',
    image: AVENOR_IMAGES.collectionsObjects,
    objectPosition: 'center center',
    aspectClass: 'aspect-[4/3]',
    accentTone: '#D8C2A7',
  },
  {
    id: 'work-harbor-interface',
    title: 'Meridian Studio System',
    category: 'Digital Experiences',
    year: '2026',
    location: 'Amsterdam',
    summary: 'Responsive multi-page interactive architecture engineered with smooth scroll choreography and clean typographic rhythm.',
    deliverable: 'Motion Architecture · Frontend Engineering',
    image: AVENOR_IMAGES.servicesStudio,
    objectPosition: 'left center',
    aspectClass: 'aspect-[16/10]',
    accentTone: '#8299A5',
  },
  {
    id: 'work-mediterranean-archive',
    title: 'Courtyard Linen & Stone',
    category: 'Lifestyle',
    year: '2026',
    location: 'Mallorca',
    summary: 'Seasonal editorial journal blending Mediterranean courtyard textures with measured serif typography.',
    deliverable: 'Brand Storytelling · Editorial System',
    image: AVENOR_IMAGES.aboutMonograph,
    objectPosition: 'center center',
    aspectClass: 'aspect-[3/4]',
    accentTone: '#B59A68',
  },
  {
    id: 'work-obsidian-gallery',
    title: 'Obsidian Reception Identity',
    category: 'Visual Identity',
    year: '2026',
    location: 'Tokyo / Paris',
    summary: 'Monolithic black-stone identity language paired with warm champagne metallic accents and clean geometric marks.',
    deliverable: 'Identity System · Signage · Web',
    image: AVENOR_IMAGES.contactGallery,
    objectPosition: 'center center',
    aspectClass: 'aspect-[4/3]',
    accentTone: '#C5A982',
  },
];

export const COLLECTION_CATEGORIES = [
  'All',
  'Signature Objects',
  'Modern Living',
  'Studio Essentials',
  'Creative Editions',
  'Digital Collections',
  'Exclusive Selections',
] as const;

export const COLLECTION_PRODUCTS: ProductItem[] = [
  {
    id: 'prod-alabaster-lamp',
    title: 'Sola Alabaster & Copper Lamp',
    collection: 'Signature Objects',
    demoPrice: 129.0,
    material: 'Spanish alabaster · Brushed copper',
    editionNote: 'Illustrative Demo Price',
    description:
      'Architectural table luminaire milled from solid brushed copper fins cradling a softly glowing monolithic alabaster diffuser.',
    dimensions: '280 × 140 × 140 mm',
    image: AVENOR_IMAGES.collectionsObjects,
    objectPosition: '28% 45%',
    toneSurface: '#E9DAC6',
  },
  {
    id: 'prod-walnut-vessel',
    title: 'Noir Turned Walnut Vessel',
    collection: 'Modern Living',
    demoPrice: 89.0,
    material: 'Smoked American walnut · Beeswax finish',
    editionNote: 'Illustrative Demo Price',
    description:
      'Hand-turned timber bowl featuring a subtle stepped rim and deep matte grain intended for quiet tabletop compositions.',
    dimensions: '190 × 190 × 135 mm',
    image: AVENOR_IMAGES.collectionsObjects,
    objectPosition: '76% 62%',
    toneSurface: '#E3D1BA',
  },
  {
    id: 'prod-bronze-amphora',
    title: 'Cast Bronze Architectural Vessel',
    collection: 'Exclusive Selections',
    demoPrice: 185.0,
    material: 'Sand-cast patinated bronze',
    editionNote: 'Illustrative Demo Price',
    description:
      'Sculptural pedestal vessel with vertical architectural ribs and a hand-rubbed espresso bronze patina.',
    dimensions: '340 × 210 × 210 mm',
    image: AVENOR_IMAGES.homeHero,
    objectPosition: '30% 48%',
    toneSurface: '#DFCCB4',
  },
  {
    id: 'prod-design-monograph',
    title: 'AVENOR Monograph Vol. IV',
    collection: 'Creative Editions',
    demoPrice: 49.0,
    material: 'Linen hardcover · 240 uncoated pages',
    editionNote: 'Illustrative Demo Price',
    description:
      'Collected visual essays examining light, spatial proportion, editorial typography, and tactile digital interfaces.',
    dimensions: '240 × 310 × 24 mm',
    image: AVENOR_IMAGES.exploreAtelier,
    objectPosition: '62% 72%',
    toneSurface: '#EAE0D2',
  },
  {
    id: 'prod-motion-system',
    title: 'Editorial Motion & Token Kit',
    collection: 'Digital Collections',
    demoPrice: 79.0,
    material: 'Figma tokens · React & GSAP reference',
    editionNote: 'Illustrative Demo Price',
    description:
      'Modular digital design architecture featuring typographic scales, easing curves, and accessible multi-theme CSS variable tokens.',
    dimensions: 'Digital Archive · 6 Themes',
    image: AVENOR_IMAGES.servicesStudio,
    objectPosition: '62% 65%',
    toneSurface: '#DFD5C7',
  },
  {
    id: 'prod-stoneware-study',
    title: 'Raw Clay Desk Vessel Set',
    collection: 'Studio Essentials',
    demoPrice: 64.0,
    material: 'Unglazed architectural stoneware',
    editionNote: 'Illustrative Demo Price',
    description:
      'Three matte mineral-clay studio vessels sized for drafting instruments, dried botanicals, and tactile workspace calm.',
    dimensions: 'Set of 3 · H 110–180 mm',
    image: AVENOR_IMAGES.exploreAtelier,
    objectPosition: '36% 64%',
    toneSurface: '#E5D8C6',
  },
];

export const SERVICES_LIST: ServiceOffering[] = [
  {
    number: '01.',
    id: 'creative-strategy',
    title: 'Creative Strategy',
    duration: '3–4 Weeks',
    indicativeRange: 'Illustrative Scope: From $4,500',
    headline: 'Clarity of positioning before a single pixel is drawn.',
    description:
      'We define the cultural territory, editorial voice, audience journey, and structural narrative that distinguish an enduring brand from transient trends.',
    deliverables: [
      'Brand Positioning & Editorial Narrative',
      'Audience & Experience Architecture',
      'Art Direction Treatment & Visual Mood',
    ],
    image: AVENOR_IMAGES.homeHero,
    objectPosition: 'center center',
  },
  {
    number: '02.',
    id: 'brand-identity',
    title: 'Brand Identity',
    duration: '4–6 Weeks',
    indicativeRange: 'Illustrative Scope: From $6,800',
    headline: 'Distinctive visual marks, disciplined typography, and tactile palettes.',
    description:
      'From bespoke wordmarks and geometric symbols to comprehensive colour and typographic guidelines built to perform across print, space, and screen.',
    deliverables: [
      'Original Wordmark & Symbol System',
      'Typographic Hierarchy & Colour Tokens',
      'Comprehensive Identity Guidelines',
    ],
    image: AVENOR_IMAGES.contactGallery,
    objectPosition: 'center center',
  },
  {
    number: '03.',
    id: 'digital-design',
    title: 'Digital Design',
    duration: '4–5 Weeks',
    indicativeRange: 'Illustrative Scope: From $7,200',
    headline: 'Interfaces sculpted around stillness, contrast, and responsive poise.',
    description:
      'Design systems engineered for multi-device elegance, combining editorial proportion with intuitive navigation and rigorous accessibility.',
    deliverables: [
      'Interactive Design System & Component Library',
      'Responsive Desktop, Tablet & Mobile Layouts',
      'Micro-interaction & Motion Choreography',
    ],
    image: AVENOR_IMAGES.exploreAtelier,
    objectPosition: 'center center',
  },
  {
    number: '04.',
    id: 'website-experiences',
    title: 'Website Experiences',
    duration: '6–8 Weeks',
    indicativeRange: 'Illustrative Scope: From $9,500',
    headline: 'Full-scale multi-page websites built with modern React and kinetic craft.',
    description:
      'Production-oriented frontend engineering pairing smooth scroll transitions, horizontal galleries, and semantic accessibility into fast, resilient web flagships.',
    deliverables: [
      'Custom React & TypeScript Architecture',
      'Framer Motion & ScrollTrigger Choreography',
      'Performance, SEO & Reduced-Motion Tuning',
    ],
    image: AVENOR_IMAGES.servicesStudio,
    objectPosition: 'center center',
  },
  {
    number: '05.',
    id: 'ecommerce-design',
    title: 'E-commerce Design',
    duration: '6–9 Weeks',
    indicativeRange: 'Illustrative Scope: From $10,500',
    headline: 'Commerce treated with the quiet care of a private gallery.',
    description:
      'Product storytelling, intuitive collection filtering, tactile detail drawers, and distraction-free purchase flows that honor the craft of what you sell.',
    deliverables: [
      'Collection Merchandising & Filtering UX',
      'Editorial Product Detail Architecture',
      'Conversion & Cart Flow Prototyping',
    ],
    image: AVENOR_IMAGES.collectionsObjects,
    objectPosition: 'center center',
  },
  {
    number: '06.',
    id: 'content-production',
    title: 'Content Production',
    duration: '2–4 Weeks',
    indicativeRange: 'Illustrative Scope: From $3,800',
    headline: 'Cohesive photography, film direction, and editorial copywriting.',
    description:
      'Art-directed visual campaigns and concise editorial copy tailored specifically to the aspect ratios, rhythm, and pacing of your digital spaces.',
    deliverables: [
      'Still-Life & Architectural Art Direction',
      'Motion Loops & Atmospheric Backdrop Stills',
      'Brand Voice & Long-Form Editorial Copy',
    ],
    image: AVENOR_IMAGES.aboutMonograph,
    objectPosition: 'center center',
  },
];

export const ABOUT_MILESTONES: StudioMilestone[] = [
  {
    year: 'Chapter I',
    chapter: 'Foundation',
    title: 'Architecture Meets Interaction',
    description:
      'AVENOR began with a simple observation: digital flagships rarely felt as considered as the physical spaces and objects they represented. We set out to bridge spatial calm and interactive engineering.',
  },
  {
    year: 'Chapter II',
    chapter: 'Methodology',
    title: 'Six-Pillar Editorial Systems',
    description:
      'Rather than forcing every brand into a single rigid grid, we developed modular theme systems where typography, colour temperature, and motion pacing adapt cleanly to each narrative.',
  },
  {
    year: 'Chapter III',
    chapter: 'Craft & Standards',
    title: 'Motion With Restraint',
    description:
      'Every reveal, parallax layer, and horizontal gallery is tuned around compositor performance, readable contrast, and respect for user motion preferences.',
  },
  {
    year: 'Chapter IV',
    chapter: 'What Comes Next',
    title: 'Global Creative Collaboration',
    description:
      'Operating seamlessly across time zones, AVENOR partners with founders, cultural institutions, and design-led houses building timeless digital presences.',
  },
];

export const STUDIO_FAQS: FaqItem[] = [
  {
    id: 'faq-process',
    question: 'How does an engagement with AVENOR typically begin?',
    answer:
      'Every collaboration starts with a structured discovery conversation and creative audit. From there, we map out scope, visual direction, and engineering milestones tailored to your timeline.',
  },
  {
    id: 'faq-pricing',
    question: 'Are the prices shown on Collections and Services live commercial quotes?',
    answer:
      'No—all figures displayed across Collections and Services are clearly labelled illustrative demonstration prices intended to showcase layout, filtering, and interactive user flows.',
  },
  {
    id: 'faq-motion',
    question: 'How do you keep rich animations smooth and accessible on mobile devices?',
    answer:
      'Animations exclusively target GPU-composited properties such as transform and opacity, dial back heavy parallax on touch viewports, and automatically honor the operating system reduced-motion setting.',
  },
  {
    id: 'faq-contact',
    question: 'Does the enquiry form connect to a live email server out of the box?',
    answer:
      'In this standalone frontend demonstration, the enquiry form performs full client-side validation and provides an instant formatted brief summary plus a direct mailto fallback. Connecting a live backend endpoint or CRM webhook is straightforward in server or API config.',
  },
];

export const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://instagram.com', note: 'Configure your studio profile URL' },
  { label: 'Behance', href: 'https://behance.net', note: 'Configure your portfolio URL' },
  { label: 'LinkedIn', href: 'https://linkedin.com', note: 'Configure your company URL' },
];
