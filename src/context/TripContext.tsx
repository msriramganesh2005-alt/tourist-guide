import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { TEMPLES, getInterCityDistanceKm } from '../data/temples';
import { getFlightById } from '../data/flights';
import type { ConciergeServices, CurrencyCode, FlightOffer, TempleId, TripPlanState } from '../types';

const STORAGE_KEY = 'discover_tn_plan_v4';
const CURRENCY_KEY = 'discover_tn_currency_v3';

const CURRENCY_RATES: Record<CurrencyCode, { rate: number; symbol: string; label: string }> = {
  USD: { rate: 0.0119, symbol: '$', label: 'USD $' },
  EUR: { rate: 0.0109, symbol: '€', label: 'EUR €' },
  GBP: { rate: 0.0094, symbol: '£', label: 'GBP £' },
  INR: { rate: 1, symbol: '₹', label: 'INR ₹' },
};

export interface ConciergeServiceMeta {
  key: keyof ConciergeServices;
  label: string;
  feeINR: number;
  unit: 'per-traveler' | 'per-temple' | 'flat';
  unitLabel: string;
}

export const CONCIERGE_SERVICE_CONFIG: ConciergeServiceMeta[] = [
  { key: 'visaAssistance', label: 'e-Visa Form & Document Assistance', feeINR: 1200, unit: 'per-traveler', unitLabel: '/person' },
  { key: 'flightBookingManaged', label: 'Flight Ticket Assistance', feeINR: 850, unit: 'per-traveler', unitLabel: '/person' },
  { key: 'airportMeetGreet', label: 'Airport Pickup & Meet-and-Greet (MAA/TRZ)', feeINR: 1800, unit: 'flat', unitLabel: 'flat' },
  { key: 'simAndForex', label: 'Local SIM Card & Currency Guidance', feeINR: 650, unit: 'per-traveler', unitLabel: '/person' },
  { key: 'darshanSupport', label: 'Guided Temple Entry & Cultural Host', feeINR: 950, unit: 'per-temple', unitLabel: '/destination' },
];

const DEFAULT_CONCIERGE: ConciergeServices = {
  visaAssistance: false,
  airportMeetGreet: false,
  flightBookingManaged: false,
  simAndForex: false,
  darshanSupport: false,
};

const DEFAULT_PLAN: TripPlanState = {
  templeIds: [],
  spotIds: [],
  experienceIds: [],
  selectedFlightId: null,
  selectedFlightSnapshot: null,
  travelers: 2,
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
  driveNote?: string;
}

