export const BRAND = {
  name: 'KSHEM REALTY',
  tagline: 'HAPPINESS | PEACE | SAFETY | SALVATION',
  taglineItems: ['Happiness', 'Peace', 'Safety', 'Salvation'],
  phoneDisplay: '+91 7710010251',
  phoneHref: 'tel:+917710010251',
  whatsappNumber: '917710010251',
  email: 'info@kshemrealty.in',
  officeAddress:
    '2nd Floor, Saraswati Niwas, Opp. Malhaar Cinema, Gokhale Road, Naupada, Thane (W)',
  projectLocation:
    'Behind Datta Mandir, Near Kasheli Toll Naka, Kasheli, Thane–Bhiwandi',
  logoSrc: '/assets/processed/kshem-logo.png',
  markSrc: '/assets/processed/kshem-mark.png',
} as const;

export interface HeroSlide {
  id: string;
  src: string;
  alt: string;
  caption: string;
  motionClass: 'hero-motion-0' | 'hero-motion-1' | 'hero-motion-2';
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'golden-elevation',
    src: '/src/assets/images/kshem_hero_golden_hour_1797846348325.jpg',
    alt: 'KSHEM REALTY flagship residential building facade in golden hour light',
    caption: 'Flagship Residential Elevation',
    motionClass: 'hero-motion-0',
  },
  {
    id: 'twilight-enclave',
    src: '/src/assets/images/kshem_hero_complex_aerial_1797846350097.jpg',
    alt: 'Gated 8-building residential complex around landscaped central garden at twilight',
    caption: '8-Building Gated Enclave',
    motionClass: 'hero-motion-1',
  },
  {
    id: 'courtyard-temple',
    src: '/src/assets/images/kshem_amenities_courtyard_1797846349750.jpg',
    alt: 'Society garden, jogging pathway, and serene temple courtyard at KSHEM REALTY',
    caption: 'Garden, Jogging Track & Society Temple',
    motionClass: 'hero-motion-2',
  },
];

export interface MilestoneStat {
  id: string;
  value: number;
  suffix: string;
  label: string;
  detail: string;
}

export const MILESTONES: MilestoneStat[] = [
  {
    id: 'buildings',
    value: 8,
    suffix: '',
    label: 'Residential Buildings',
    detail: 'Planned gated community enclave',
  },
  {
    id: 'bookings',
    value: 300,
    suffix: '+',
    label: 'Bookings Done',
    detail: 'Trusted by growing Thane families',
  },
  {
    id: 'registrations',
    value: 100,
    suffix: '+',
    label: 'Registrations Completed',
    detail: 'Transparent Sub-Registrar handovers',
  },
  {
    id: 'loan',
    value: 80,
    suffix: '%',
    label: 'Home Loan Available',
    detail: 'Pay 20% now, rest on possession',
  },
];

export type ConfigCategory = 'all' | 'studio' | '1bhk' | '2bhk';

export interface FlatConfiguration {
  id: string;
  category: Exclude<ConfigCategory, 'all'>;
  name: string;
  subtitle: string;
  builtUpAreaSqFt: number;
  carpetAreaSqFt?: number;
  wingNote: string;
  highlights: string[];
  rooms: string[];
}

