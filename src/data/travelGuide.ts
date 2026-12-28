import type { TempleId } from '../types';

export interface MonthGuideItem {
  month: string;
  short: string;
  season: 'Ideal' | 'Warm' | 'Monsoon';
  tempC: string;
  tempF: string;
  summary: string;
  festival?: string;
}

export const MONTH_GUIDE: MonthGuideItem[] = [
  {
    month: 'January',
    short: 'Jan',
    season: 'Ideal',
    tempC: '20–29°C',
    tempF: '68–84°F',
    summary: 'Peak cool, dry winter weather — ideal for full-day architecture walks and sunrise hill trails.',
    festival: 'Pongal Harvest Festival & Thyagaraja Aradhana',
  },
  {
    month: 'February',
    short: 'Feb',
    season: 'Ideal',
    tempC: '21–31°C',
    tempF: '70–88°F',
    summary: 'Clear blue skies, comfortable mornings, and lively classical music & temple festivals.',
    festival: 'Maha Shivaratri, Natyanjali & Masi Magam',
  },
  {
    month: 'March',
    short: 'Mar',
    season: 'Ideal',
    tempC: '23–34°C',
    tempF: '73–93°F',
    summary: 'Pleasant early mornings and golden evenings; plan indoor galleries or river breezes midday.',
    festival: 'Panguni Uthiram Chariot Festivals',
  },
  {
    month: 'April',
    short: 'Apr',
    season: 'Warm',
    tempC: '26–37°C',
    tempF: '79–99°F',
    summary: 'Warm sunny days — start visits at sunrise and enjoy grand annual temple car processions.',
    festival: 'Chithirai Festival (Thanjavur & Tiruvannamalai)',
  },
  {
    month: 'May',
    short: 'May',
    season: 'Warm',
    tempC: '27–39°C',
    tempF: '81–102°F',
    summary: 'Hottest month across the plains; ideal for pairing short dawn visits with cooler hill stations.',
    festival: 'Chitra Pournami Full Moon Walk',
  },
  {
    month: 'June',
    short: 'Jun',
    season: 'Warm',
    tempC: '27–37°C',
    tempF: '81–99°F',
    summary: 'Breezy southwest winds moderate temperatures; fewer international crowds at major monuments.',
  },
  {
    month: 'July',
    short: 'Jul',
    season: 'Warm',
    tempC: '26–36°C',
    tempF: '79–97°F',
    summary: 'Lush green paddy fields return along the Kaveri river delta with vibrant cultural life.',
    festival: 'Aadi Perukku River Celebration',
  },
  {
    month: 'August',
    short: 'Aug',
    season: 'Warm',
    tempC: '25–35°C',
    tempF: '77–95°F',
    summary: 'Refreshing occasional evening showers and serene golden sunsets over temple tanks.',
  },
  {
    month: 'September',
    short: 'Sep',
    season: 'Monsoon',
    tempC: '24–34°C',
    tempF: '75–93°F',
    summary: 'Transition into green season — crisp after-rain photography and peaceful unhurried sites.',
    festival: 'Navaratri Classical Music & Doll Displays',
  },
  {
    month: 'October',
    short: 'Oct',
    season: 'Monsoon',
    tempC: '23–31°C',
    tempF: '73–88°F',
    summary: 'Northeast rains refresh the landscape; carry a light umbrella and enjoy cooler afternoons.',
    festival: 'Deepavali (Festival of Lights) Season',
  },
  {
    month: 'November',
    short: 'Nov',
    season: 'Ideal',
    tempC: '22–29°C',
    tempF: '72–84°F',
    summary: 'Fresh cool air, vivid greenery, and dramatic twilight clouds — a favourite for photographers.',
    festival: 'Karthigai Deepam Hill Beacon (Nov/Dec)',
  },
  {
    month: 'December',
    short: 'Dec',
    season: 'Ideal',
    tempC: '20–28°C',
    tempF: '68–82°F',
    summary: 'Best overall weather of the year, peak classical music & dance season across Tamil Nadu.',
    festival: 'Vaikunta Ekadasi & Margazhi Music Season',
  },
];

