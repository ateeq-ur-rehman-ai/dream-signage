import type { WorkCategory, WorkShowcaseItem } from '../types';

export const BUSINESS_INFO = {
  name: 'Dream Signage',
  established: '2016',
  tagline: 'Signage & Branding Solutions Since 2016.',
  email: 'Dreamsignsage@gmail.com',
  phoneDisplay: '+92 345 8866688',
  phoneHref: 'tel:+923458866688',
  whatsappDisplay: '+92 345 8866688',
  whatsappNumber: '923458866688',
  address: 'Plot F2, 8, near Qudosia Mosque, Block 1, Nazimabad, Karachi, Pakistan.',
  poBox: '74600',
  socials: [
    { platform: 'Facebook', handle: '@dreamsignage' },
    { platform: 'LinkedIn', handle: '@dreamsignage' },
    { platform: 'Instagram', handle: '@dreamsignagepk' },
  ],
} as const;

export const GENERATED_IMAGES = {
  hero3dSignboard: '/src/assets/images/hero_illuminated_signboard_1796117948980.jpg',
  acrylicMetalLetters: '/src/assets/images/acrylic_metal_letters_1796117949381.jpg',
  acpCommercialFacade: '/src/assets/images/acp_commercial_facade_1796117949356.jpg',
  ledNeonLightbox: '/src/assets/images/led_neon_lightbox_1796117949968.jpg',
  officeReceptionSignage: '/src/assets/images/office_reception_signage_1796117950760.jpg',
  fabricationStudio: '/src/assets/images/signage_fabrication_studio_1796117950850.jpg',
} as const;

export const ABOUT_CONTENT = {
  heroHeading: 'ABOUT DREAM SIGNAGE',
  heroSubheading:
    'Your Reliable Partner for Modern Signage, Interiors, Branding, and Printing Services.',
  paragraphs: [
    'Since 2016, Dream Signage has delivered innovative signage, branding, and visual merchandising solutions that help businesses strengthen their identity and maximize brand recognition. Today, we stand as a complete, one-stop provider for all signage, branding, interior, and printing needs. Driven by a commitment to quality, creativity, and precision, we transform ideas into impactful visual experiences that leave a lasting impression.',
    'Our team of skilled, dedicated professionals works passionately to design, manufacture, and deliver custom branding solutions tailored to our diverse clientele. From initial concept to final execution, we focus on excellence, innovation, and complete customer satisfaction in every project we undertake.',
    'At Dream Signage, we believe every brand deserves to stand out—and we bring that vision to life through creative design, advanced technology, and premium craftsmanship.',
  ],
  missionHeading: 'OUR MISSION',
  missionText:
    'To deliver high-quality brand visibility solutions that exceed customer expectations—focusing on value creation and reliable service to ensure complete customer satisfaction.',
  visionHeading: 'OUR VISION',
  visionText:
    "To lead our industry with professionalism and innovation, delivering seamless, cost-effective solutions tailored to meet our customers' evolving needs.",
  principles: [
    {
      number: '01',
      title: 'Quality Craftsmanship',
      description:
        'Clean fabrication across acrylic, stainless steel, ACP cladding, and illuminated channel lettering built for commercial environments.',
    },
    {
      number: '02',
      title: 'Creative Solutions',
      description:
        'Custom signage, interior branding, and visual merchandising designed to make physical storefronts and offices memorable.',
    },
    {
      number: '03',
      title: 'Precision & Reliability',
      description:
        'Accurate site measurements, technical proofs before production, and coordinated on-site installation.',
    },
    {
      number: '04',
      title: 'Customer Satisfaction',
      description:
        'Focused on value creation, responsive communication, and dependable execution from initial consultation to handover.',
    },
  ],
} as const;