export const CONFIGURATIONS: FlatConfiguration[] = [
  {
    id: 'studio-1rk',
    category: 'studio',
    name: 'Studio Flat / 1 RK',
    subtitle: 'Smart Starter Residence',
    builtUpAreaSqFt: 398,
    carpetAreaSqFt: 265,
    wingNote: 'Compact efficient layout · 2nd to 4th Floor',
    highlights: [
      'Living & dining area with 24"×24" vitrified tiles',
      'Granite kitchen platform with stainless steel sink',
      'Private balcony with MS safety grill',
    ],
    rooms: ['Bedroom Alcove', 'Living / Dining', 'Kitchen', 'Bath & WC', 'Balcony'],
  },
  {
    id: '1bhk-a',
    category: '1bhk',
    name: '1 BHK (Type A)',
    subtitle: 'Balanced Family Home',
    builtUpAreaSqFt: 550,
    wingNote: 'Bright sunlit orientation · Lift access',
    highlights: [
      'Well-proportioned bedroom and living/dining space',
      'Anodized aluminum French sliding windows',
      'Granite door frames for bath & WC',
    ],
    rooms: ['Bedroom', 'Living / Dining', 'Kitchen', 'Toilet', 'WC', 'Balcony'],
  },
  {
    id: '1bhk-b',
    category: '1bhk',
    name: '1 BHK (Type B)',
    subtitle: 'Generous Corner Layout',
    builtUpAreaSqFt: 579,
    carpetAreaSqFt: 386,
    wingNote: 'Cross-ventilated plan · 2nd to 4th Floor',
    highlights: [
      'Dedicated kitchen bay with Aqua Guard point',
      '9\' × 13\'7" living and dining zone',
      'Designer glazed tiles up to beam height',
    ],
    rooms: ['Bedroom (9\'×11\'9")', 'Living / Dining', 'Kitchen (7\'×8\'6")', 'Toilet', 'WC', 'Balcony'],
  },
  {
    id: '1bhk-c',
    category: '1bhk',
    name: '1 BHK (Type C)',
    subtitle: 'Spacious Living Plan',
    builtUpAreaSqFt: 606,
    carpetAreaSqFt: 404,
    wingNote: '5\' wide corridor access · Wing Layout',
    highlights: [
      'Expansive 9\' × 14\' living & dining hall',
      '9\' × 12\'3" quiet bedroom with privacy',
      'Concealed copper wiring & MCB box',
    ],
    rooms: ['Bedroom (9\'×12\'3")', 'Living / Dining (9\'×14\')', 'Kitchen (7\'×9\')', '2 Toilets', 'Balcony'],
  },
  {
    id: '1bhk-d',
    category: '1bhk',
    name: '1 BHK (Type D)',
    subtitle: 'Expanded 1 BHK Edition',
    builtUpAreaSqFt: 621,
    carpetAreaSqFt: 414,
    wingNote: 'Utility alcove included · Wing Layout',
    highlights: [
      'Dedicated utility space adjoining kitchen',
      'Tinted glass sliding balcony doors',
      'Anti-skid flooring in toilets and bathroom',
    ],
    rooms: ['Bedroom (9\'×12\'3")', 'Living / Dining (9\'×14\')', 'Kitchen + Utility', '2 Toilets', 'Balcony'],
  },
  {
    id: '2bhk-a',
    category: '2bhk',
    name: '2 BHK (Type A)',
    subtitle: 'Thoughtful Family Suite',
    builtUpAreaSqFt: 728,
    wingNote: 'Ideal for growing households · Lift access',
    highlights: [
      'Two comfortable bedrooms with natural light',
      'Separate study alcove for work or learning',
      'Two modern bathrooms with branded CP fittings',
    ],
    rooms: ['Primary Bedroom', 'Study / Bedroom', 'Living / Dining', 'Kitchen', '2 Toilets', 'Balcony'],
  },
  {
    id: '2bhk-b',
    category: '2bhk',
    name: '2 BHK (Type B)',
    subtitle: 'Flagship Corner Residence',
    builtUpAreaSqFt: 763,
    carpetAreaSqFt: 508,
    wingNote: 'Largest residence in the complex',
    highlights: [
      'Expansive 763 sq. ft. built-up corner layout',
      '8\'4" × 10\'2" dedicated study / second room',
      'Full MS safety grill on balcony openings',
    ],
    rooms: ['Bedroom (9\'×12\'3")', 'Study (8\'4"×10\'2")', 'Living / Dining', 'Kitchen (7\'×9\')', '2 Toilets', 'Balcony'],
  },
];

export interface ExternalAmenity {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  icon:
    | 'car'
    | 'trees'
    | 'shield'
    | 'sun-shade'
    | 'wall'
    | 'temple'
    | 'camera'
    | 'solar'
    | 'lift'
    | 'jogging';
}