export interface TravellerFAQItem {
  id: string;
  category: 'Safety & Health' | 'Culture & Dress' | 'Logistics' | 'Planning';
  question: string;
  answer: string;
}

export const TRAVELLER_FAQS: TravellerFAQItem[] = [
  {
    id: 'faq-1',
    category: 'Planning',
    question: 'What is the best time of year for foreign visitors to explore Tamil Nadu?',
    answer:
      'November through March offers the most comfortable weather (20–31°C / 68–88°F), gentle sunshine, and the richest calendar of music, dance, and temple festivals. Early mornings (6:00–10:30 AM) and late afternoons (4:00–7:00 PM) are ideal in every season.',
  },
  {
    id: 'faq-2',
    category: 'Safety & Health',
    question: 'Is drinking water safe, and how should I approach local food?',
    answer:
      'Stick to sealed bottled water or filtered water provided by trusted dining spots and your guide. South Indian vegetarian dishes cooked fresh on demand (like crisp dosa, idli, and steaming sambar) are widely loved and very gentle on the stomach — just ask for "mild spice" when ordering.',
  },
  {
    id: 'faq-3',
    category: 'Culture & Dress',
    question: 'What should I wear when visiting temples and heritage towns?',
    answer:
      'Lightweight, breathable cotton or linen clothing that covers shoulders and knees is appreciated everywhere (e.g., loose trousers, long skirts, or casual shirts). Bring a pair of thin socks for walking comfortably on sun-warmed stone courtyards after leaving footwear at the entrance.',
  },
  {
    id: 'faq-4',
    category: 'Culture & Dress',
    question: 'Can non-Hindu international visitors enter these temples?',
    answer:
      'Yes — all four cities warmly welcome international visitors into their magnificent outer courtyards, pillared halls, sculptural galleries, and festival spaces. At a few inner sanctums, signs clearly indicate restricted areas; your guide ensures a respectful, seamless visit everywhere.',
  },
  {
    id: 'faq-5',
    category: 'Logistics',
    question: 'Which power plugs, voltage, and SIM cards work in India?',
    answer:
      'India uses 230V / 50Hz electricity with Type C, D, and M sockets (carry a universal travel adapter). Prepaid tourist SIM cards from Airtel or Jio are easy to arrange right at Chennai (MAA) or Trichy (TRZ) arrival counters — bring your passport copy and e-Visa ETA.',
  },
  {
    id: 'faq-6',
    category: 'Logistics',
    question: 'How do payments and tipping work across southern India?',
    answer:
      'International Visa/Mastercard work in larger restaurants and city shops, while small cash notes (₹100, ₹200, ₹500) are essential for temple flower offerings, rural tea stalls, footwear counters, and local tips. Tipping is appreciated rather than mandatory — roughly 10% at sit-down dining or modest daily thanks for drivers and guides.',
  },
  {
    id: 'faq-7',
    category: 'Safety & Health',
    question: 'Is southern India safe and comfortable for solo or senior travellers?',
    answer:
      'Tamil Nadu is widely regarded as one of India’s calmest, most welcoming, and culturally respectful regions. Our itineraries favour unhurried pacing, shaded rest breaks, private air-conditioned vehicles, and English-speaking local companions who stay reachable throughout your trip.',
  },
  {
    id: 'faq-8',
    category: 'Planning',
    question: 'Are any destinations physically demanding or steep?',
    answer:
      'Brihadeeswarar (Thanjavur), Adi Kumbeswarar & Airavatesvara (Kumbakonam), and Srirangam (Trichy) are mostly flat and walkable. Rockfort Temple in Trichy involves 437 rock-cut steps, and Tiruvannamalai’s hill caves include stone stairs — both are optional and easily adjusted to your comfort level.',
  },
];

