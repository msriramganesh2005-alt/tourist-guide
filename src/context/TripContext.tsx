import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { TEMPLES, getInterCityDistanceKm } from '../data/temples';
import { getHotelById, getLowestPriceHotelForCity } from '../data/hotels';
import { getFlightById } from '../data/flights';
import type { ConciergeServices, CurrencyCode, FlightOffer, TempleId, TripPlanState } from '../types';

const STORAGE_KEY = 'sacred_tn_trip_plan_v3';
const CURRENCY_KEY = 'sacred_tn_currency_v2';

const CURRENCY_RATES: Record<CurrencyCode, { rate: number; symbol: string; label: string }> = {
  USD: { rate: 0.0119, symbol: '$', label: 'USD $' },
  EUR: { rate: 0.0109, symbol: '€', label: 'EUR €' },
  GBP: { rate: 0.0094, symbol: '£', label: 'GBP £' },
  INR: { rate: 1, symbol: '₹', label: 'INR ₹' },
};

const DEFAULT_CONCIERGE: ConciergeServices = {
  visaAssistance: false,
  airportMeetGreet: false,
  hotelBookingManaged: false,
  flightBookingManaged: false,
  simAndForex: false,
  darshanSupport: false,
};

const DEFAULT_PLAN: TripPlanState = {
  templeIds: [],
  spotIds: [],
  selectedHotelIdsByCity: {},
  selectedFlightId: null,
  selectedFlightSnapshot: null,
  travelers: 2,
  rooms: 1,
  pace: 'Balanced',
  includeGuide: false,
  includeVisaFee: false,
  visaTierINR: 2100,
  includeLocalCab: false,
  foodPerPersonPerDayINR: 750,
  travelDate: '',
  nightsPerTempleOverride: {},
  conciergeServices: DEFAULT_CONCIERGE,
};

export interface DayPlanItem {
  dayNumber: number;
  title: string;
  city: string;
  templeId: TempleId;
  activities: string[];
  hotelName: string;
  hotelPriceINR: number;
  driveNote?: string;
}

export interface ConciergeServiceMeta {
  key: keyof ConciergeServices;
  label: string;
  feeINR: number;
  unit: 'per-traveler' | 'per-temple' | 'flat';
  unitLabel: string;
}

export const CONCIERGE_SERVICE_CONFIG: ConciergeServiceMeta[] = [
  { key: 'visaAssistance', label: 'e-Visa Form & Document Assistance', feeINR: 1200, unit: 'per-traveler', unitLabel: '/person' },
  { key: 'flightBookingManaged', label: 'Book My Chosen Flight Tickets', feeINR: 850, unit: 'per-traveler', unitLabel: '/person' },
  { key: 'hotelBookingManaged', label: 'Book My Chosen Hotels in Every City', feeINR: 750, unit: 'per-temple', unitLabel: '/city' },
  { key: 'airportMeetGreet', label: 'Airport Pickup & Meet-and-Greet (MAA/TRZ)', feeINR: 1800, unit: 'flat', unitLabel: 'flat' },
  { key: 'simAndForex', label: 'Local SIM Card & Currency Exchange Help', feeINR: 650, unit: 'per-traveler', unitLabel: '/person' },
  { key: 'darshanSupport', label: 'Guided Darshan & Archana Assistance', feeINR: 950, unit: 'per-temple', unitLabel: '/temple' },
];

export interface BudgetBreakdown {
  estimatedDays: number;
  estimatedNights: number;
  totalRoadDistanceKm: number;
  flightsTotalINR: number;
  hotelsTotalINR: number;
  guidesTotalINR: number;
  localCabTotalINR: number;
  foodTotalINR: number;
  entryFeesTotalINR: number;
  visaTotalINR: number;
  conciergeTotalINR: number;
  grandTotalINR: number;
  perPersonTotalINR: number;
  daySchedule: DayPlanItem[];
}