export const EXTERNAL_AMENITIES: ExternalAmenity[] = [
  {
    id: 'parking',
    title: 'Personal Parking',
    description:
      'Every resident gets their designated parking space, ensuring hassle-free parking.',
    imageSrc: '/assets/processed/building-elevation-2.jpg',
    icon: 'car',
  },
  {
    id: 'garden',
    title: 'Society Garden',
    description:
      'Reconnect with nature in beautifully landscaped gardens, perfect for leisurely walks.',
    imageSrc: '/src/assets/images/kshem_amenities_courtyard_1797846349750.jpg',
    icon: 'trees',
  },
  {
    id: 'security-guard',
    title: 'Security Guard',
    description:
      '24/7 security personnel ensuring a safe and secure environment.',
    imageSrc: '/src/assets/images/kshem_hero_complex_aerial_1797846350097.jpg',
    icon: 'shield',
  },
  {
    id: 'terrace-shades',
    title: 'Terrace Shades',
    description:
      'Enjoy serene views from your terrace, protected from sun and rain.',
    imageSrc: '/src/assets/images/kshem_hero_golden_hour_1797846348325.jpg',
    icon: 'sun-shade',
  },
  {
    id: 'wall-compound',
    title: 'Wall Compound',
    description:
      'Secure boundary wall surrounding the project, offering complete privacy.',
    imageSrc: '/assets/processed/building-elevation-1.jpg',
    icon: 'wall',
  },
  {
    id: 'temple',
    title: 'Society Temple',
    description:
      'Well-maintained temple within the premises for peace and spirituality.',
    imageSrc: '/src/assets/images/kshem_amenities_courtyard_1797846349750.jpg',
    icon: 'temple',
  },
  {
    id: 'cameras',
    title: 'Security Cameras',
    description:
      'State-of-the-art surveillance cameras keeping a watchful eye on the community.',
    imageSrc: '/src/assets/images/kshem_hero_complex_aerial_1797846350097.jpg',
    icon: 'camera',
  },
  {
    id: 'solar',
    title: 'Solar Panels',
    description:
      'Sustainable solar energy panels contributing to a greener planet.',
    imageSrc: '/src/assets/images/kshem_hero_complex_aerial_1797846350097.jpg',
    icon: 'solar',
  },
  {
    id: 'lift',
    title: 'Lift in all Buildings',
    description:
      'Modern elevators installed in every building for effortless convenience.',
    imageSrc: '/src/assets/images/kshem_hero_golden_hour_1797846348325.jpg',
    icon: 'lift',
  },
  {
    id: 'jogging',
    title: 'Jogging Area',
    description:
      'Dedicated jogging tracks to maintain an active, healthy lifestyle.',
    imageSrc: '/src/assets/images/kshem_amenities_courtyard_1797846349750.jpg',
    icon: 'jogging',
  },
];

export interface InternalSpec {
  id: string;
  title: string;
  details: string[];
  icon: 'bath' | 'floor' | 'window' | 'kitchen' | 'electric' | 'terrace';
}