export interface FamousFoodItem {
  name: string;
  cityId: TempleId;
  spice: 'Mild' | 'Gentle' | 'Medium';
  dietary: 'Vegetarian' | 'Vegan-Friendly' | 'Sweet / Dessert' | 'Beverage';
  bestTime: string;
  description: string;
  image: string;
}

export const FAMOUS_FOODS: FamousFoodItem[] = [
  // KUMBAKONAM
  {
    name: 'Kumbakonam Degree Filter Coffee',
    cityId: 'kumbakonam',
    spice: 'Mild',
    dietary: 'Beverage',
    bestTime: 'Morning or 4:30 PM',
    description:
      'Famous nationwide — freshly roasted Arabica coffee decoction frothed high between a gleaming brass tumbler and dabarah using rich farm milk.',
    image: './images/filter-coffee.jpg',
  },
  {
    name: 'Kumbakonam Kadappa',
    cityId: 'kumbakonam',
    spice: 'Gentle',
    dietary: 'Vegetarian',
    bestTime: 'Breakfast',
    description:
      'A signature creamy lentil, potato, and freshly ground coconut gravy flavored delicately with fennel and star anise — paired with fluffy idli or crisp dosa.',
    image: './images/dosa-idli-breakfast.jpg',
  },
  {
    name: 'Traditional Banana-Leaf Sadhya',
    cityId: 'kumbakonam',
    spice: 'Gentle',
    dietary: 'Vegetarian',
    bestTime: 'Lunch (12–2 PM)',
    description:
      'A celebratory midday meal served on a fresh green banana leaf with aromatic rice, tangy sambar, comforting rasam, crispy papadam, and seasonal vegetable curries.',
    image: './images/culinary-feast.jpg',
  },
  {
    name: 'Kumbakonam Adhirasam',
    cityId: 'kumbakonam',
    spice: 'Mild',
    dietary: 'Sweet / Dessert',
    bestTime: 'Festival Snack',
    description:
      'Heritage doughnut-like festival sweet made from fermented rice flour, dark palm jaggery, cardamom, and toasted sesame — crisp outside and warmly chewy inside.',
    image: './images/south-indian-sweets.jpg',
  },

  // THANJAVUR
  {
    name: 'Thiruvaiyaru Ashoka Halwa',
    cityId: 'thanjavur',
    spice: 'Mild',
    dietary: 'Sweet / Dessert',
    bestTime: 'Afternoon Treat',
    description:
      'A royal golden dessert invented along the Kaveri banks near Thanjavur — silky slow-cooked yellow moong lentils, fragrant ghee, saffron, and roasted cashews.',
    image: './images/south-indian-sweets.jpg',
  },
  {
    name: 'Thanjavur Thavala Adai',
    cityId: 'thanjavur',
    spice: 'Gentle',
    dietary: 'Vegetarian',
    bestTime: 'Evening Tiffin',
    description:
      'A crispy, thick heirloom savoury pancake made from stone-ground rice, lentils, grated coconut, and gentle pepper — served hot with cooling coconut chutney.',
    image: './images/dosa-idli-breakfast.jpg',
  },
  {
    name: 'Kaveri Delta Lemon & Tamarind Rice',
    cityId: 'thanjavur',
    spice: 'Gentle',
    dietary: 'Vegan-Friendly',
    bestTime: 'Midday Meal',
    description:
      'Sun-bright heritage rice dishes tossed with roasted peanuts, curry leaves, turmeric, and toasted mustard seeds — naturally gluten-free and traveller-friendly.',
    image: './images/tamarind-lemon-rice.jpg',
  },
  {
    name: 'Elaneer Payasam (Tender Coconut Dessert)',
    cityId: 'thanjavur',
    spice: 'Mild',
    dietary: 'Sweet / Dessert',
    bestTime: 'Chilled Dessert',
    description:
      'Refreshing velvety chilled dessert blended from silky young coconut pulp, sweet coconut water, milk, and a whisper of cardamom — beloved after warm sightseeing.',
    image: './images/neer-mor-drinks.jpg',
  },

  // TRICHY / SRIRANGAM
  {
    name: 'Srirangam Temple Puliyodarai',
    cityId: 'trichy',
    spice: 'Gentle',
    dietary: 'Vegan-Friendly',
    bestTime: 'Morning / Lunch',
    description:
      'Iconic sacred tamarind rice infused with aged tamarind, roasted fenugreek, black sesame, and crunchy peanuts — deeply aromatic and balanced.',
    image: './images/tamarind-lemon-rice.jpg',
  },
  {
    name: 'Manapparai Murukku',
    cityId: 'trichy',
    spice: 'Mild',
    dietary: 'Vegan-Friendly',
    bestTime: 'Afternoon Crunch',
    description:
      'Light, airy hand-twisted spiral rice crackers famed across southern India for their unmistakable crispness and subtle cumin aroma — ideal road-trip snack.',
    image: './images/tamarind-lemon-rice.jpg',
  },
  {
    name: 'Sakkarai Pongal (Sweet Jaggery Rice)',
    cityId: 'trichy',
    spice: 'Mild',
    dietary: 'Sweet / Dessert',
    bestTime: 'Morning Offering',
    description:
      'Comforting warm rice and moong dal simmered in rich organic jaggery, pure ghee, plump raisins, edible camphor, and golden cashews.',
    image: './images/south-indian-sweets.jpg',
  },
  {
    name: 'Crispy Ghee Roast Dosa & Mini Idli',
    cityId: 'trichy',
    spice: 'Gentle',
    dietary: 'Vegetarian',
    bestTime: 'Breakfast / Dinner',
    description:
      'Paper-thin golden fermented rice crepe drizzled with clarified butter, paired with bite-sized steamed rice cakes soaking in mild, fragrant lentil broth.',
    image: './images/dosa-idli-breakfast.jpg',
  },

  // TIRUVANNAMALAI
  {
    name: 'Arunachala Ragi Kali & Organic Breakfast',
    cityId: 'tiruvannamalai',
    spice: 'Mild',
    dietary: 'Vegan-Friendly',
    bestTime: 'Early Morning',
    description:
      'Nourishing slow-steamed finger-millet dishes served across peaceful ashram-lane cafés alongside fresh tropical fruit bowls and herbal ginger tea.',
    image: './images/dosa-idli-breakfast.jpg',
  },
  {
    name: 'Millet Pongal & Fresh Coconut Chutney',
    cityId: 'tiruvannamalai',
    spice: 'Mild',
    dietary: 'Vegetarian',
    bestTime: 'Breakfast',
    description:
      'A soothing savoury porridge of golden moong lentils, whole black peppercorns, cumin, and curry leaves — gentle, warming, and ideal before a morning walk.',
    image: './images/dosa-idli-breakfast.jpg',
  },
  {
    name: 'Neer Mor (Spiced Cooling Buttermilk)',
    cityId: 'tiruvannamalai',
    spice: 'Mild',
    dietary: 'Beverage',
    bestTime: 'Midday Refreshment',
    description:
      'Chilled traditional whisked yogurt drink lightened with water, grated ginger, fresh coriander, and lime — Tamil Nadu’s classic natural hydrator.',
    image: './images/neer-mor-drinks.jpg',
  },
  {
    name: 'Rose Milk & Fresh Sugarcane Juice',
    cityId: 'tiruvannamalai',
    spice: 'Mild',
    dietary: 'Beverage',
    bestTime: 'Late Afternoon',
    description:
      'Cooling floral chilled milk and freshly pressed ginger-lime sugarcane juice enjoyed around quiet bazaar lanes after dusk lamp ceremonies.',
    image: './images/neer-mor-drinks.jpg',
  },
];

export function getFoodsByCity(cityId: TempleId) {
  return FAMOUS_FOODS.filter((f) => f.cityId === cityId);
}
