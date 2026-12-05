import hotelLobbyImg from '../assets/hotel-lobby.jpg';
import hotelLoungeImg from '../assets/hotel-lounge.jpg';
import hotelSuiteImg from '../assets/hotel-suite.jpg';
import hotelDiningImg from '../assets/hotel-dining.jpg';
import heroMobileStillImg from '../assets/hero-mobile-still.jpg';
import projectHillsHouseImg from '../assets/project-hills-house.jpg';

export interface WalkthroughScene {
  id: string;
  title: string;
  image: string;
}

export const HOTEL_INFO = {
  name: 'Hotel Rahul Deluxe',
  address: 'Ganeshpeth Colony, near ST Bus Stand (Ghat Road / Subhash Road), Nagpur, Maharashtra 440018',
  phoneDisplay: '+91 91215 80188',
  phoneHref: 'tel:+919121580188',
  checkInOut: '12:00 PM',
};

export const WALKTHROUGH_SCENES: WalkthroughScene[] = [
  { id: 'lobby', title: 'Lobby & Reception', image: hotelLobbyImg },
  { id: 'lounge', title: 'Guest Lounge', image: hotelLoungeImg },
  { id: 'room', title: 'Deluxe Double Room', image: hotelSuiteImg },
  { id: 'banquet', title: 'Banquet Hall', image: hotelDiningImg },
  { id: 'dining', title: 'Dining Area', image: projectHillsHouseImg },
  { id: 'evening', title: 'Evening View', image: heroMobileStillImg },
];

export const HERO_FACTS = [
  { value: '12:00 PM', label: 'Check-In & Check-Out' },
  { value: '15 sq m', label: 'Deluxe Double Room · Sleeps 3' },
  { value: '80–125', label: 'Indoor Banquet Capacity' },
];

export const ROOM_HIGHLIGHTS = [
  {
    id: 'deluxe-double',
    tag: 'ROOMS',
    title: 'Deluxe Double Room',
    image: hotelSuiteImg,
    description:
      'Approx. 15 sq m room with city view, one double bed, and capacity for up to 3 guests. Rollaway extra beds are available at ~₹500/day.',
    details:
      'Equipped with free wired internet, TV, complimentary newspapers, daily housekeeping, room service, and 24-hour front desk support.',
  },
  {
    id: 'guest-services',
    tag: 'SERVICES',
    title: 'Front Desk, Laundry & Travel Desk',
    image: hotelLobbyImg,
    description:
      '24-hour front desk, room service, daily housekeeping, laundry service, and a travel desk for flight and train bookings.',
    details:
      'Located directly beside Ganeshpeth ST Bus Stand with credit card payment acceptance at reception.',
  },
  {
    id: 'indoor-banquet',
    tag: 'BANQUET HALL',
    title: 'Indoor Wedding & Event Hall',
    image: hotelDiningImg,
    description:
      'One indoor hall for 80–100 seated or 110–125 floating guests. Veg menus listed from ₹500–₹650 per plate (taxes extra).',
    details:
      'Non-veg catering and havan rituals are permitted. Late-night music, overnight events, and valet parking are not available.',
  },
];

export const BANQUET_FACTS = [
  { label: 'Hall', value: '1 Indoor Banquet Hall' },
  { label: 'Capacity', value: '80–100 Seated · 110–125 Floating' },
  { label: 'Veg Pricing', value: '₹500 – ₹650 per plate (taxes extra)' },
  { label: 'Permitted', value: 'Non-veg food & Havan rituals' },
  { label: 'Event Rules', value: 'No late music, no overnight events' },
  { label: 'Parking', value: 'No valet or on-site parking' },
];

export const NEARBY_LANDMARKS = [
  { place: 'ST Bus Stand (Ganeshpeth)', distance: 'Next door' },
  { place: 'Raman Science Centre', distance: 'Approx. 10 min walk' },
  { place: 'Sitabuldi Railway Station', distance: 'Approx. 7 min drive' },
  { place: 'Nagpur Airport', distance: 'Approx. 25 min drive' },
];

export const HOTEL_POLICIES = [
  {
    title: 'Check-In & Check-Out',
    value: '12:00 PM for both check-in and check-out.',
  },
  {
    title: 'Age & ID Requirement',
    value: 'Minimum age 18. Valid government photo ID and address proof required.',
  },
  {
    title: 'Parking & Pets',
    value: 'Parking is not offered. Pets are not allowed.',
  },
  {
    title: 'Payments & Extra Bed',
    value: 'Credit cards accepted. Rollaway beds approx. ₹500/day.',
  },
];