export const INTERNAL_SPECS: InternalSpec[] = [
  {
    id: 'bath-wc',
    title: 'Bath & WC',
    icon: 'bath',
    details: [
      'Designer glazed tiles up to beam level',
      'Anti-skid designer flooring',
      'Branded sanitary wares & quality CP fittings',
      'Provision for geyser & water tank',
      'Concealed plumbing throughout',
      'Granite door frames with aluminum composite panel doors',
    ],
  },
  {
    id: 'flooring',
    title: 'Flooring',
    icon: 'floor',
    details: [
      '24"×24" vitrified flooring in all rooms and balconies',
      'Designer flooring and wall tiles in all toilets and bathrooms',
    ],
  },
  {
    id: 'windows',
    title: 'Windows',
    icon: 'window',
    details: [
      'Colored anodized aluminum sliding French windows',
      'Tinted glass in all windows set in granite frames',
      'Full MS safety grills in all balconies',
    ],
  },
  {
    id: 'kitchen',
    title: 'Kitchen',
    icon: 'kitchen',
    details: [
      'Granite kitchen platform with stainless steel (SS) sink',
      'Dedicated Aqua Guard point near sink',
      'Designer glazed tiles up to beam height above platform',
    ],
  },
  {
    id: 'electrification',
    title: 'Electrification',
    icon: 'electric',
    details: [
      'Concealed copper wiring with MCB distribution box',
      'Adequate electrical points in all rooms',
      'ISI modular switches throughout the flat',
      'Dedicated provisions for washing machine & Aqua Guard',
    ],
  },
  {
    id: 'terrace',
    title: 'Terrace',
    icon: 'terrace',
    details: [
      'Special waterproofing treatment on the terrace floor',
      'Protected overhead terrace shades for all-season comfort',
    ],
  },
];

export type GalleryCategory = 'families' | 'architecture';

export interface GalleryItem {
  id: string;
  category: GalleryCategory;
  src: string;
  alt: string;
  title: string;
  subtitle: string;
  orientation: 'landscape' | 'portrait';
}