interface TripContextValue {
  plan: TripPlanState;
  currency: CurrencyCode;
  setCurrency: (c: CurrencyCode) => void;
  formatPrice: (amountINR: number) => string;
  toggleTemple: (id: TempleId) => void;
  toggleSpot: (spotId: string, templeId: TempleId) => void;
  selectHotelForCity: (cityId: TempleId, hotelId: string) => void;
  selectFlight: (flightId: string | null, flightSnapshot?: FlightOffer | null) => void;
  toggleConciergeService: (key: keyof ConciergeServices) => void;
  updatePlan: (patch: Partial<TripPlanState>) => void;
  resetPlan: () => void;
  applyLowestBudgetHotels: () => void;
  buildConciergeBriefText: () => string;
  budget: BudgetBreakdown;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  totalItemsCount: number;
}

const TripContext = createContext<TripContextValue | null>(null);

export const TripProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [plan, setPlan] = useState<TripPlanState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...DEFAULT_PLAN,
          ...parsed,
          conciergeServices: { ...DEFAULT_CONCIERGE, ...(parsed.conciergeServices ?? {}) },
        };
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_PLAN;
  });

  const [currency, setCurrencyState] = useState<CurrencyCode>(() => {
    try {
      const saved = localStorage.getItem(CURRENCY_KEY) as CurrencyCode | null;
      if (saved && CURRENCY_RATES[saved]) return saved;
    } catch {
      // ignore
    }
    return 'USD';
  });

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(plan));
    } catch {
      // ignore
    }
  }, [plan]);

  useEffect(() => {
    try {
      localStorage.setItem(CURRENCY_KEY, currency);
    } catch {
      // ignore
    }
  }, [currency]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3000);
  };

  const setCurrency = (c: CurrencyCode) => {
    setCurrencyState(c);
    showToast(`Currency updated to ${CURRENCY_RATES[c].label}`);
  };

  const formatPrice = (amountINR: number) => {
    const info = CURRENCY_RATES[currency];
    const converted = amountINR * info.rate;
    if (currency === 'INR') {
      return `₹${Math.round(converted).toLocaleString('en-IN')}`;
    }
    return `${info.symbol}${Math.round(converted).toLocaleString('en-US')}`;
  };

  const toggleTemple = (id: TempleId) => {
    setPlan((prev) => {
      const exists = prev.templeIds.includes(id);
      if (exists) {
        const nextTemples = prev.templeIds.filter((t) => t !== id);
        const templeSpots = TEMPLES.find((t) => t.id === id)?.nearbySpots.map((s) => s.id) ?? [];
        showToast(`Removed ${TEMPLES.find((t) => t.id === id)?.city} from your trip plan`);
        return {
          ...prev,
          templeIds: nextTemples,
          spotIds: prev.spotIds.filter((s) => !templeSpots.includes(s)),
        };
      }
      showToast(`Added ${TEMPLES.find((t) => t.id === id)?.city} to your trip plan`);
      return {
        ...prev,
        templeIds: [...prev.templeIds, id],
      };
    });
  };

  const toggleSpot = (spotId: string, templeId: TempleId) => {
    setPlan((prev) => {
      const exists = prev.spotIds.includes(spotId);
      if (exists) {
        showToast('Removed nearby attraction from your plan');
        return { ...prev, spotIds: prev.spotIds.filter((s) => s !== spotId) };
      }
      const nextTemples = prev.templeIds.includes(templeId)
        ? prev.templeIds
        : [...prev.templeIds, templeId];
      showToast('Added nearby attraction to your trip plan');
      return {
        ...prev,
        templeIds: nextTemples,
        spotIds: [...prev.spotIds, spotId],
      };
    });
  };

  const selectHotelForCity = (cityId: TempleId, hotelId: string) => {
    if (!plan.conciergeServices.hotelBookingManaged) {
      showToast('Enable "Book My Chosen Hotels" concierge service first to select a hotel (currently View Only).');
      return;
    }
    const hotel = getHotelById(hotelId);
    setPlan((prev) => ({
      ...prev,
      templeIds: prev.templeIds.includes(cityId) ? prev.templeIds : [...prev.templeIds, cityId],
      selectedHotelIdsByCity: {
        ...prev.selectedHotelIdsByCity,
        [cityId]: hotelId,
      },
    }));
    if (hotel) showToast(`Selected ${hotel.name} (${formatPrice(hotel.lowestPriceINR)}/night)`);
  };

  const resolveFlight = (id: string | null | undefined, snapshot?: FlightOffer | null) => {
    if (!id) return undefined;
    return getFlightById(id) ?? (snapshot && snapshot.id === id ? snapshot : undefined);
  };

  const selectFlight = (flightId: string | null, flightSnapshot?: FlightOffer | null) => {
    if (flightId && !plan.conciergeServices.flightBookingManaged) {
      showToast('Enable "Book My Chosen Flight Tickets" concierge service first to select a flight (currently View Only).');
      return;
    }
    const resolved = flightId ? resolveFlight(flightId, flightSnapshot) : null;
    setPlan((prev) => ({
      ...prev,
      selectedFlightId: flightId,
      selectedFlightSnapshot: flightId ? (flightSnapshot ?? resolved ?? null) : null,
    }));
    if (resolved) {
      showToast(`Selected ${resolved.airline} ${resolved.fromCode}→${resolved.toCode} for budget estimate`);
    } else if (!flightId) {
      showToast('Cleared selected flight');
    }
  };

  const toggleConciergeService = (key: keyof ConciergeServices) => {
    setPlan((prev) => {
      const nextVal = !prev.conciergeServices[key];
      const meta = CONCIERGE_SERVICE_CONFIG.find((c) => c.key === key);
      if (!nextVal && key === 'hotelBookingManaged') {
        showToast('Hotel booking service disabled — hotels are now View Only & cost removed from budget.');
      } else if (!nextVal && key === 'flightBookingManaged') {
        showToast('Flight booking service disabled — flights are now View Only & cost removed from budget.');
      } else if (meta) {
        showToast(`${nextVal ? 'Added' : 'Removed'} "${meta.label}" — budget updated live.`);
      }
      return {
        ...prev,
        conciergeServices: {
          ...prev.conciergeServices,
          [key]: nextVal,
        },
        selectedFlightId: key === 'flightBookingManaged' && !nextVal ? null : prev.selectedFlightId,
      };
    });
  };

  const updatePlan = (patch: Partial<TripPlanState>) => {
    setPlan((prev) => ({ ...prev, ...patch }));
  };

  const resetPlan = () => {
    setPlan(DEFAULT_PLAN);
    showToast('Trip plan cleared — start building your own custom journey');
  };

    const applyLowestBudgetHotels = () => {
    if (!plan.conciergeServices.hotelBookingManaged) {
      showToast('Enable "Book My Chosen Hotels" service first to auto-select hotels.');
      return;
    }
    const mapped: Partial<Record<TempleId, string>> = {};
    for (const tid of TEMPLES.map((t) => t.id)) {
      const lowest = getLowestPriceHotelForCity(tid);
      if (lowest) mapped[tid] = lowest.id;
    }
    setPlan((prev) => ({ ...prev, selectedHotelIdsByCity: mapped }));
    showToast('Applied lowest-price hotel for every selected temple city!');
  };

  const budget: BudgetBreakdown = useMemo(() => {
    // Keep canonical sensible geographic ordering: Tiruvannamalai -> Kumbakonam -> Thanjavur -> Trichy
    const order: TempleId[] = ['tiruvannamalai', 'kumbakonam', 'thanjavur', 'trichy'];
    const activeTempleIds = order.filter((id) => plan.templeIds.includes(id));

    const calcConciergeTotal = (templeCount: number) =>
      CONCIERGE_SERVICE_CONFIG.reduce((sum, item) => {
        if (!plan.conciergeServices[item.key]) return sum;
        if (item.unit === 'per-traveler') return sum + item.feeINR * plan.travelers;
        if (item.unit === 'per-temple') return sum + item.feeINR * templeCount;
        return sum + item.feeINR;
      }, 0);

    if (activeTempleIds.length === 0) {
      const flight = plan.conciergeServices.flightBookingManaged
        ? resolveFlight(plan.selectedFlightId, plan.selectedFlightSnapshot)
        : undefined;
      const flightsTotalINR = flight ? flight.priceINR * plan.travelers : 0;
      const visaTotalINR = plan.includeVisaFee ? plan.visaTierINR * plan.travelers : 0;
      const conciergeTotalINR = calcConciergeTotal(0);
      const grandTotalINR = flightsTotalINR + visaTotalINR + conciergeTotalINR;
      return {
        estimatedDays: 0,
        estimatedNights: 0,
        totalRoadDistanceKm: 0,
        flightsTotalINR,
        hotelsTotalINR: 0,
        guidesTotalINR: 0,
        localCabTotalINR: 0,
        foodTotalINR: 0,
        entryFeesTotalINR: 0,
        visaTotalINR,
        conciergeTotalINR,
        grandTotalINR,
        perPersonTotalINR: plan.travelers > 0 ? Math.round(grandTotalINR / plan.travelers) : 0,
        daySchedule: [],
      };
    }

    const paceFactor = plan.pace === 'Relaxed' ? 1.35 : plan.pace === 'Express' ? 0.78 : 1.0;

    let totalRoadDistanceKm = 0;
    let hotelsTotalINR = 0;
    let guidesTotalINR = 0;
    let entryFeesTotalINR = 0;
    let runningDay = 1;
    const daySchedule: DayPlanItem[] = [];

    activeTempleIds.forEach((tid, idx) => {
      const temple = TEMPLES.find((t) => t.id === tid)!;
      const selectedSpots = temple.nearbySpots.filter((s) => plan.spotIds.includes(s.id));
      const spotHours = selectedSpots.reduce((acc, s) => acc + s.recommendedHours, 0);
      const extraSpotDays = spotHours >= 5 ? 1 : spotHours >= 10 ? 2 : 0;

      // Distance from previous stop
      let driveKm = 0;
      if (idx > 0) {
        driveKm = getInterCityDistanceKm(activeTempleIds[idx - 1], tid);
        totalRoadDistanceKm += driveKm;
      }

      // Auto-estimated days for this temple city
      const override = plan.nightsPerTempleOverride[tid];
      const baseDays = Math.max(1, Math.round((temple.recommendedDays * 0.65 + extraSpotDays * 0.8 + (driveKm > 150 ? 0.45 : 0.1)) * paceFactor));
      const cityDays = override && override >= 1 ? override : Math.min(4, baseDays);

      const hotel =
        getHotelById(plan.selectedHotelIdsByCity[tid]) ?? getLowestPriceHotelForCity(tid)!;

      // Only include hotel booking cost when "Book My Chosen Hotels" concierge service is enabled
      if (plan.conciergeServices.hotelBookingManaged) {
        hotelsTotalINR += hotel.lowestPriceINR * cityDays * plan.rooms;
      }

      if (plan.includeGuide) {
        guidesTotalINR += temple.guideFeePerDayINR * Math.max(1, Math.min(cityDays, 2));
      }

      entryFeesTotalINR +=
        temple.specialDarshanINR * plan.travelers +
        selectedSpots.reduce((acc, s) => acc + s.entryFeeINR * plan.travelers, 0);

      for (let d = 0; d < cityDays; d++) {
        const isFirstDayInCity = d === 0;
        const activities: string[] = [];

        if (isFirstDayInCity && driveKm > 0) {
          activities.push(`Scenic drive from ${TEMPLES.find((t) => t.id === activeTempleIds[idx - 1])?.city} (${driveKm} km, ~${Math.round((driveKm / 52) * 10) / 10} hrs)`);
        }

        if (d === 0) {
          activities.push(`Morning/Evening Darshan at ${temple.name} (${temple.timings.morning})`);
          if (selectedSpots.length > 0 && cityDays === 1) {
            selectedSpots.forEach((s) => activities.push(`Nearby visit: ${s.name} (${s.distanceKm} km away)`));
          } else if (selectedSpots.length > 0) {
            activities.push(`Nearby visit: ${selectedSpots[0].name} (${selectedSpots[0].distanceKm} km away)`);
          }
          if (plan.includeGuide) {
            activities.push(`Guided heritage walk covering ${temple.dynasty} history & architecture`);
          }
        } else {
          const remaining = selectedSpots.slice(d, d + 2);
          if (remaining.length > 0) {
            remaining.forEach((s) =>
              activities.push(`Explore ${s.name} — ${s.distanceKm} km (${s.recommendedHours} hrs)`)
            );
          } else {
            activities.push(`Deep-dive morning pooja, local craft markets & relaxed temple courtyard time in ${temple.city}`);
          }
        }

        daySchedule.push({
          dayNumber: runningDay++,
          title:
            d === 0
              ? `${temple.city}: ${temple.name}`
              : `${temple.city}: Nearby 40 km Circuit & Heritage`,
          city: temple.city,
          templeId: tid,
          activities,
          hotelName: hotel.name,
          hotelPriceINR: hotel.lowestPriceINR,
          driveNote: isFirstDayInCity && driveKm > 0 ? `${driveKm} km transfer` : undefined,
        });
      }
    });

    const estimatedDays = daySchedule.length;
    const estimatedNights = Math.max(1, estimatedDays - 1);
    const flight = plan.conciergeServices.flightBookingManaged
      ? resolveFlight(plan.selectedFlightId, plan.selectedFlightSnapshot)
      : undefined;
    const flightsTotalINR = flight ? flight.priceINR * plan.travelers : 0;
    const localCabTotalINR = plan.includeLocalCab
      ? Math.round((totalRoadDistanceKm + estimatedDays * 75) * 14 + estimatedDays * 500)
      : 0;
    const foodTotalINR = estimatedDays * plan.travelers * plan.foodPerPersonPerDayINR;
    const visaTotalINR = plan.includeVisaFee ? plan.visaTierINR * plan.travelers : 0;
    const conciergeTotalINR = calcConciergeTotal(activeTempleIds.length);

    const grandTotalINR =
      flightsTotalINR +
      hotelsTotalINR +
      guidesTotalINR +
      localCabTotalINR +
      foodTotalINR +
      entryFeesTotalINR +
      visaTotalINR +
      conciergeTotalINR;

    return {
      estimatedDays,
      estimatedNights,
      totalRoadDistanceKm,
      flightsTotalINR,
      hotelsTotalINR,
      guidesTotalINR,
      localCabTotalINR,
      foodTotalINR,
      entryFeesTotalINR,
      visaTotalINR,
      conciergeTotalINR,
      grandTotalINR,
      perPersonTotalINR: plan.travelers > 0 ? Math.round(grandTotalINR / plan.travelers) : 0,
      daySchedule,
    };
  }, [plan]);

  const totalItemsCount =
    plan.templeIds.length + plan.spotIds.length + (plan.selectedFlightId ? 1 : 0);

  const buildConciergeBriefText = () => {
    const selectedTemples = TEMPLES.filter((t) => plan.templeIds.includes(t.id));
    const flight = plan.conciergeServices.flightBookingManaged
      ? resolveFlight(plan.selectedFlightId, plan.selectedFlightSnapshot)
      : undefined;
    const serviceLabels: Record<keyof ConciergeServices, string> = {
      visaAssistance: 'e-Visa Form & Document Assistance',
      airportMeetGreet: 'Airport Meet & Greet (MAA / TRZ)',
      hotelBookingManaged: 'Hotel Reservations Handled by Team',
      flightBookingManaged: 'Flight Ticket Booking Handled by Team',
      simAndForex: 'Local SIM Card & Currency Exchange Help',
      darshanSupport: 'VIP / Smooth Temple Darshan & Archana Assistance',
    };
    const activeServices = (Object.keys(plan.conciergeServices) as Array<keyof ConciergeServices>)
      .filter((k) => plan.conciergeServices[k])
      .map((k) => `  • ${serviceLabels[k]}`);

    const hotelLines = plan.conciergeServices.hotelBookingManaged
      ? selectedTemples.map((t) => {
          const h = getHotelById(plan.selectedHotelIdsByCity[t.id]) ?? getLowestPriceHotelForCity(t.id);
          return `  • ${t.city.split(' ')[0]}: ${h ? `${h.name} (${formatPrice(h.lowestPriceINR)}/night, ${h.tier})` : 'Recommend best option'}`;
        })
      : ['  • Not requested (View Only — guest handling own hotels)'];

    const spotNames = TEMPLES.flatMap((t) =>
      t.nearbySpots.filter((s) => plan.spotIds.includes(s.id)).map((s) => `${s.name} (${s.distanceKm} km)`)
    );

    return [
      'SACRED TAMIL NADU — FULL CONCIERGE & GUIDED TRIP REQUEST',
      `Travelers: ${plan.travelers} | Rooms: ${plan.rooms} | Pace: ${plan.pace}`,
      `Preferred Start Date: ${plan.travelDate || 'Flexible / To Be Confirmed'}`,
      `Estimated Duration: ${budget.estimatedDays} Days / ${budget.estimatedNights} Nights (~${budget.totalRoadDistanceKm} km road circuit)`,
      `Currency View: ${currency} | Est. Grand Total: ${formatPrice(budget.grandTotalINR)} (${formatPrice(budget.perPersonTotalINR)}/person)`,
      `Concierge Service Fees Included: ${formatPrice(budget.conciergeTotalINR)}`,
      '',
      `Selected Temples (${selectedTemples.length}):`,
      ...selectedTemples.map((t) => `  • ${t.city} — ${t.name}`),
      '',
      `Preferred Hotels:`,
      ...hotelLines,
      '',
      `Preferred Flight:`,
      !plan.conciergeServices.flightBookingManaged
        ? '  • Not requested (View Only — guest handling own flights)'
        : flight
        ? `  • ${flight.airline} ${flight.flightNumber} (${flight.fromCode} → ${flight.toCode}, ${flight.cabin}) — Est. ${formatPrice(flight.priceINR)}/person`
        : '  • None selected (need flight suggestions / arrival transfer)',
      '',
      `Nearby 40 km Spots (${spotNames.length}):`,
      spotNames.length > 0 ? spotNames.map((n) => `  • ${n}`).join('\n') : '  • None selected yet',
      '',
      'Concierge Services Requested:',
      activeServices.length > 0 ? activeServices.join('\n') : '  • None selected (Self-guided / View Only)',
    ].join('\n');
  };

  return (
    <TripContext.Provider
      value={{
        plan,
        currency,
        setCurrency,
        formatPrice,
        toggleTemple,
        toggleSpot,
        selectHotelForCity,
        selectFlight,
        toggleConciergeService,
        updatePlan,
        resetPlan,
        applyLowestBudgetHotels,
        buildConciergeBriefText,
        budget,
        toastMessage,
        showToast,
        totalItemsCount,
      }}
    >
      {children}
    </TripContext.Provider>
  );
};

export function useTrip() {
  const ctx = useContext(TripContext);
  if (!ctx) throw new Error('useTrip must be used within TripProvider');
  return ctx;
}