export interface BudgetBreakdown {
  estimatedDays: number;
  totalRoadDistanceKm: number;
  flightsTotalINR: number;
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
  toggleExperience: (expId: string, title?: string) => void;
  selectFlight: (flightId: string | null, flightSnapshot?: FlightOffer | null) => void;
  toggleConciergeService: (key: keyof ConciergeServices) => void;
  updatePlan: (patch: Partial<TripPlanState>) => void;
  resetPlan: () => void;
  buildEnquirySummary: () => string;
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
    }, 3200);
  };

  const setCurrency = (c: CurrencyCode) => {
    setCurrencyState(c);
    showToast(`Display currency updated to ${CURRENCY_RATES[c].label}`);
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
      const city = TEMPLES.find((t) => t.id === id)?.city ?? id;
      if (exists) {
        const templeSpots = TEMPLES.find((t) => t.id === id)?.nearbySpots.map((s) => s.id) ?? [];
        showToast(`Removed ${city} from your itinerary`);
        return {
          ...prev,
          templeIds: prev.templeIds.filter((t) => t !== id),
          spotIds: prev.spotIds.filter((s) => !templeSpots.includes(s)),
        };
      }
      showToast(`Added ${city} to your itinerary`);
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
        showToast('Removed attraction from your itinerary');
        return { ...prev, spotIds: prev.spotIds.filter((s) => s !== spotId) };
      }
      const nextTemples = prev.templeIds.includes(templeId)
        ? prev.templeIds
        : [...prev.templeIds, templeId];
      showToast('Added attraction to your itinerary');
      return {
        ...prev,
        templeIds: nextTemples,
        spotIds: [...prev.spotIds, spotId],
      };
    });
  };

  const toggleExperience = (expId: string, title?: string) => {
    setPlan((prev) => {
      const exists = prev.experienceIds.includes(expId);
      if (exists) {
        showToast(`Removed ${title ?? 'experience'} from your shortlist`);
        return { ...prev, experienceIds: prev.experienceIds.filter((e) => e !== expId) };
      }
      showToast(`Saved ${title ?? 'experience'} to your travel shortlist`);
      return { ...prev, experienceIds: [...prev.experienceIds, expId] };
    });
  };

  const resolveFlight = (id: string | null | undefined, snapshot?: FlightOffer | null) => {
    if (!id) return undefined;
    return getFlightById(id) ?? (snapshot && snapshot.id === id ? snapshot : undefined);
  };

  const selectFlight = (flightId: string | null, flightSnapshot?: FlightOffer | null) => {
    if (flightId && !plan.conciergeServices.flightBookingManaged) {
      showToast('Enable "Flight Ticket Assistance" first to add a flight estimate.');
      return;
    }
    const resolved = flightId ? resolveFlight(flightId, flightSnapshot) : null;
    setPlan((prev) => ({
      ...prev,
      selectedFlightId: flightId,
      selectedFlightSnapshot: flightId ? (flightSnapshot ?? resolved ?? null) : null,
    }));
    if (resolved) {
      showToast(`Added ${resolved.airline} (${resolved.fromCode}→${resolved.toCode}) to your estimate`);
    } else if (!flightId) {
      showToast('Cleared flight selection');
    }
  };

  const toggleConciergeService = (key: keyof ConciergeServices) => {
    setPlan((prev) => {
      const nextVal = !prev.conciergeServices[key];
      const meta = CONCIERGE_SERVICE_CONFIG.find((c) => c.key === key);
      if (!nextVal && key === 'flightBookingManaged') {
        showToast('Flight ticket assistance removed — flight view is now browse-only.');
      } else if (meta) {
        showToast(`${nextVal ? 'Added' : 'Removed'} "${meta.label}" — estimate updated.`);
      }
      return {
        ...prev,
        conciergeServices: { ...prev.conciergeServices, [key]: nextVal },
        selectedFlightId: key === 'flightBookingManaged' && !nextVal ? null : prev.selectedFlightId,
        selectedFlightSnapshot: key === 'flightBookingManaged' && !nextVal ? null : prev.selectedFlightSnapshot,
      };
    });
  };

  const updatePlan = (patch: Partial<TripPlanState>) => {
    setPlan((prev) => ({ ...prev, ...patch }));
  };

  const resetPlan = () => {
    setPlan(DEFAULT_PLAN);
    showToast('Itinerary cleared — start designing your custom India journey');
  };

  const budget: BudgetBreakdown = useMemo(() => {
    const order: TempleId[] = ['tiruvannamalai', 'kumbakonam', 'thanjavur', 'trichy'];
    const activeTempleIds = order.filter((id) => plan.templeIds.includes(id));

    const calcConciergeTotal = (destCount: number) =>
      CONCIERGE_SERVICE_CONFIG.reduce((sum, item) => {
        if (!plan.conciergeServices[item.key]) return sum;
        if (item.unit === 'per-traveler') return sum + item.feeINR * plan.travelers;
        if (item.unit === 'per-temple') return sum + item.feeINR * destCount;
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
        totalRoadDistanceKm: 0,
        flightsTotalINR,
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
    let guidesTotalINR = 0;
    let entryFeesTotalINR = 0;
    let runningDay = 1;
    const daySchedule: DayPlanItem[] = [];

    activeTempleIds.forEach((tid, idx) => {
      const temple = TEMPLES.find((t) => t.id === tid)!;
      const selectedSpots = temple.nearbySpots.filter((s) => plan.spotIds.includes(s.id));
      const spotHours = selectedSpots.reduce((acc, s) => acc + s.recommendedHours, 0);
      const extraSpotDays = spotHours >= 5 ? 1 : spotHours >= 10 ? 2 : 0;

      let driveKm = 0;
      if (idx > 0) {
        driveKm = getInterCityDistanceKm(activeTempleIds[idx - 1], tid);
        totalRoadDistanceKm += driveKm;
      }

      const override = plan.nightsPerTempleOverride[tid];
      const baseDays = Math.max(
        1,
        Math.round((temple.recommendedDays * 0.65 + extraSpotDays * 0.8 + (driveKm > 150 ? 0.45 : 0.1)) * paceFactor)
      );
      const cityDays = override && override >= 1 ? override : Math.min(4, baseDays);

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
          activities.push(
            `Scenic highway drive from ${TEMPLES.find((t) => t.id === activeTempleIds[idx - 1])?.city} (${driveKm} km, approx. ${Math.round((driveKm / 52) * 10) / 10} hrs)`
          );
        }

        if (d === 0) {
          activities.push(`Guided cultural visit to ${temple.name} (${temple.timings.morning})`);
          if (selectedSpots.length > 0 && cityDays === 1) {
            selectedSpots.forEach((s) => activities.push(`Nearby discovery: ${s.name} (${s.distanceKm} km)`));
          } else if (selectedSpots.length > 0) {
            activities.push(`Nearby discovery: ${selectedSpots[0].name} (${selectedSpots[0].distanceKm} km)`);
          }
          if (plan.includeGuide) {
            activities.push(`Storytelling walk exploring ${temple.dynasty} architecture and living traditions`);
          }
        } else {
          const remaining = selectedSpots.slice(d, d + 2);
          if (remaining.length > 0) {
            remaining.forEach((s) =>
              activities.push(`Explore ${s.name} — ${s.distanceKm} km (${s.recommendedHours} hrs)`)
            );
          } else {
            activities.push(`Leisurely morning craft markets, local culinary walk & cultural time in ${temple.city}`);
          }
        }

        daySchedule.push({
          dayNumber: runningDay++,
          title:
            d === 0
              ? `${temple.city}: ${temple.name}`
              : `${temple.city}: Regional Highlights & Culture`,
          city: temple.city,
          templeId: tid,
          activities,
          driveNote: isFirstDayInCity && driveKm > 0 ? `${driveKm} km drive` : undefined,
        });
      }
    });

    const estimatedDays = daySchedule.length;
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
      guidesTotalINR +
      localCabTotalINR +
      foodTotalINR +
      entryFeesTotalINR +
      visaTotalINR +
      conciergeTotalINR;

    return {
      estimatedDays,
      totalRoadDistanceKm,
      flightsTotalINR,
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
    plan.templeIds.length +
    plan.spotIds.length +
    plan.experienceIds.length +
    (plan.conciergeServices.flightBookingManaged && plan.selectedFlightId ? 1 : 0);

  const buildEnquirySummary = () => {
    const selectedTemples = TEMPLES.filter((t) => plan.templeIds.includes(t.id));
    const flight = plan.conciergeServices.flightBookingManaged
      ? resolveFlight(plan.selectedFlightId, plan.selectedFlightSnapshot)
      : undefined;
    const activeServices = CONCIERGE_SERVICE_CONFIG.filter((c) => plan.conciergeServices[c.key]).map(
      (c) => `  • ${c.label}`
    );
    const spotNames = TEMPLES.flatMap((t) =>
      t.nearbySpots.filter((s) => plan.spotIds.includes(s.id)).map((s) => `${s.name} (${s.distanceKm} km)`)
    );

    return [
      'DISCOVER TAMIL NADU — INTERNATIONAL TRAVEL ENQUIRY',
      `Travellers: ${plan.travelers} | Pace: ${plan.pace}`,
      `Preferred Start Date: ${plan.travelDate || 'Flexible'}`,
      `Estimated Duration: ${budget.estimatedDays} Days (~${budget.totalRoadDistanceKm} km overland route)`,
      `Currency: ${currency} | Est. Touring Budget (excl. personal shopping): ${formatPrice(budget.grandTotalINR)} (${formatPrice(budget.perPersonTotalINR)}/person)`,
      '',
      `Selected Destinations (${selectedTemples.length}):`,
      selectedTemples.length > 0
        ? selectedTemples.map((t) => `  • ${t.city} — ${t.name}`).join('\n')
        : '  • Open to expert destination recommendations',
      '',
      `Shortlisted Nearby Attractions (${spotNames.length}):`,
      spotNames.length > 0 ? spotNames.map((n) => `  • ${n}`).join('\n') : '  • None selected yet',
      '',
      `Shortlisted Experiences (${plan.experienceIds.length}):`,
      plan.experienceIds.length > 0 ? plan.experienceIds.map((e) => `  • ${e}`).join('\n') : '  • None selected yet',
      '',
      `Flight Reference:`,
      flight
        ? `  • ${flight.airline} ${flight.flightNumber} (${flight.fromCode} → ${flight.toCode}, ${flight.cabin}) — Est. ${formatPrice(flight.priceINR)}/person`
        : '  • Browse-only / open to route guidance',
      '',
      'Travel Assistance Requested:',
      activeServices.length > 0 ? activeServices.join('\n') : '  • General travel planning enquiry',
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
        toggleExperience,
        selectFlight,
        toggleConciergeService,
        updatePlan,
        resetPlan,
        buildEnquirySummary,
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