export const GALLERY_ITEMS: GalleryItem[] = [
  // Authentic original homeowner registration & handover photos (zero face alterations!)
  {
    id: 'handover-01',
    category: 'families',
    src: '/assets/processed/handovers/handover-01.jpg',
    alt: 'KSHEM REALTY homebuyer family completing flat registration at Sub-Registrar office',
    title: 'Completed Registration',
    subtitle: 'Joint Sub-Registrar Office · Thane–Bhiwandi',
    orientation: 'landscape',
  },
  {
    id: 'handover-02',
    category: 'families',
    src: '/assets/processed/handovers/handover-02.jpg',
    alt: 'Happy homeowner couple holding registered agreement document with KSHEM REALTY team',
    title: 'Homeowner Agreement Handover',
    subtitle: 'Joint Sub-Registrar Class-2 · Bhiwandi No. 3',
    orientation: 'landscape',
  },
  {
    id: 'handover-03',
    category: 'families',
    src: '/assets/processed/handovers/handover-03.jpg',
    alt: 'Young homeowner receiving official registered property document from KSHEM REALTY',
    title: 'Registered Property Deed',
    subtitle: 'Transparent Documentation · KSHEM REALTY',
    orientation: 'portrait',
  },
  {
    id: 'handover-04',
    category: 'families',
    src: '/assets/processed/handovers/handover-04.jpg',
    alt: 'First-time buyer completing flat registration with KSHEM REALTY representatives',
    title: 'Milestone Handover',
    subtitle: 'Joint Sub-Registrar Office · Bhiwandi No. 3',
    orientation: 'portrait',
  },
  {
    id: 'handover-05',
    category: 'families',
    src: '/assets/processed/handovers/handover-05.jpg',
    alt: 'Family proudly completing home registration with KSHEM REALTY team',
    title: 'A New Chapter Begins',
    subtitle: 'Verified Registration · KSHEM REALTY',
    orientation: 'landscape',
  },
  {
    id: 'handover-06',
    category: 'families',
    src: '/assets/processed/handovers/handover-06.jpg',
    alt: 'Homeowner holding registered agreement alongside KSHEM REALTY team members',
    title: 'Official Registration Complete',
    subtitle: 'Joint Sub-Registrar Class-2 · Bhiwandi No. 3',
    orientation: 'portrait',
  },
  {
    id: 'handover-07',
    category: 'families',
    src: '/assets/processed/handovers/handover-07.jpg',
    alt: 'Couple receiving official flat registration papers from KSHEM REALTY',
    title: 'Trusted Family Handover',
    subtitle: 'Smooth End-to-End Support · KSHEM REALTY',
    orientation: 'portrait',
  },
  {
    id: 'handover-08',
    category: 'families',
    src: '/assets/processed/handovers/handover-08.jpg',
    alt: 'Family receiving welcome kit with KSHEM REALTY branded folder at corporate office',
    title: 'Welcome Kit Celebration',
    subtitle: 'KSHEM REALTY Corporate Office · Naupada, Thane',
    orientation: 'landscape',
  },
  {
    id: 'handover-09',
    category: 'families',
    src: '/assets/processed/handovers/handover-09.jpg',
    alt: 'Couple completing registered deed formalities with KSHEM REALTY representatives',
    title: 'Registration Desk Milestone',
    subtitle: 'Joint Sub-Registrar Class-2 · Bhiwandi No. 3',
    orientation: 'portrait',
  },
  {
    id: 'handover-10',
    category: 'families',
    src: '/assets/processed/handovers/handover-10.jpg',
    alt: 'Smiling couple completing property registration with KSHEM REALTY',
    title: 'Keys to Peace & Safety',
    subtitle: 'Registered Homeowner · KSHEM REALTY',
    orientation: 'landscape',
  },

  // Architectural Showcase & Real Brochure Elevations
  {
    id: 'arch-hero-golden',
    category: 'architecture',
    src: '/src/assets/images/kshem_hero_golden_hour_1797846348325.jpg',
    alt: 'Architectural elevation of KSHEM REALTY residential wing in golden hour light',
    title: 'Primary Wing Elevation',
    subtitle: '4-Storey Architectural Facade · Enhanced View',
    orientation: 'landscape',
  },
  {
    id: 'arch-complex-twilight',
    category: 'architecture',
    src: '/src/assets/images/kshem_hero_complex_aerial_1797846350097.jpg',
    alt: 'Twilight aerial view of gated 8-building enclave with central garden and solar panels',
    title: '8-Building Gated Enclave',
    subtitle: 'Landscaped Courtyard & Solar Roof Concept',
    orientation: 'landscape',
  },
  {
    id: 'arch-courtyard-temple',
    category: 'architecture',
    src: '/src/assets/images/kshem_amenities_courtyard_1797846349750.jpg',
    alt: 'Landscaped society garden, jogging track, and temple inside the residential campus',
    title: 'Garden, Jogging Track & Temple',
    subtitle: 'Everyday Lifestyle Spaces',
    orientation: 'landscape',
  },
  {
    id: 'arch-interior-living',
    category: 'architecture',
    src: '/src/assets/images/kshem_interior_living_1797846349040.jpg',
    alt: 'Modern living room finish with 24x24 vitrified tiles and French sliding balcony doors',
    title: 'Living & Dining Interior Finish',
    subtitle: '24"×24" Vitrified Flooring · Sliding French Windows',
    orientation: 'landscape',
  },
  {
    id: 'arch-brochure-1',
    category: 'architecture',
    src: '/assets/processed/building-elevation-1.jpg',
    alt: 'Original brochure architectural elevation of KSHEM REALTY building facade',
    title: 'Brochure Elevation · View A',
    subtitle: 'Actual Project Brochure Render',
    orientation: 'landscape',
  },
  {
    id: 'arch-brochure-2',
    category: 'architecture',
    src: '/assets/processed/building-elevation-2.jpg',
    alt: 'Original brochure elevation showing stilt parking bays and balcony rhythm',
    title: 'Brochure Elevation · Stilt Parking',
    subtitle: 'Actual Project Brochure Render',
    orientation: 'landscape',
  },
];

export const CONNECTIVITY_POINTS = [
  {
    title: 'Mumbai–Nashik Highway',
    detail: 'Direct corridor access linking Thane, Bhiwandi, and Mumbai',
  },
  {
    title: 'Upcoming Metro Line-5',
    detail: 'Thane–Bhiwandi–Kalyan corridor with Kasheli & Balkum Naka access',
  },
  {
    title: 'N.M.M.T. & T.M.T. Buses',
    detail: 'Frequent municipal bus connectivity toward Thane Station Road',
  },
  {
    title: 'Future Coastal Highway',
    detail: 'Planned arterial link across Vasai Creek toward Ghodbunder Road',
  },
  {
    title: 'Essentials Minutes Away',
    detail: 'Unnati Hospital, Balaji Mart, Furniture Market & Divine School nearby',
  },
  {
    title: 'Landmark Neighbourhood',
    detail: 'Behind Datta Mandir, near Kasheli Toll Naka, Kasheli, Thane–Bhiwandi',
  },
];