export const SERVICES_OVERVIEW_HOME = [
  {
    number: '01',
    title: 'Signage Design & Fabrication',
    description:
      'Technical artwork preparation, material specification, and in-house fabrication across metal, wood, acrylic, and print.',
  },
  {
    number: '02',
    title: '3D Lettering & Illuminated Signs',
    description:
      'Front-lit, backlit halo, raised 3D acrylic, brushed stainless steel, and LED neon signage engineered for daytime and evening visibility.',
  },
  {
    number: '03',
    title: 'Commercial & Building Signage',
    description:
      'ACP shopfront fascias, showroom identities, and exterior building signage built for retail streets and corporate plazas.',
  },
  {
    number: '04',
    title: 'Branding & Printing',
    description:
      'Printed sign boards, promotional displays, flex banners, and visual merchandising graphics matched to brand guidelines.',
  },
  {
    number: '05',
    title: 'Interior Branding Solutions',
    description:
      'Reception logo walls, dimensional office lettering, wayfinding plaques, and cohesive indoor brand environments.',
  },
  {
    number: '06',
    title: 'Professional Signage Installation',
    description:
      'Site survey measurements, mounting assessment, and scheduled installation coordinated directly with your on-site contact.',
  },
] as const;

export const MAIN_SERVICES_DETAIL = [
  {
    number: '01',
    title: '3D Signage & Lettering',
    description:
      'Custom 3D letters and business signage crafted in laser-cut acrylic, brushed or mirror stainless steel, and fabricated metal returns.',
    image: GENERATED_IMAGES.acrylicMetalLetters,
    imageAlt: 'Close-up of dimensional brushed metal and acrylic 3D letters on a dark textured surface',
    orderType: '3D Acrylic Letters' as const,
  },
  {
    number: '02',
    title: 'Illuminated Signage',
    description:
      'LED, backlit, front-lit, light box, and neon-style signage engineered for crisp visibility across retail storefronts and hospitality spaces.',
    image: GENERATED_IMAGES.hero3dSignboard,
    imageAlt: 'Illuminated 3D LED channel-letter signboard mounted on dark matte ACP cladding at dusk',
    orderType: '3D LED Sign Board' as const,
  },
  {
    number: '03',
    title: 'Commercial & Outdoor Signage',
    description:
      'Shopfronts, ACP building facades, and large-format commercial displays designed around site sightlines and exterior architecture.',
    image: GENERATED_IMAGES.acpCommercialFacade,
    imageAlt: 'Modern commercial showroom exterior with Aluminium Composite Panel cladding and fascia signage',
    orderType: 'ACP Sign Board' as const,
  },
  {
    number: '04',
    title: 'Branding & Printing',
    description:
      'Printed signage, promotional boards, flex displays, and coordinated visual branding solutions for campaigns and retail rollouts.',
    image: GENERATED_IMAGES.ledNeonLightbox,
    imageAlt: 'Illuminated retail light box display and warm LED neon accent signage inside a store',
    orderType: 'Flex / Printed Sign Board' as const,
  },
  {
    number: '05',
    title: 'Interior Branding',
    description:
      'Reception logos, dimensional office signs, and interior visual communication that reinforce brand presence inside workspaces.',
    image: GENERATED_IMAGES.officeReceptionSignage,
    imageAlt: 'Corporate office reception lobby featuring a dark slate wall with 3D illuminated logo lettering',
    orderType: 'Office / Reception Sign' as const,
  },
  {
    number: '06',
    title: 'Signage Installation',
    description:
      'Site measurements, access planning, mounting coordination, and safe on-site execution scheduled around your business hours.',
    image: GENERATED_IMAGES.fabricationStudio,
    imageAlt: 'Signage fabrication specialist assembling LED modules inside 3D channel letters on a workbench',
    orderType: 'Other / Custom Requirement' as const,
  },
] as const;

