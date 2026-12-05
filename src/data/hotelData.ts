import hotelLobbyImg from '../assets/hotel-lobby.jpg';
import hotelLoungeImg from '../assets/hotel-lounge.jpg';
import hotelSuiteImg from '../assets/hotel-suite.jpg';
import hotelDiningImg from '../assets/hotel-dining.jpg';
import heroMobileStillImg from '../assets/hero-mobile-still.jpg';
import projectHillsHouseImg from '../assets/project-hills-house.jpg';

export interface WalkthroughScene {
  id: string;
  chapter: string;
  title: string;
  subtitle: string;
  image: string;
}

export const HOTEL_INFO = {
  name: 'Hotel Rahul Deluxe',
  shortName: 'Rahul Deluxe',
  address: 'Ganeshpeth Colony, near ST Bus Stand (Ghat Road / Subhash Road), Nagpur, Maharashtra 440018',
  city: 'Nagpur, Maharashtra',
  phoneDisplay: '+91 91215 80188',
  phoneVariantsNote: 'Listed as 91 912-158-0188 / 91 9121-580188 (confirm current desk line)',
  phoneHref: 'tel:+919121580188',
  directoryUrl: 'hotelrahuldeluxe.chobs.in',
  checkInOut: '12:00 PM',
};

export const WALKTHROUGH_SCENES: WalkthroughScene[] = [
  {
    id: 'arrival',
    chapter: '01',
    title: 'Reception & Arrival',
    subtitle: '24-hour front desk beside Ganeshpeth ST Bus Stand',
    image: hotelLobbyImg,
  },
  {
    id: 'lounge',
    chapter: '02',
    title: 'Guest Lounge',
    subtitle: 'Quiet comfort in central Nagpur',
    image: hotelLoungeImg,
  },
  {
    id: 'deluxe-room',
    chapter: '03',
    title: 'Deluxe Double Room',
    subtitle: '15 sq m city-view stay sleeping up to 3 guests',
    image: hotelSuiteImg,
  },
  {
    id: 'banquet-hall',
    chapter: '04',
    title: 'Indoor Banquet Hall',
    subtitle: 'Intimate weddings, rituals & celebrations',
    image: hotelDiningImg,
  },
  {
    id: 'hospitality',
    chapter: '05',
    title: 'Hospitality & Dining',
    subtitle: 'Room service, veg & non-veg banquet menus',
    image: projectHillsHouseImg,
  },
  {
    id: 'evening',
    chapter: '06',
    title: 'Restful Evenings',
    subtitle: 'Daily housekeeping & calm city-view rooms',
    image: heroMobileStillImg,
  },
];

export const HERO_FACTS = [
  { value: '12:00 PM', label: 'Check-In & Check-Out' },
  { value: '15 sq m', label: 'Deluxe Double Room · Sleeps 3' },
  { value: '80–125', label: 'Indoor Banquet Hall Capacity' },
];

export const ROOM_HIGHLIGHTS = [
  {
    id: 'deluxe-double',
    tag: 'CONFIRMED ROOM CATEGORY',
    title: 'Deluxe Double Room',
    image: hotelSuiteImg,
    description:
      'Approximately 15 sq m with a city view, one double bed, and sleeping capacity for up to 3 guests. Rollaway extra beds available around ₹500/day.',
    details:
      'Includes free wired internet, television, free daily newspapers, daily housekeeping, room service, and 24-hour front desk support. Confirm current nightly rate and room availability directly with the hotel.',
  },
  {
    id: 'guest-services',
    tag: '24-HOUR HOSPITALITY',
    title: 'Front Desk, Laundry & Travel Desk',
    image: hotelLobbyImg,
    description:
      'Round-the-clock reception, daily housekeeping, laundry service, and an on-site travel desk for flight and train bookings.',
    details:
      'Designed for smooth transit and family stays in central Nagpur, with credit card acceptance at reception and direct assistance for rail and air travel planning.',
  },
  {
    id: 'indoor-banquet',
    tag: 'WEDDINGS & GATHERINGS',
    title: 'Indoor Banquet Hall',
    image: hotelDiningImg,
    description:
      'One versatile indoor hall accommodating 80–100 seated or 110–125 floating guests, with veg plates listed from ₹500–₹650 (taxes extra).',
    details:
      'Non-vegetarian catering and havan ceremonies are permitted. Please note late-night music, overnight events, and valet parking are not available. Request a current tailored quote from the venue.',
  },
];

export const BANQUET_FACTS = [
  { label: 'Venue Type', value: '1 Indoor Banquet Hall' },
  { label: 'Guest Capacity', value: '80–100 Seated · 110–125 Floating (confirm setup)' },
  { label: 'Veg Catering', value: 'Listed from ₹500 – ₹650 / plate (taxes extra)' },
  { label: 'Allowed', value: 'Non-veg catering & Havan ceremonies permitted' },
  { label: 'Restrictions', value: 'No late-night music, no overnight events' },
  { label: 'Parking Note', value: 'Valet & on-site parking not offered' },
];

export const NEARBY_LANDMARKS = [
  { place: 'ST Bus Stand (Ganeshpeth)', distance: 'Next door (Ghat Rd / Subhash Rd)' },
  { place: 'Raman Science Centre', distance: 'Approx. 10 minutes walk' },
  { place: 'Sitabuldi Railway Station', distance: 'Approx. 7 minutes by car' },
  { place: 'Nagpur Airport', distance: 'Approx. 25 minutes by car' },
];

export const HOTEL_POLICIES = [
  {
    title: 'Check-In & Check-Out',
    value: '12:00 PM for both check-in and check-out.',
  },
  {
    title: 'Age & Identification',
    value: 'Minimum check-in age is 18. Valid government photo ID and address proof are required.',
  },
  {
    title: 'Parking & Pets',
    value: 'Parking is not offered on property. Pets are not permitted.',
  },
  {
    title: 'Accepted Payments',
    value: 'Credit cards accepted at the front desk. Rollaway beds listed at approx. ₹500/day.',
  },
];

export const MARQUEE_HIGHLIGHTS = [
  'GANESHPETH COLONY · NAGPUR 440018',
  'DELUXE DOUBLE ROOMS',
  'INDOOR BANQUET HALL',
  '24-HOUR FRONT DESK',
  'TRAVEL DESK · FLIGHT & TRAIN',
  'NEAR ST BUS STAND',
];