export const METRO_LINE_5_STATIONS = [
  'Kapurbawdi',
  'Balkum Naka',
  'Kasheli',
  'Kalher',
  'Purna',
  'Anjur Phata',
  'Dhamankar Naka',
  'Bhiwandi',
  'Gopal Nagar',
  'Temghar',
  'Rajnouli',
  'Gove',
  'Kongaon',
  'Kalyan',
];

export const MAP_LOCATIONS = {
  site: {
    label: 'Project Site (Kasheli)',
    title: 'KSHEM REALTY Project Site',
    address: 'Behind Datta Mandir, Near Kasheli Toll Naka, Kasheli, Thane–Bhiwandi 421302',
    embedUrl:
      'https://maps.google.com/maps?q=Datta+Mandir,+Kasheli,+Bhiwandi,+Thane+421302&t=&z=15&ie=UTF8&iwloc=&output=embed',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Datta+Mandir+Kasheli+Bhiwandi+Thane+421302',
  },
  office: {
    label: 'Corporate Office (Thane W)',
    title: 'KSHEM REALTY Head Office',
    address: '2nd Floor, Saraswati Niwas, Opp. Malhaar Cinema, Gokhale Road, Naupada, Thane (W)',
    embedUrl:
      'https://maps.google.com/maps?q=Malhaar+Cinema,+Gokhale+Road,+Naupada,+Thane+West&t=&z=16&ie=UTF8&iwloc=&output=embed',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Malhaar+Cinema+Gokhale+Road+Naupada+Thane+West',
  },
} as const;

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'configurations',
    question: 'What apartment configurations are available at KSHEM REALTY?',
    answer:
      'We offer thoughtfully planned Studio / 1 RK (398 sq.ft built-up), 1 BHK (550 to 621 sq.ft built-up across Types A–D), and 2 BHK (728 and 763 sq.ft built-up across Types A–B) residences in our 8-building gated community.',
  },
  {
    id: 'location-connectivity',
    question: 'Where is the KSHEM REALTY project located and how is connectivity?',
    answer:
      'Our residential enclave is situated behind Datta Mandir, near Kasheli Toll Naka in Kasheli, Thane–Bhiwandi (421302). It offers direct access to the Mumbai–Nashik Highway, frequent N.M.M.T. and T.M.T. buses, and the upcoming Metro Line-5 (Thane–Bhiwandi–Kalyan) with Kasheli and Balkum Naka stations nearby.',
  },
  {
    id: 'home-loan',
    question: 'Is a home loan facility available for buyers?',
    answer:
      'Yes. Up to 80% home loan facility is available—allowing families to pay 20% initially and the remaining balance on possession. Our team assists you throughout the loan and documentation process.',
  },
  {
    id: 'registrations',
    question: 'How transparent is the property registration process?',
    answer:
      'KSHEM REALTY has completed 300+ bookings and over 100 official property registrations at the Joint Sub-Registrar Office, Thane–Bhiwandi, with dedicated end-to-end documentation support.',
  },
  {
    id: 'amenities-specs',
    question: 'What lifestyle amenities and flat specifications are included?',
    answer:
      'The gated campus includes personal designated parking, elevators in all buildings, a landscaped society garden, jogging track, society temple, solar panels, terrace shades, compound wall, 24/7 security guards, and CCTV cameras. Inside each home, you get 24"×24" vitrified flooring, a granite kitchen platform with stainless steel sink, concealed copper wiring, and branded sanitary fittings.',
  },
  
];