export const WORK_PROCESS_STEPS = [
  {
    number: '01',
    title: 'Consultation',
    shortLabel: 'Requirement',
    description:
      'Upon inquiry, we arrange a meeting to discuss your specific requirements, capture signage specifications, and review any planning permissions needed to move your project forward.',
  },
  {
    number: '02',
    title: 'Site Visit',
    shortLabel: 'Measurement',
    description:
      'A member of our skilled team visits your premises to take precise measurements and assess material, mounting, and access equipment requirements.',
  },
  {
    number: '03',
    title: 'Design',
    shortLabel: 'Design Approval',
    description:
      'Our design team handles all technical aspects of production, ensuring quality and alignment with your vision by providing mockups and proofs for your approval at every stage.',
  },
  {
    number: '04',
    title: 'Fabrication',
    shortLabel: 'Production',
    description:
      'Once the final design is approved, we establish a projected turnaround timeline. Our design and production specialists collaborate closely with our metal shop, woodworkers, print room, and assembly teams to execute the original concept flawlessly.',
  },
  {
    number: '05',
    title: 'Installation',
    shortLabel: 'Installation',
    description:
      'Our dedicated installation team coordinates directly with your designated contact to manage site access, ensuring your new signage is installed safely and at your convenience.',
  },
] as const;

export const WORK_CATEGORIES: WorkCategory[] = [
  {
    id: '3d-led-sign-boards',
    name: '3D LED Sign Boards',
    shortDescription:
      'Illuminated 3D signage for retail shops, restaurants, showrooms and commercial buildings.',
    featuredOnHome: true,
  },
  {
    id: '3d-acrylic-letters',
    name: '3D Acrylic Letters',
    shortDescription: 'Raised acrylic lettering, custom brand names and logo signage.',
    featuredOnHome: true,
  },
  {
    id: 'acp-sign-boards',
    name: 'ACP Sign Boards',
    shortDescription:
      'Aluminium composite panel signboards combined with suitable lettering and branding.',
    featuredOnHome: true,
  },
  {
    id: 'stainless-steel-metal-letters',
    name: 'Stainless Steel & Metal Letters',
    shortDescription:
      'Metallic lettering for premium storefronts, offices and corporate environments.',
    featuredOnHome: true,
  },
  {
    id: 'led-neon-signs',
    name: 'LED Neon Signs',
    shortDescription: 'Decorative and commercial neon-style signage.',
    featuredOnHome: true,
  },
  {
    id: 'backlit-front-lit-signs',
    name: 'Backlit & Front-Lit Signs',
    shortDescription:
      'Illuminated lettering with front-facing or halo lighting effects.',
  },
  {
    id: 'led-light-boxes-glow-signs',
    name: 'LED Light Boxes & Glow Signs',
    shortDescription: 'Illuminated sign boxes for shops and commercial outlets.',
    featuredOnHome: true,
  },
  {
    id: 'office-reception-signs',
    name: 'Office & Reception Signs',
    shortDescription: 'Interior logo walls, reception lettering and indoor branding.',
  },
  {
    id: 'outdoor-building-signage',
    name: 'Outdoor & Building Signage',
    shortDescription: 'Facade signs and large-format commercial signage.',
  },
  {
    id: 'flex-printed-sign-boards',
    name: 'Flex & Printed Sign Boards',
    shortDescription: 'Printed boards, promotional signs and banners.',
  },
];

