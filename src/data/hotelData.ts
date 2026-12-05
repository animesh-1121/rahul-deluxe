import hotelLobbyImg from '../assets/hotel-lobby.jpg';
import hotelLoungeImg from '../assets/hotel-lounge.jpg';
import hotelSuiteImg from '../assets/hotel-suite.jpg';
import hotelDiningImg from '../assets/hotel-dining.jpg';
import heroMobileStillImg from '../assets/hero-mobile-still.jpg';
import aboutInteriorImg from '../assets/about-interior.jpg';
import projectRiverViewImg from '../assets/project-river-view.jpg';
import projectHillsHouseImg from '../assets/project-hills-house.jpg';
import projectOceanBreezeImg from '../assets/project-ocean-breeze.jpg';

export interface WalkthroughScene {
  id: string;
  chapter: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
}

export const WALKTHROUGH_SCENES: WalkthroughScene[] = [
  {
    id: 'lobby',
    chapter: '01',
    title: 'Grand Travertine Lobby',
    subtitle: 'Monumental stone columns & recessed amber illumination',
    image: hotelLobbyImg,
    alt: 'Rahul Deluxe grand hotel lobby with monumental travertine columns and warm recessed light',
  },
  {
    id: 'atrium',
    chapter: '02',
    title: 'Chandelier Atrium Lounge',
    subtitle: 'Smoked walnut paneling & bespoke bouclé hospitality seating',
    image: hotelLoungeImg,
    alt: 'Opulent hotel atrium lounge with cascading brass chandeliers and plush cream seating',
  },
  {
    id: 'hearth',
    chapter: '03',
    title: 'The Hearth & Sunset Lounge',
    subtitle: 'Hand-troweled lime plaster & warm twilight atmosphere',
    image: projectHillsHouseImg,
    alt: 'Contemporary hotel lounge featuring dark walnut walls and amber sunset glow',
  },
  {
    id: 'suite',
    chapter: '04',
    title: 'Presidential Canopy Suite',
    subtitle: 'Fluted walnut millwork & glowing alabaster bedside pendants',
    image: hotelSuiteImg,
    alt: 'Five-star presidential hotel suite bedroom at dusk with fluted walnut paneling',
  },
  {
    id: 'dining',
    chapter: '05',
    title: 'The Travertine Bar & Salon',
    subtitle: 'Symmetrical fine-dining architecture & backlit brass shelving',
    image: hotelDiningImg,
    alt: 'Luxury hotel fine-dining bar and salon with monolithic veined travertine counter',
  },
  {
    id: 'sanctuary',
    chapter: '06',
    title: 'Evening Penthouse Sanctuary',
    subtitle: 'Quiet twilight stillness crafted for restorative stays',
    image: heroMobileStillImg,
    alt: 'Moody dusk penthouse lounge with cream bouclé sofa and glowing arched window',
  },
];

export const HERO_STATS = [
  { prefix: '+', value: 450, suffix: '', label: 'Suites & Spaces Crafted' },
  { prefix: '+', value: 12, suffix: '', label: 'Years of Excellence' },
  { prefix: '', value: 98, suffix: '%', label: 'Guest & Client Satisfaction' },
];

export const SECONDARY_STATS = [
  { prefix: '+', value: 900, suffix: '', label: 'Happy Clients' },
  { prefix: '+', value: 325, suffix: '', label: 'Bespoke Furniture Pieces' },
  { prefix: '+', value: 700, suffix: '', label: '3D Spatial Mockups' },
  { prefix: '+', value: 85, suffix: '', label: 'Hospitality Awards' },
];

export const EXPERTISE_CARDS = [
  {
    id: 'presidential-suites',
    title: 'Presidential Suites',
    description: 'Tailored dark-toned sanctuaries crafted for effortless rest, privacy, and quiet luxury.',
    image: hotelSuiteImg,
    tag: 'FLAGSHIP SUITES',
    details:
      'Complete architectural detailing for ultra-luxury suites—combining acoustic timber millwork, custom upholstery, and layered warm circadian lighting.',
  },
  {
    id: 'grand-lobbies',
    title: 'Grand Lobbies & Atriums',
    description: 'Monumental travertine arrivals, warm cove illumination, and unforgettable first impressions.',
    image: hotelLobbyImg,
    tag: 'ARRIVAL ARCHITECTURE',
    details:
      'Spatial choreography from porte-cochère to concierge lounge, uniting monolithic stone surfaces with intimate conversation pockets.',
  },
  {
    id: 'dining-lounges',
    title: 'Private Dining & Bars',
    description: 'Atmospheric fine-dining salons balancing backlit brass, sculptural stone, and acoustic calm.',
    image: hotelDiningImg,
    tag: 'CULINARY SPACES',
    details:
      'Turnkey hospitality environments engineered for ambiance, effortless staff flow, and tactile guest comfort from aperitif to midnight.',
  },
];

export const SIGNATURE_PROJECTS = [
  {
    id: 'obsidian-penthouse',
    category: 'HOSPITALITY SUITE · NEW YORK',
    title: 'The Obsidian Penthouse',
    image: hotelLoungeImg,
    year: '2026',
    area: '5,200 sq ft',
    palette: 'Smoked walnut, veined Nero Marquina, brushed brass, oatmeal bouclé',
    description:
      'A double-height penthouse lounge anchored by cascading brass chandeliers and custom deep-seated sofas overlooking the Manhattan skyline.',
  },
  {
    id: 'kensington-residence',
    category: 'BOUTIQUE HOTEL · LONDON',
    title: 'Kensington Royal Suite',
    image: aboutInteriorImg,
    year: '2025',
    area: '3,800 sq ft',
    palette: 'Limestone plaster, pale herringbone oak, Belgian linen, aged bronze',
    description:
      'Soft morning daylight washes over sculptural travertine tables and bespoke linen upholstery in this serene London sanctuary.',
  },
  {
    id: 'river-view-sanctuary',
    category: 'MODERN MINIMAL · GENEVA',
    title: 'River View Residence',
    image: projectRiverViewImg,
    year: '2025',
    area: '3,400 sq ft',
    palette: 'Honed travertine, blackened steel, natural European oak',
    description:
      'Floor-to-ceiling black steel glazing frames misty water views while monolithic stone tables anchor the quiet interior.',
  },
  {
    id: 'ocean-breeze-villa',
    category: 'COASTAL RESORT · MONTECITO',
    title: 'Ocean Breeze Villa',
    image: projectOceanBreezeImg,
    year: '2026',
    area: '4,600 sq ft',
    palette: 'Limewash plaster, bleached oak beams, sandy travertine, woven cane',
    description:
      'Vaulted coastal pavilions where sheer linen drapery catches ocean breezes above sunlit travertine terraces.',
  },
];

export const PARTNER_BRANDS = [
  'METROPOLIS HOSPITALITY',
  'DESIGNLAND GLOBAL',
  'ARCHSTUDIO',
  'HOTELIER COLLECTIVE',
  'VERANDA LUXE',
  'AHEAD AWARDS',
];

export const CLIENT_REVIEWS = [
  {
    quote:
      'Rahul Deluxe transformed our flagship property into a sanctuary of quiet beauty. Every material transition and lighting detail feels effortless.',
    author: 'Animesh V.',
    role: 'Boutique Hotelier, Manhattan',
  },
  {
    quote:
      'From interactive 3D spatial mockups to custom walnut cabinetry, their team delivered architectural precision and warmth beyond our expectations.',
    author: 'Lauren M.',
    role: 'Private Residence & Villa Owner',
  },
];
