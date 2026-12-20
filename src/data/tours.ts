export type WalkCategory = 'all' | 'heritage' | 'markets' | 'coast_rail';

export type MotifKey =
  | 'rail'
  | 'bazaar'
  | 'fort'
  | 'cst'
  | 'workshops'
  | 'antiques'
  | 'art'
  | 'shore'
  | 'boats';

export interface WalkGalleryPhoto {
  src: string;
  alt: string;
  caption: string;
  objectPosition?: 'center' | 'top' | 'bottom';
}

export interface WalkRoute {
  id: string;
  index: string;
  title: string;
  zone: string;
  category: Exclude<WalkCategory, 'all'>;
  categoryLabel: string;
  duration: string;
  bestTime: string;
  pace: string;
  summary: string;
  description: string;
  highlights: string[];
  meetingArea: string;
  stationFinish: string;
  image: string;
  imageAlt: string;
  gallery: WalkGalleryPhoto[];
  motif: MotifKey;
  featured?: boolean;
}

export interface FoodTrail {
  id: string;
  index: string;
  title: string;
  neighbourhood: string;
  focus: string;
  duration: string;
  detail: string;
  whatToExpect: string;
  note: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export interface WalkStep {
  number: string;
  title: string;
  description: string;
}

export interface GuestMoment {
  id: string;
  image: string;
  alt: string;
  place: string;
  caption: string;
}

export const CONTACT = {
  brand: 'Backstreet Bombay',
  fullName: 'Backstreet Bombay Tour',
  domain: 'https://backstreetbombaytour.com',
  domainLabel: 'backstreetbombaytour.com',
  email: 'backstreetbombaytours@gmail.com',
  phoneDisplay: '+91 77000 44164',
  phoneHref: 'tel:+917700044164',
  whatsappBase: 'https://wa.me/917700044164',
  defaultWhatsappText: "Hello, I'd like to ask about a walk.",
};

export const HERO_IMAGE = {
  src: '/src/assets/images/real/girgaon-lane-hero.webp',
  alt: 'Girgaon lane at dusk in South Mumbai, warm lights over a street chai cart beneath balconies and string lights',
  caption: 'Girgaon, after dusk',
};

export const LANDMARK_IMAGE = {
  src: '/src/assets/images/real/chowpatty-evening.webp',
  alt: 'The Taj Mahal Palace façade in South Mumbai at dusk with pigeons gathered along Apollo Bunder',
  caption: 'Apollo Bunder, South Mumbai',
};

export const GUIDE_IMAGE = {
  src: '/src/assets/images/real/guide-profile.webp',
  alt: 'The local guide from Backstreet Bombay Tour standing at the Gateway of India in golden morning light',
  caption: 'Gateway of India, South Mumbai',
};

export const WALK_CATEGORIES: { id: WalkCategory; label: string }[] = [
  { id: 'all', label: 'All Walks' },
  { id: 'heritage', label: 'Heritage & Art' },
  { id: 'markets', label: 'Markets & Craft' },
  { id: 'coast_rail', label: 'Rail & Coast' },
];

export const WALKS: WalkRoute[] = [
  {
    id: 'cst-precinct',
    index: '01',
    title: 'CST Precinct',
    zone: 'Fort & Bori Bunder',
    category: 'heritage',
    categoryLabel: 'Heritage & Art',
    duration: '2.5 hrs',
    bestTime: 'Early morning',
    pace: 'Easy · Flat pavements',
    summary: 'Take in the station’s stonework and the movement of its surrounding streets.',
    description:
      'Start while the morning light catches the carved basalt and sandstone arches around Mumbai’s historic railway terminus. From commuter flows to quieter civic squares and Irani cafés tucked off the main road, this route reads the heart of South Mumbai on foot.',
    highlights: [
      'Gothic stonework and sculpted façade details around the terminus',
      'Morning rhythm of commuters stepping off suburban and long-distance platforms',
      'Shaded stone colonnades and heritage civic buildings along Dadabhai Naoroji Road',
      'A pause for chai and bun maska at a nearby neighbourhood café',
    ],
    meetingArea: 'South Mumbai terminus square',
    stationFinish: 'Chhatrapati Shivaji Terminus (CST)',
    image: '/src/assets/images/real/cst-precinct.webp',
    imageAlt: 'Ornate stonework of Chhatrapati Shivaji Terminus in Mumbai with yellow-and-black taxis passing out front',
    gallery: [
      {
        src: '/src/assets/images/real/cst-precinct.webp',
        alt: 'Ornate stonework of Chhatrapati Shivaji Terminus with yellow-and-black taxis passing out front',
        caption: 'Chhatrapati Shivaji Terminus façade & Kaali Peeli taxis',
      },
      {
        src: '/src/assets/images/walk_cst_fort_1797773971738.jpg',
        alt: 'Shaded sandstone Gothic arches and colonnade walkway leading toward CST in morning light',
        caption: 'Morning light under the stone colonnades facing the terminus',
      },
      {
        src: '/src/assets/images/real/mumbai-local.webp',
        alt: 'Commuters waiting along a Mumbai suburban railway platform beside an arriving train',
        caption: 'Suburban commuter flow inside the station precinct',
      },
      {
        src: '/src/assets/images/route_irani_cafe_table_1797777858885.jpg',
        alt: 'Classic Irani café interior with marble-topped table, cutting chai and buttered bun maska',
        caption: 'Chai and bun maska pause at a heritage Irani café nearby',
      },
    ],
    motif: 'cst',
    featured: true,
  },
  {
    id: 'worli-fishing-village',
    index: '02',
    title: 'Worli fishing village',
    zone: 'Worli Koliwada',
    category: 'coast_rail',
    categoryLabel: 'Rail & Coast',
    duration: '2.5 hrs',
    bestTime: 'Late afternoon',
    pace: 'Easy · Coastal lanes',
    summary: 'Explore the shore-side lanes, boats and fishing life of Worli Koliwada.',
    description:
      'Step away from the arterial roads into one of the city’s oldest coastal settlements. Painted wooden boats line the calm morning water, nets dry in the sea breeze, and narrow lanes open unexpectedly onto views across the bay.',
    highlights: [
      'Working boat landings and painted wooden vessels along the shoreline',
      'Net-mending yards and everyday routines of the Koli community',
      'Tightly woven village lanes contrasting with the coastal skyline',
      'Sea-edge light looking toward the Bandra–Worli Sea Link',
    ],
    meetingArea: 'Worli Koliwada entrance lane',
    stationFinish: 'Main road taxi stand toward Dadar / Lower Parel',
    image: '/src/assets/images/real/worli-fishing-village.webp',
    imageAlt: 'Painted wooden fishing boats moored in calm water at Worli Koliwada with the Bandra–Worli Sea Link in the mist',
    gallery: [
      {
        src: '/src/assets/images/real/worli-fishing-village.webp',
        alt: 'Painted wooden fishing boats moored in calm water looking toward the Bandra–Worli Sea Link',
        caption: 'Moored Koli boats looking out to the Bandra–Worli Sea Link',
      },
      {
        src: '/src/assets/images/walk_worli_coast_1797773974583.jpg',
        alt: 'Wooden fishing boats and drying nets along the basalt stones of Worli Koliwada shoreline',
        caption: 'Shoreline landings, drying nets and working vessels at low tide',
      },
      {
        src: '/src/assets/images/real/walk-mohammed-ali-road.webp',
        alt: 'Fish vendor weighing the day’s fresh catch in front of buyers at a busy Mumbai market',
        caption: 'Morning catch auction and local seafood trade',
      },
      {
        src: '/src/assets/images/real/guest-seafront.webp',
        alt: 'Small group of guests walking along the Mumbai seafront kerb at dusk',
        caption: 'Evening sea breeze finishing out along the bayfront',
      },
    ],
    motif: 'boats',
  },
  {
    id: 'chor-bazaar',
    index: '03',
    title: 'Chor Bazaar',
    zone: 'Mutton Street',
    category: 'markets',
    categoryLabel: 'Markets & Craft',
    duration: '2 hrs',
    bestTime: 'Late morning',
    pace: 'Unhurried · Dense lanes',
    summary: 'Browse a dense market world of old objects, busy stalls and close-set lanes.',
    description:
      'Navigate the narrow lanes around Mutton Street where brass lamps, teak carvings, vintage clocks, film posters, and hardware parts sit shoulder to shoulder. A walk focused on observing craft, restoration, and trade.',
    highlights: [
      'Timber-framed antique shops stocked with brassware, clocks, and carved frames',
      'Small repair workshops tucked behind main shopfronts',
      'Everyday banter and bargaining customs of a century-old bazaar',
      'Connections to the surrounding neighbourhoods of Bhendi Bazaar and Girgaon',
    ],
    meetingArea: 'Mohammed Ali Road side corner',
    stationFinish: 'Grant Road / Charni Road',
    image: '/src/assets/images/real/chor-bazaar.webp',
    imageAlt: 'A shopkeeper standing beside restored carved wooden chairs along the narrow lanes of Chor Bazaar in Mumbai',
    gallery: [
      {
        src: '/src/assets/images/real/chor-bazaar.webp',
        alt: 'A shopkeeper standing beside restored carved wooden chairs along Mutton Street',
        caption: 'Furniture restorer and carved chairs along Mutton Street',
        objectPosition: 'top',
      },
      {
        src: '/src/assets/images/walk_chor_bazaar_1797773971623.jpg',
        alt: 'Antique shopfront stocked with vintage brass oil lamps, carved teak frames and copper vessels',
        caption: 'Brass oil lamps, copperware and teak frames inside an antique corner',
      },
      {
        src: '/src/assets/images/real/old-shopfronts.webp',
        alt: 'Locals conversing outside vintage painted electrical and grocery shopfronts',
        caption: 'Older neighbourhood corners and trade signboards nearby',
      },
      {
        src: '/src/assets/images/real/street-snacks.webp',
        alt: 'Street food vendor lifting freshly fried snacks out of a steaming kadhai',
        caption: 'Warm snacks fried fresh along the side lanes of Bhendi Bazaar',
      },
    ],
    motif: 'antiques',
  },
  {
    id: 'mumbai-local',
    index: '04',
    title: 'Mumbai local',
    zone: 'Suburban Rail Corridor',
    category: 'coast_rail',
    categoryLabel: 'Rail & Coast',
    duration: '2.5 hrs',
    bestTime: 'Mid-morning',
    pace: 'Moderate · Rail & walking',
    summary: 'Ride the city’s everyday rail and explore the street life around its stations.',
    description:
      'Experience the suburban train network outside peak rush hours to understand how the island city moves. Pair a short rail hop with station-side lanes, newspaper stalls, flower vendors, and neighbourhood tea counters.',
    highlights: [
      'Short off-peak journey on Mumbai’s historic suburban rail line',
      'Ticket-window, footbridge, and platform customs explained first-hand',
      'Immediate contrast between distinct station neighbourhoods',
      'Local street snack stop steps from the exit platform',
    ],
    meetingArea: 'Agreed South Mumbai station forecourt',
    stationFinish: 'Churchgate or CST corridor',
    image: '/src/assets/images/real/mumbai-local.webp',
    imageAlt: 'Commuters waiting along a busy Mumbai suburban railway station platform beside a local train',
    gallery: [
      {
        src: '/src/assets/images/real/mumbai-local.webp',
        alt: 'Commuters waiting along a busy Mumbai suburban railway station platform',
        caption: 'Everyday platform rhythm along Mumbai’s suburban rail network',
      },
      {
        src: '/src/assets/images/route_mumbai_local_view_1797777857312.jpg',
        alt: 'Cream-and-purple Mumbai local train paused beneath an old Victorian cast-iron station roof',
        caption: 'Heritage cast-iron train shed and hanging indicator boards',
      },
      {
        src: '/src/assets/images/real/old-shopfronts.webp',
        alt: 'Locals gathered outside small ground-floor shops just off a station lane',
        caption: 'Neighbourhood shopfronts steps beyond the exit bridge',
      },
      {
        src: '/src/assets/images/real/walk-irani-cafe.webp',
        alt: 'Vendor passing a chilled glass over the counter inside a small Mumbai drink stall',
        caption: 'Quick refreshment pause at a station-side drink stall',
      },
    ],
    motif: 'rail',
  },
  {
    id: 'mumbai-bazaar',
    index: '05',
    title: 'Mumbai Bazaar',
    zone: 'Crawford & Kalbadevi',
    category: 'markets',
    categoryLabel: 'Markets & Craft',
    duration: '2.5 hrs',
    bestTime: 'Morning',
    pace: 'Easy · Lively streets',
    summary: 'Follow close-packed lanes, shopfronts and the everyday trade of a Mumbai bazaar.',
    description:
      'From wholesale cloth alleys to brass utensils, spice merchants, and hand-pushed delivery carts, Mumbai’s older bazaars operate on trust, specialization, and centuries of rhythm. Each turn shifts scent, sound, and trade.',
    highlights: [
      'Wholesale market streets organized by single trades and goods',
      'Old painted signboards, wooden staircases, and narrow loft offices',
      'Handcarts, porters, and the choreography of lane-width logistics',
      'A mid-walk stop for cold drink or savoury street snacks',
    ],
    meetingArea: 'Near Crawford Market north gate',
    stationFinish: 'Marine Lines / Masjid',
    image: '/src/assets/images/real/mumbai-bazaar.webp',
    imageAlt: 'Vendor weighing produce under warm hanging lamps inside a bustling covered Mumbai bazaar',
    gallery: [
      {
        src: '/src/assets/images/real/mumbai-bazaar.webp',
        alt: 'Vendor weighing goods beneath warm hanging lamps inside a covered bazaar',
        caption: 'Close-packed stalls illuminated inside the market hall',
      },
      {
        src: '/src/assets/images/route_crawford_market_1797777858358.jpg',
        alt: 'Norman-Gothic sandstone clock tower and archway entrance of Crawford Market with flower sellers',
        caption: 'Crawford Market archway and morning marigold sellers',
      },
      {
        src: '/src/assets/images/real/food-lalbaug-spices.webp',
        alt: 'Open burlap sacks brimming with dried chillies, turmeric and whole spices',
        caption: 'Whole spices and dried chillies sold by weight',
      },
      {
        src: '/src/assets/images/real/street-snacks.webp',
        alt: 'Vendor preparing sizzling street snacks along a crowded market lane',
        caption: 'Savoury street snacks cooked fresh between market alleys',
      },
    ],
    motif: 'bazaar',
  },
  {
    id: 'fort-heritage-district',
    index: '06',
    title: 'Fort Heritage District',
    zone: 'Horniman Circle & Ballard',
    category: 'heritage',
    categoryLabel: 'Heritage & Art',
    duration: '2.5 hrs',
    bestTime: 'Morning or late afternoon',
    pace: 'Easy · Shaded arcades',
    summary: 'Read the district through old façades, shaded streets and changing city life.',
    description:
      'Trace the line where Mumbai’s old fort walls once stood through crescent-shaped squares, bookstalls, heritage banks, print shops, and quiet upper-floor offices adapting to a newer city.',
    highlights: [
      'Horniman Circle’s quiet tree-lined geometry and surrounding stone arcades',
      'Second-hand bookstalls and independent stationery lanes',
      'Contrasts between Indo-Saracenic, Neo-Gothic, and Art Deco façades',
      'Small courtyards and cafés frequented by lawyers, writers, and merchants',
    ],
    meetingArea: 'Horniman Circle garden edge',
    stationFinish: 'Churchgate / CST',
    image: '/src/assets/images/real/fort-heritage.webp',
    imageAlt: 'Historic Brady House façade in Mumbai’s Fort Heritage District photographed with passing cyclist and street truck',
    gallery: [
      {
        src: '/src/assets/images/real/fort-heritage.webp',
        alt: 'Historic Brady House façade in Fort Heritage District with a passing cyclist',
        caption: 'Brady House and surrounding commercial façades in Fort',
      },
      {
        src: '/src/assets/images/route_horniman_circle_1797777858866.jpg',
        alt: 'Curved neoclassical stone arcades and banyan trees around Horniman Circle',
        caption: 'Horniman Circle’s shaded crescent colonnades',
      },
      {
        src: '/src/assets/images/walk_cst_fort_1797773971738.jpg',
        alt: 'Morning shadows falling across carved Gothic arches on the Fort walkway',
        caption: 'Carved basalt stonework along the old fort boundary',
      },
      {
        src: '/src/assets/images/route_irani_cafe_table_1797777858885.jpg',
        alt: 'Irani café table with warm bun maska and milky chai inside a checkered-tile room',
        caption: 'A quiet pause inside a century-old Fort café',
      },
    ],
    motif: 'fort',
  },
  {
    id: 'dharavi-workshops',
    index: '07',
    title: 'Dharavi workshops',
    zone: 'Dharavi',
    category: 'markets',
    categoryLabel: 'Markets & Craft',
    duration: '2.5 hrs',
    bestTime: 'Morning or afternoon',
    pace: 'Moderate · Working lanes',
    summary: 'Walk a working neighbourhood shaped by workshops, skill and daily enterprise.',
    description:
      'A respectful, small-group walk centred on craft and everyday industry—pottery kilns, leather ateliers, embroidery units, recycling collectives, and neighbourhood bakeries run by families who live above their workshops.',
    highlights: [
      'Traditional Kumbharwada pottery yard and clay-shaping lanes',
      'Small-scale workshops focused on repair, reuse, and material craft',
      'Respectful, no-rush observation guided by long-standing local familiarity',
      'Everyday bakeries and residential alleys alongside working spaces',
    ],
    meetingArea: 'Mahim / Sion station side',
    stationFinish: 'Mahim or Matunga Road',
    image: '/src/assets/images/real/dharavi-workshops.webp',
    imageAlt: 'Close-up of a potter’s hands shaping wet clay on a spinning wheel inside a local workshop',
    gallery: [
      {
        src: '/src/assets/images/real/dharavi-workshops.webp',
        alt: 'Close-up of a potter’s hands shaping wet clay on a spinning wheel',
        caption: 'Clay thrown by hand in a family workshop',
      },
      {
        src: '/src/assets/images/route_dharavi_pottery_1797777859293.jpg',
        alt: 'Rows of handmade terracotta clay pots drying in morning sun in Kumbharwada',
        caption: 'Terracotta vessels laid out to dry in the Kumbharwada courtyard',
      },
      {
        src: '/src/assets/images/real/walk-chawl-courtyard.webp',
        alt: 'Inner residential courtyard lined with painted wooden shutters and overhead laundry lines',
        caption: 'Everyday living spaces woven directly beside workshops',
      },
      {
        src: '/src/assets/images/real/old-shopfronts.webp',
        alt: 'Small ground-floor trade shops and neighbours chatting along a narrow lane',
        caption: 'Neighbourhood corner shops linking the workshop alleys',
      },
    ],
    motif: 'workshops',
  },
  {
    id: 'kala-ghoda',
    index: '08',
    title: 'Kala Ghoda',
    zone: 'South Mumbai Art District',
    category: 'heritage',
    categoryLabel: 'Heritage & Art',
    duration: '2 hrs',
    bestTime: 'Morning or twilight',
    pace: 'Easy · Compact loop',
    summary: 'Find public art and street details among the district’s distinctive buildings.',
    description:
      'A compact neighbourhood loop weaving together basalt galleries, stone verandas, independent boutiques, bookshops, and quiet side streets just north of Colaba.',
    highlights: [
      'Street-level sculptures, cast-iron railings, and historic doorway carvings',
      'Independent gallery facades and architectural layers along Rope Walk Lane',
      'Quiet reading spots and long-standing Irani & filter-coffee rooms',
      'Stories of how an old crescent precinct became an arts district',
    ],
    meetingArea: 'Kala Ghoda junction corner',
    stationFinish: 'Churchgate',
    image: '/src/assets/images/kala_ghoda_mumbai_1797774687454.jpg',
    imageAlt: 'Shaded cobbled street in Mumbai’s Kala Ghoda art precinct lined with basalt stone buildings, banyan trees and a black-and-yellow taxi',
    gallery: [
      {
        src: '/src/assets/images/kala_ghoda_mumbai_1797774687454.jpg',
        alt: 'Shaded cobbled lane in Kala Ghoda art precinct with basalt heritage verandas and a taxi',
        caption: 'Gallery doorways and banyan shade along Kala Ghoda’s cobbled lanes',
      },
      {
        src: '/src/assets/images/route_horniman_circle_1797777858866.jpg',
        alt: 'Neoclassical stone arcades around Horniman Circle just north of the art district',
        caption: 'Connecting stone arcades walking up toward Horniman Circle',
      },
      {
        src: '/src/assets/images/real/chowpatty-evening.webp',
        alt: 'Taj Mahal Palace façade and pigeons at Apollo Bunder at dusk',
        caption: 'Apollo Bunder and the harbour edge just south of the precinct',
      },
      {
        src: '/src/assets/images/route_irani_cafe_table_1797777858885.jpg',
        alt: 'Marble-topped café table with chai and bun maska beneath shuttered windows',
        caption: 'Afternoon chai pause inside a classic South Mumbai café',
      },
    ],
    motif: 'art',
  },
  {
    id: 'chowpatty',
    index: '09',
    title: 'Chowpatty',
    zone: 'Girgaon Shoreline',
    category: 'coast_rail',
    categoryLabel: 'Rail & Coast',
    duration: '2 hrs',
    bestTime: 'Late afternoon into dusk',
    pace: 'Easy · Flat promenade',
    summary: 'Meet the lively edge of the city where promenade and shoreline fill up.',
    description:
      'Pair the lived-in lanes of Girgaon with the evening tide along Girgaon Chowpatty. Watch the city step outside after work—families on the sand, dusk lamps coming on, and classic street snacks along the edge of the bay.',
    highlights: [
      'Transition from quiet Girgaon wadi lanes onto the open bayfront',
      'Late-afternoon sea breeze along Marine Drive’s sweeping curve',
      'Traditional beachside snacks and cooling drinks at sunset',
      'How Mumbaikars share the shoreline across generations every evening',
    ],
    meetingArea: 'Girgaon back lane near Opera House',
    stationFinish: 'Charni Road',
    image: '/src/assets/images/chowpatty_shoreline_1797774689448.jpg',
    imageAlt: 'Golden sunset over Girgaon Chowpatty beach and the sweeping curve of Marine Drive in South Mumbai',
    gallery: [
      {
        src: '/src/assets/images/chowpatty_shoreline_1797774689448.jpg',
        alt: 'Golden sunset over Girgaon Chowpatty beach and the sweeping curve of Marine Drive',
        caption: 'Sunset tide along Girgaon Chowpatty beach',
      },
      {
        src: '/src/assets/images/route_marine_drive_promenade_1797777858886.jpg',
        alt: 'Pastel Art Deco buildings and walkers gathered along the Marine Drive promenade',
        caption: 'Art Deco seafront and evening promenade at Marine Drive',
      },
      {
        src: '/src/assets/images/hero_girgaon_lane_1797773971240.jpg',
        alt: 'Historic Girgaon neighbourhood lane at twilight with a black-and-yellow taxi',
        caption: 'Back lanes of Girgaon just inland from the shoreline',
      },
      {
        src: '/src/assets/images/real/girgaon-lane-hero.webp',
        alt: 'Warmly lit chai cart glowing beneath balconies along a Girgaon street after dusk',
        caption: 'Evening chai cart lit up beneath Girgaon’s timber balconies',
      },
    ],
    motif: 'shore',
  },
];

export const FOOD_TRAILS: FoodTrail[] = [
  {
    id: 'matunga-market',
    index: '01',
    title: 'Matunga market',
    neighbourhood: 'Matunga East',
    focus: 'Fresh greens, flowers & South Indian kitchens',
    duration: '2 hrs · Morning',
    detail: 'Market greens and the ingredients of local kitchens.',
    whatToExpect:
      'Walk the morning fruit, vegetable and flower lanes beside Matunga’s old coffee houses and snack counters, learning which seasonal greens, coconut varieties, and fresh spices anchor everyday home cooking.',
    note: 'Ideal for morning walkers curious about everyday ingredients before the noon heat.',
    highlights: [
      'Seasonal produce crates and heirloom South Indian vegetables',
      'Flower vendors stringing jasmine and marigold garlands',
      'Traditional filter coffee and crisp morning breakfast stop',
    ],
    image: '/src/assets/images/real/food-matunga-market.webp',
    imageAlt: 'Morning fruit and produce stalls along a Matunga street beside a local falooda cart',
  },
  {
    id: 'dadar-produce',
    index: '02',
    title: 'Dadar produce',
    neighbourhood: 'Ranade Road, Dadar',
    focus: 'Regional produce & everyday Maharashtrian food trade',
    duration: '2 hrs · Morning',
    detail: 'Produce stalls and everyday food trade along Ranade Road.',
    whatToExpect:
      'Follow one of Mumbai’s busiest neighbourhood market corridors to see coastal produce, coconut graters, seasonal gourds, and snack shops serving commuters from across the city.',
    note: 'Brisk, colourful, and deeply local—best paired with comfortable closed shoes.',
    highlights: [
      'Ranade Road produce vendors and farm-direct baskets',
      'Coconut, kokum, and regional pantry staples used in coastal homes',
      'Classic savoury Maharashtrian snacks tasted fresh off the griddle',
    ],
    image: '/src/assets/images/real/food-dadar-market.webp',
    imageAlt: 'A vendor arranging apples and fresh gourds on mats along a lively Dadar market street',
  },
  {
    id: 'lalbaug-spices',
    index: '03',
    title: 'Lalbaug spices',
    neighbourhood: 'Lalbaug & Byculla East',
    focus: 'Masala mills, whole spices & Bhau Daji Lad Museum',
    duration: '2.5 hrs · Late morning',
    detail: 'A walk among spice stalls, with a stop at Bhau Daji Lad Museum.',
    whatToExpect:
      'Step into the fragrant spice lane where families still bring whole chillies, turmeric, and coriander to be roasted and pounded into custom year-long blends, rounded off with a visit to Mumbai’s oldest museum.',
    note: 'Combines culinary heritage with quiet museum architecture under one unhurried route.',
    highlights: [
      'Open burlap sacks of dried chillies, turmeric roots, garlic and whole masalas',
      'Traditional stone-grinding spice mills working to family recipes',
      'Curated stop at the historic Dr. Bhau Daji Lad Museum',
    ],
    image: '/src/assets/images/real/food-lalbaug-spices.webp',
    imageAlt: 'Stacked burlap sacks overflowing with whole dried chillies, turmeric, ginger, garlic and spices at a market stall',
  },
  {
    id: 'home-cooking',
    index: '04',
    title: 'Home cooking',
    neighbourhood: 'South Mumbai home kitchen',
    focus: 'Hosted meal & conversational kitchen session',
    duration: '3 hrs · Midday or evening',
    detail: 'A shared home-cooking experience around Mumbai cuisine.',
    whatToExpect:
      'Slow down from the street and step into a local home kitchen. Help prepare a seasonal Mumbai meal from scratch, talk through spice balancing and family methods, and sit down together to share what you cooked.',
    note: 'Vegetarian and dietary preferences can be discussed when you enquire.',
    highlights: [
      'Small-group hands-on preparation of everyday regional dishes',
      'Practical tips for tempering, layering spices, and flatbread dough',
      'Unhurried sit-down meal hosted in a lived-in home',
    ],
    image: '/src/assets/images/real/food-home-cooking.webp',
    imageAlt: 'A rich spiced Indian dish garnished with fresh coriander cooking inside a dark kadhai pan',
  },
  {
    id: 'pickles-preserves',
    index: '05',
    title: 'Pickles & preserves',
    neighbourhood: 'Local home pantry',
    focus: 'Chutneys, seasonal preserves & spice curing',
    duration: '2 hrs · Afternoon',
    detail: 'Learn about making pickles, preserves and chutneys.',
    whatToExpect:
      'Discover how Mumbai households stretch the summer harvest and monsoon pantry through sun-cured pickles, fiery dry garlic chutneys, kokum syrups, and tart seasonal preserves.',
    note: 'A calm, sensory session suited to anyone who loves pantry craft and food history.',
    highlights: [
      'Raw mango, lime, and seasonal vegetable pickling methods',
      'Balancing oil, salt, roasted fenugreek, and mustard seeds',
      'Tasting flight of homemade chutneys and coastal condiments',
    ],
    image: '/src/assets/images/real/food-pickles-preserves.webp',
    imageAlt: 'Two glass jars filled with homemade pickled vegetables, bay leaves and whole mustard seeds',
  },
];

export const WALK_STEPS: WalkStep[] = [
  {
    number: '01',
    title: 'Meet at the agreed corner',
    description: 'We share a clear South Mumbai landmark before the day so arriving on foot or by taxi is effortless.',
  },
  {
    number: '02',
    title: 'Walk the lanes together',
    description: 'An unhurried pace through working streets, courtyards, and shopfronts with room to pause and ask questions.',
  },
  {
    number: '03',
    title: 'Stop for local food',
    description: 'Tastings along the route—fresh chai, market snacks, or café favourites chosen for the neighbourhood.',
  },
  {
    number: '04',
    title: 'Finish near a station',
    description: 'Every route ends beside a suburban railway station or main taxi stand for an easy journey onward.',
  },
];

export const GUEST_MOMENTS: GuestMoment[] = [
  {
    id: 'seafront',
    image: '/src/assets/images/real/guest-seafront.webp',
    alt: 'Four guests together with the guide along a Mumbai seafront kerb at dusk',
    place: 'Dusk along the seafront',
    caption: 'A small group pausing together as evening traffic and harbour lights come on.',
  },
  {
    id: 'cafe',
    image: '/src/assets/images/real/guest-cafe-selfie.webp',
    alt: 'The guide taking a photo with guests around a wooden table inside a classic red-banquette café',
    place: 'Old Mumbai café stop',
    caption: 'Rest your feet, talk over the lanes just walked, and linger over cold drinks.',
  },
  {
    id: 'table',
    image: '/src/assets/images/real/guest-restaurant-table.webp',
    alt: 'Guests and the guide smiling over lunch at a restaurant table beneath framed black-and-white photographs',
    place: 'Shared tables after the walk',
    caption: 'Warm lunches beneath framed city photographs after a full morning on foot.',
  },
];