export const WORK_SHOWCASE_ITEMS: WorkShowcaseItem[] = [
  {
    id: 'work-3d-led-storefront',
    title: 'Illuminated 3D LED Storefront Fascia',
    categoryId: '3d-led-sign-boards',
    categoryName: '3D LED Sign Boards',
    image: GENERATED_IMAGES.hero3dSignboard,
    imageAlt: 'Illustrative architectural 3D LED signboard mounted on dark matte ACP fascia at dusk',
    summary:
      'Channel-letter fascia signage combining crisp acrylic faces, metal returns, and balanced LED illumination for strong street visibility after sunset.',
    typicalMaterials: ['Acrylic Face', 'ACP Backing Panel', 'Weather-Sealed LED Modules'],
    illuminationOptions: ['Front-Lit LED', 'Backlit / Halo-Lit'],
    recommendedOrderType: '3D LED Sign Board',
    aspectVariant: 'wide',
    isIllustrative: true,
  },
  {
    id: 'work-3d-acrylic-metal',
    title: 'Raised 3D Acrylic & Brushed Steel Lettering',
    categoryId: '3d-acrylic-letters',
    categoryName: '3D Acrylic Letters',
    image: GENERATED_IMAGES.acrylicMetalLetters,
    imageAlt: 'Illustrative raised 3D acrylic and brushed steel letters with warm halo backlighting',
    summary:
      'Precision laser-cut acrylic and stainless steel letterforms mounted on concealed standoffs to create clean architectural shadow lines.',
    typicalMaterials: ['Cast Acrylic', 'Brushed Stainless Steel', 'Brass / Aluminum Standoffs'],
    illuminationOptions: ['Backlit / Halo-Lit', 'Non-Illuminated'],
    recommendedOrderType: '3D Acrylic Letters',
    aspectVariant: 'standard',
    isIllustrative: true,
  },
  {
    id: 'work-acp-fascia',
    title: 'ACP Cladding & Commercial Fascia Sign Board',
    categoryId: 'acp-sign-boards',
    categoryName: 'ACP Sign Boards',
    image: GENERATED_IMAGES.acpCommercialFacade,
    imageAlt: 'Illustrative commercial showroom facade clad in matte charcoal and silver ACP panels',
    summary:
      'Seamless Aluminium Composite Panel exterior cladding integrated with dimensional brand lettering for showrooms, clinics, and commercial hubs.',
    typicalMaterials: ['ACP Panel', '3D Acrylic or Metal Letters', 'Structural Subframe'],
    illuminationOptions: ['Front-Lit LED', 'Backlit / Halo-Lit', 'Non-Illuminated'],
    recommendedOrderType: 'ACP Sign Board',
    aspectVariant: 'wide',
    isIllustrative: true,
  },
  {
    id: 'work-stainless-steel',
    title: 'Stainless Steel & Metallic Channel Fabrication',
    categoryId: 'stainless-steel-metal-letters',
    categoryName: 'Stainless Steel & Metal Letters',
    image: GENERATED_IMAGES.fabricationStudio,
    imageAlt: 'Illustrative workshop assembly of custom fabricated metal and acrylic 3D channel letters',
    summary:
      'Hand-finished stainless steel and aluminum letter casings wired with internal LED modules for corporate facades and flagship outlets.',
    typicalMaterials: ['304 Stainless Steel', 'Aluminium Returns', 'Internal LED Wiring'],
    illuminationOptions: ['Backlit / Halo-Lit', 'Front-Lit LED', 'Non-Illuminated'],
    recommendedOrderType: 'Stainless Steel / Metal Letters',
    aspectVariant: 'standard',
    isIllustrative: true,
  },
  {
    id: 'work-led-neon',
    title: 'Warm Amber LED Neon Feature Sign',
    categoryId: 'led-neon-signs',
    categoryName: 'LED Neon Signs',
    image: GENERATED_IMAGES.ledNeonLightbox,
    imageAlt: 'Illustrative interior retail display featuring warm amber LED neon script and vertical light box',
    summary:
      'Flexible silicone LED neon mounted on clear cut-to-shape acrylic backplates for cafes, restaurants, studios, and feature walls.',
    typicalMaterials: ['LED Neon Flex', 'Clear Cast Acrylic Backing', '12V Power Supply'],
    illuminationOptions: ['Neon-Style LED'],
    recommendedOrderType: 'LED Neon Sign',
    aspectVariant: 'tall',
    isIllustrative: true,
  },
  {
    id: 'work-office-reception',
    title: 'Corporate Reception Feature Wall Signage',
    categoryId: 'office-reception-signs',
    categoryName: 'Office & Reception Signs',
    image: GENERATED_IMAGES.officeReceptionSignage,
    imageAlt: 'Illustrative corporate office lobby featuring dark stone wall with illuminated 3D brand lettering',
    summary:
      'Interior reception logo wall combining dimensional metallic finishes and warm concealed backlighting tailored to executive lobbies.',
    typicalMaterials: ['Brushed Steel / Acrylic', 'Matte Stone or Wood Backing', 'Concealed LED'],
    illuminationOptions: ['Backlit / Halo-Lit', 'Non-Illuminated'],
    recommendedOrderType: 'Office / Reception Sign',
    aspectVariant: 'standard',
    isIllustrative: true,
  },
  {
    id: 'work-backlit-frontlit',
    title: 'Dual Halo Backlit & Front-Lit Lettering',
    categoryId: 'backlit-front-lit-signs',
    categoryName: 'Backlit & Front-Lit Signs',
    imageAlt: 'Architectural 3D specimen showing warm halo backlit and crisp front-lit LED lettering',
    specimenStyle: 'backlit-halo',
    specimenLabel: 'HALO & FRONT-LIT',
    summary:
      'Engineered letter depth allowing crisp front illumination, soft rear wall glow, or dual lighting configurations suited to wall texture.',
    typicalMaterials: ['Opal Acrylic Face', 'Metal Side Returns', 'Clear Rear Diffuser'],
    illuminationOptions: ['Backlit / Halo-Lit', 'Front-Lit LED'],
    recommendedOrderType: 'Backlit / Halo-Lit Signage',
    aspectVariant: 'standard',
    isIllustrative: true,
  },
  {
    id: 'work-led-lightbox',
    title: 'Slimline LED Light Box & Glow Sign',
    categoryId: 'led-light-boxes-glow-signs',
    categoryName: 'LED Light Boxes & Glow Signs',
    imageAlt: 'Architectural 3D specimen of an illuminated slimline LED light box sign display',
    specimenStyle: 'lightbox-glow',
    specimenLabel: 'GLOW SIGN BOX',
    summary:
      'Evenly diffused backlit graphic boxes and projecting double-sided glow signs built for high-street storefronts, pharmacies, and food outlets.',
    typicalMaterials: ['Extruded Aluminum Frame', 'Backlit Flex / Acrylic Face', 'High-Output LED'],
    illuminationOptions: ['Front-Lit LED'],
    recommendedOrderType: 'LED Light Box / Glow Sign',
    aspectVariant: 'standard',
    isIllustrative: true,
  },
  {
    id: 'work-outdoor-building',
    title: 'Large-Format Exterior & Building Identification',
    categoryId: 'outdoor-building-signage',
    categoryName: 'Outdoor & Building Signage',
    imageAlt: 'Architectural elevation specimen showing large-format rooftop and facade building signage',
    specimenStyle: 'outdoor-building',
    specimenLabel: 'FACADE ELEVATION',
    summary:
      'High-elevation commercial fascia and building identification signage planned via site survey for structural mounting and long-distance legibility.',
    typicalMaterials: ['ACP Substructure', 'Galvanized Steel Frame', 'Weatherproof LED Letters'],
    illuminationOptions: ['Front-Lit LED', 'Backlit / Halo-Lit', 'Non-Illuminated'],
    recommendedOrderType: 'Outdoor / Building Signage',
    aspectVariant: 'wide',
    isIllustrative: true,
  },
  {
    id: 'work-flex-printed',
    title: 'Commercial Flex & Printed Sign Boards',
    categoryId: 'flex-printed-sign-boards',
    categoryName: 'Flex & Printed Sign Boards',
    imageAlt: 'Architectural specimen of high-resolution commercial flex and printed promotional sign board',
    specimenStyle: 'flex-printed',
    specimenLabel: 'PRINT & DISPLAY',
    summary:
      'Cost-effective printed boards, rigid vinyl-mounted displays, and outdoor promotional banners produced with color-calibrated large-format printing.',
    typicalMaterials: ['Heavy-Duty Flex / Star Flex', 'MS Pipe Frame', 'UV-Resistant Ink'],
    illuminationOptions: ['Front-Lit LED', 'Non-Illuminated'],
    recommendedOrderType: 'Flex / Printed Sign Board',
    aspectVariant: 'standard',
    isIllustrative: true,
  },
];
