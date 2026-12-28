export type TempleId = 'tiruvannamalai' | 'thanjavur' | 'trichy' | 'kumbakonam';

export type CurrencyCode = 'USD' | 'EUR' | 'GBP' | 'INR';

export type ExperienceCategory =
  | 'Cultural & Heritage'
  | 'Historical Monuments'
  | 'Spiritual Journeys'
  | 'Food & Culinary'
  | 'Nature & Wildlife'
  | 'Village & Crafts'
  | 'Photography'
  | 'Coastal & Beaches'
  | 'Hill Stations'
  | 'Adventure & Trails';

export interface TravelExperience {
  id: string;
  slug: string;
  title: string;
  category: ExperienceCategory;
  region: string;
  duration: string;
  bestSeason: string;
  difficulty: 'Relaxed' | 'Moderate' | 'Active';
  shortDescription: string;
  story: string[];
  image: string;
  gallery: string[];
  highlights: string[];
  includedInEnquiry: string[];
  etiquetteTips: string[];
  relatedTempleId?: TempleId;
}

export interface GalleryItem {
  id: string;
  title: string;
  location: string;
  category: string;
  image: string;
  caption: string;
  featured?: boolean;
}

export interface NearbySpot {
  id: string;
  templeId: TempleId;
  name: string;
  category: 'Temple' | 'Heritage' | 'Nature' | 'River & Dam' | 'Spiritual Ashram' | 'Museum & Art';
  distanceKm: number; // Strictly within 40 km
  driveMinutes: number;
  recommendedHours: number;
  entryFeeINR: number;
  timings: string;
  description: string;
  coordinates: { lat: number; lng: number };
  image: string;
  highlights: string[];
}

export interface TempleHistorySection {
  heading: string;
  period: string;
  body: string;
}

export interface Temple {
  id: TempleId;
  name: string;
  alternateName: string;
  city: string;
  state: string;
  tagline: string;
  deity: string;
  tradition: string;
  dynasty: string;
  builtEra: string;
  unescoStatus?: string;
  recommendedDays: number;
  heroImage: string;
  imageLicense: string;
  imageAttribution: string;
  coordinates: { lat: number; lng: number };
  nearestAirport: { code: string; name: string; distanceKm: number };
  nearestRailway: { name: string; distanceKm: number };
  bestSeason: string;
  timings: { morning: string; evening: string };
  dressCode: string;
  entryFeeINR: number;
  specialDarshanINR: number;
  guideFeePerDayINR: number;
  majorFestivals: { name: string; month: string; detail: string }[];
  quickFacts: { label: string; value: string }[];
  historySummary: string;
  historySections: TempleHistorySection[];
  architecturalHighlights: string[];
  nearbySpots: NearbySpot[];
}

export interface FlightOffer {
  id: string;
  airline: string;
  airlineCode: string;
  flightNumber: string;
  fromCode: string;
  fromCity: string;
  toCode: 'TRZ' | 'MAA' | 'CJB';
  toCity: string;
  nearestTempleNote: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  durationMinutes: number;
  stops: 0 | 1 | 2;
  stopCities?: string;
  cabin: 'Economy' | 'Premium Economy' | 'Business';
  priceINR: number;
  baggage: string;
  refundable: boolean;
  seatsLeft: number;
  bookingLinks: {
    provider: 'Google Flights' | 'Skyscanner' | 'MakeMyTrip' | 'Cleartrip';
    url: string;
  }[];
  type: 'Domestic' | 'International';
  dataSource: 'curated-api' | 'live-amadeus';
}

export interface VisaStep {
  stepNumber: number;
  title: string;
  subtitle: string;
  duration: string;
  details: string[];
  tip: string;
  checklistKey: string;
}

export interface ConciergeServices {
  visaAssistance: boolean;
  airportMeetGreet: boolean;
  flightBookingManaged: boolean;
  simAndForex: boolean;
  darshanSupport: boolean;
}

export interface TripPlanState {
  templeIds: TempleId[];
  spotIds: string[];
  experienceIds: string[];
  selectedFlightId: string | null;
  selectedFlightSnapshot?: FlightOffer | null;
  travelers: number;
  pace: 'Relaxed' | 'Balanced' | 'Express';
  includeGuide: boolean;
  includeVisaFee: boolean;
  visaTierINR: number;
  includeLocalCab: boolean;
  foodPerPersonPerDayINR: number;
  travelDate: string;
  nightsPerTempleOverride: Partial<Record<TempleId, number>>;
  conciergeServices: ConciergeServices;
}
