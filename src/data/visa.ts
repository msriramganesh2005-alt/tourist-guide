import type { VisaStep } from '../types';

export const VISA_TIERS = [
  {
    id: 'e-tourist-30d',
    label: '30-Day e-Tourist Visa',
    feeINR: 2100,
    feeUSD: 25,
    validity: '30 Days (Double Entry)',
    bestFor: 'Short Tamil Nadu temple circuits (4–14 days)',
  },
  {
    id: 'e-tourist-1y',
    label: '1-Year e-Tourist Visa',
    feeINR: 3400,
    feeUSD: 40,
    validity: '1 Year (Multiple Entry, max 90 days/visit)',
    bestFor: 'Repeat spiritual travelers & festival visitors',
  },
  {
    id: 'e-tourist-5y',
    label: '5-Year e-Tourist Visa',
    feeINR: 6750,
    feeUSD: 80,
    validity: '5 Years (Multiple Entry)',
    bestFor: 'Frequent cultural & family pilgrimage trips',
  },
  {
    id: 'domestic-indian',
    label: 'Indian Citizen / OCI Cardholder',
    feeINR: 0,
    feeUSD: 0,
    validity: 'No Tourist Visa Needed',
    bestFor: 'Carry Aadhaar, Passport, or OCI booklet',
  },
];

export const VISA_STEPS: VisaStep[] = [
  {
    stepNumber: 1,
    title: 'Check Your Eligibility & Passport Validity',
    subtitle: 'Confirm your country qualifies for the Indian e-Tourist Visa',
    duration: '5 mins',
    details: [
      'Citizens of 165+ countries (USA, UK, EU, Australia, Singapore, Malaysia, Japan, Canada, etc.) are eligible for the streamlined online e-Tourist Visa.',
      'Your passport must have at least 6 months validity from your date of arrival in India and at least 2 blank pages for immigration stamps.',
      'Indian citizens and valid OCI (Overseas Citizen of India) cardholders do not need a tourist visa — simply carry your valid ID or OCI card.',
    ],
    tip: 'Verify your entry airport is e-Visa authorized. Both Chennai (MAA) and Tiruchirappalli (TRZ) are approved e-Visa entry airports for Tamil Nadu.',
    checklistKey: 'passport-check',
  },
  {
    stepNumber: 2,
    title: 'Prepare Digital Documents & Photo',
    subtitle: 'Gather crisp scans before opening the portal to save time',
    duration: '15 mins',
    details: [
      'Passport bio-data page scan (PDF format, 10 KB – 300 KB, clearly readable with no glare).',
      'Recent front-facing passport photograph (JPEG format, 10 KB – 1 MB, white background, square 350×350 px minimum, no glasses).',
      'Confirmed or tentative arrival airport (MAA Chennai or TRZ Trichy) and your first hotel address from our Hotels page.',
      'Return/onward flight itinerary details and emergency contact information.',
    ],
    tip: 'Use our Hotels & Flights pages first to pick your stay and arrival hub — you will need the hotel name, city, and address during the form.',
    checklistKey: 'documents-ready',
  },
  {
    stepNumber: 3,
    title: 'Apply Online on the Official Government Portal',
    subtitle: 'Submit directly at indianvisaonline.gov.in (avoid middlemen)',
    duration: '20 mins',
    details: [
      'Visit only the official Government of India website: https://indianvisaonline.gov.in/evisa/tvoa.html.',
      'Select "e-TOURIST VISA" and choose your duration (30 Days, 1 Year, or 5 Years).',
      'Fill in personal details exactly as printed on your passport, upload your photo & passport PDF, and note your temporary Application ID.',
      'Double-check spelling of your name, passport number, date of birth, and intended arrival airport before submitting.',
    ],
    tip: 'For 30-day e-Tourist visas, apply 4 to 30 days before your arrival date. For 1-year or 5-year visas, you can apply up to 120 days in advance.',
    checklistKey: 'portal-submitted',
  },
  {
    stepNumber: 4,
    title: 'Pay the Official Visa Fee Securely',
    subtitle: 'Fees vary by nationality and season ($10 – $80 USD)',
    duration: '5 mins',
    details: [
      'Pay online using a Visa, MasterCard, or international debit/credit card via the SBIePay or Axis payment gateway on the official portal.',
      'Save the payment confirmation receipt and final 12-character Application ID immediately.',
      'Typical 30-day e-Tourist fee is approx. $25 USD (April–June may offer reduced $10 USD rates for select nationalities; fee-exempt for select countries).',
    ],
    tip: 'Add your visa fee into our Trip Planner budget estimator so your grand total includes immigration costs alongside flights and hotels.',
    checklistKey: 'fee-paid',
  },
  {
    stepNumber: 5,
    title: 'Receive ETA (Electronic Travel Authorization)',
    subtitle: 'Track email and print 2 physical copies',
    duration: '24–72 hrs',
    details: [
      'Most e-Tourist Visas are approved within 24 to 72 hours and emailed to you as a PDF Electronic Travel Authorization (ETA).',
      'Check status anytime on the official portal using your Application ID and passport number.',
      'Verify that the ETA displays "GRANTED" and check every detail matches your passport. Print at least 2 hard copies for boarding and immigration.',
    ],
    tip: 'Carry both a printed ETA copy and a digital PDF on your phone when boarding your flight to Chennai (MAA) or Trichy (TRZ).',
    checklistKey: 'eta-printed',
  },
  {
    stepNumber: 6,
    title: 'Immigration Arrival & Smooth Tamil Nadu Entry',
    subtitle: 'Clear the e-Visa counter at MAA or TRZ',
    duration: '15–35 mins',
    details: [
      'Proceed to the dedicated "e-Visa" immigration lane at Chennai International (MAA) or Tiruchirappalli International (TRZ).',
      'Present your original passport, printed ETA copy, and return ticket; biometric fingerprints and photo are captured at the desk.',
      'After the visa sticker/stamp is placed, collect baggage, grab a prepaid airport taxi or your pre-arranged temple circuit cab, and purchase a local SIM (Airtel/Jio) right at the arrival kiosk.',
    ],
    tip: 'Keep a small amount of Indian Rupees (₹2,000–₹5,000 cash) for temple archana tickets, local flower garlands, footwear counters, and rural tea stops.',
    checklistKey: 'arrival-ready',
  },
];

export const OFFICIAL_VISA_URL = 'https://indianvisaonline.gov.in/evisa/tvoa.html';

export const AUTHORIZED_AIRPORTS = [
  {
    code: 'MAA',
    name: 'Chennai International Airport',
    distanceNote: 'Best hub for Tiruvannamalai (185 km / 4 hrs) & global flights',
    eVisaSupported: true,
  },
  {
    code: 'TRZ',
    name: 'Tiruchirappalli (Trichy) International Airport',
    distanceNote: 'Closest airport to Srirangam (15 km), Thanjavur (58 km) & Kumbakonam (95 km)',
    eVisaSupported: true,
  },
  {
    code: 'CJB',
    name: 'Coimbatore International Airport',
    distanceNote: 'Alternative Western hub for domestic connections',
    eVisaSupported: true,
  },
];

export const VISA_DOCUMENT_CHECKLIST = [
  'Passport with minimum 6 months validity & 2 blank pages',
  'PDF scan of passport bio-data page (10–300 KB)',
  'Digital front-facing photo (JPEG, white background, 350×350px+)',
  'Confirmed or tentative hotel address in Tamil Nadu',
  'Return / onward flight itinerary',
  'Printed copy of approved ETA (2 copies recommended)',
  'Valid international card for official online fee',
  'Travel & medical insurance policy (recommended)',
];
