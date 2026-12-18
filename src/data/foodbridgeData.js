import heroCommunityImg from '../assets/images/hero_foodbridge_community_1797598000880.jpg';
import aboutProduceImg from '../assets/images/about_surplus_produce_1797597999136.jpg';
import volunteerTeamImg from '../assets/images/volunteer_distribution_team_1797598000562.jpg';
import partnerKitchenImg from '../assets/images/partner_restaurant_kitchen_1797598001166.jpg';

export const MEDIA_ASSETS = {
  heroCommunity: heroCommunityImg,
  aboutProduce: aboutProduceImg,
  volunteerTeam: volunteerTeamImg,
  partnerKitchen: partnerKitchenImg,
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'how-it-works', label: 'How It Works' },
  { id: 'donate', label: 'Donate Food' },
  { id: 'volunteer', label: 'Volunteer' },
  { id: 'impact', label: 'Impact' },
  { id: 'contact', label: 'Contact' },
];

export const CORE_VALUES = [
  {
    number: '01',
    title: 'Compassion',
    description:
      'Dignity-first food access that treats every community member with respect, warmth, and care.',
  },
  {
    number: '02',
    title: 'Sustainability',
    description:
      'Keeping wholesome, edible surplus out of landfills to cut avoidable methane emissions and resource loss.',
  },
  {
    number: '03',
    title: 'Transparency',
    description:
      'Clear tracking from donor submission to partner sign-off so every kilogram redistributed stays accountable.',
  },
  {
    number: '04',
    title: 'Collaboration',
    description:
      'Bridging local kitchens, volunteer couriers, and community NGOs through shared scheduling.',
  },
];

export const WORKFLOW_STEPS = [
  {
    stepNumber: 1,
    title: 'Donor Submits Surplus Details',
    actor: 'Restaurant, Grocer, or Household',
    summary:
      'A donor logs food category, estimated portions, preparation timestamp, and a collection window.',
    simulationDetail:
      'Example Entry: Sample Kitchen logs 24 freshly prepared vegetable grain bowls prepared 45 minutes ago.',
    sampleAction: 'Create Request · 24 Portions',
  },
  {
    stepNumber: 2,
    title: 'NGO Reviews Donation Request',
    actor: 'Partner NGO Coordinator',
    summary:
      'A nearby partner NGO verifies food safety parameters, shelf window, and community shelter capacity.',
    simulationDetail:
      'Example Check: Cedar Valley Collective confirms cold-storage capacity and approves the pickup window.',
    sampleAction: 'Safety & Capacity Verified',
  },
  {
    stepNumber: 3,
    title: 'Volunteer Coordinates Collection',
    actor: 'Verified Community Courier',
    summary:
      'An available local volunteer accepts the route, confirms insulated tote handling, and collects the food.',
    simulationDetail:
      'Example Dispatch: Route FB-204 assigned to a nearby cyclist courier for a 15-minute transfer.',
    sampleAction: 'Courier En Route · 15 min',
  },
  {
    stepNumber: 4,
    title: 'Community Partner Distribution',
    actor: 'Neighborhood Hub or Shelter',
    summary:
      'Meals arrive safely at the community partner hub for timely, dignified distribution to families.',
    simulationDetail:
      'Example Outcome: 24 portions logged at Zone B Community Pantry within safe temperature guidelines.',
    sampleAction: 'Delivered & Logged',
  },
];

export const INITIAL_DEMO_DONATIONS = [
  {
    id: 'DEMO-408',
    donorCategory: 'Restaurant / Café',
    donorLabel: 'Green Hearth Bistro (Sample)',
    foodCategory: 'Prepared Meals',
    foodItem: 'Herb Vegetable Rice & Lentil Bowls',
    quantity: '28 portions',
    prepTime: '12:30 PM',
    collectionTime: '02:00 PM – 03:00 PM',
    sampleLocation: 'Sample Hub Zone A — Central Market',
    status: 'Distributed (Demo)',
    createdAtLabel: 'Sample · 2h ago',
  },
  {
    id: 'DEMO-409',
    donorCategory: 'Bakery / Grocer',
    donorLabel: 'Morning Crust Bakery (Sample)',
    foodCategory: 'Bakery & Dry Goods',
    foodItem: 'Wholegrain Loaves & Seeded Rolls',
    quantity: '14 kg',
    prepTime: '07:00 AM',
    collectionTime: '04:30 PM – 05:30 PM',
    sampleLocation: 'Sample Hub Zone B — North Parkside',
    status: 'Volunteer Assigned',
    createdAtLabel: 'Sample · 45m ago',
  },
  {
    id: 'DEMO-410',
    donorCategory: 'Catering / Event',
    donorLabel: 'Civic Hall Catering (Sample)',
    foodCategory: 'Fresh Produce',
    foodItem: 'Unserved Salad Greens & Fruit Crates',
    quantity: '18 kg',
    prepTime: '01:15 PM',
    collectionTime: '03:30 PM – 04:30 PM',
    sampleLocation: 'Sample Hub Zone C — Riverside Commons',
    status: 'Pending Review',
    createdAtLabel: 'Sample · 15m ago',
  },
];

export const SAMPLE_LOCATIONS = [
  'Sample Hub Zone A — Central Market District',
  'Sample Hub Zone B — North Parkside',
  'Sample Hub Zone C — Riverside Commons',
  'Sample Hub Zone D — University Quarter',
];

export const VOLUNTEER_ROLES = [
  {
    id: 'courier',
    title: 'Surplus Collection Rider',
    commitment: '2–4 hrs / week',
    focus: 'Last-mile pickup & drop-off',
    description:
      'Collect sealed surplus food from participating kitchens and deliver it promptly to nearby partner hubs using insulated bags.',
  },
  {
    id: 'sorter',
    title: 'Quality & Sorting Lead',
    commitment: '3–5 hrs / week',
    focus: 'Safety checks & packaging',
    description:
      'Support NGO coordinators in verifying package seals, labeling preparation timestamps, and sorting produce by shelf life.',
  },
  {
    id: 'dispatcher',
    title: 'Route & Hub Coordinator',
    commitment: '4 hrs / week',
    focus: 'Scheduling & matching',
    description:
      'Match incoming surplus listings with nearby community pantries and coordinate volunteer pickup windows.',
  },
  {
    id: 'outreach',
    title: 'Community Outreach Partner',
    commitment: 'Flexible',
    focus: 'Awareness & local onboarding',
    description:
      'Introduce neighborhood cafés, bakeries, and campus canteens to responsible surplus food recovery practices.',
  },
];

export const PARTNER_EXAMPLES = [
  {
    id: 'p1',
    name: 'Green Hearth Bistro',
    category: 'Restaurant Donor',
    roleSummary: 'Packages unserved lunch prep and surplus grain bowls at close of service.',
    contributionModel: 'Scheduled afternoon pickups · 20–35 portions',
    sampleSchedule: 'Mon / Wed / Fri · Fictional Demo Example',
  },
  {
    id: 'p2',
    name: 'Cedar Valley Food Collective',
    category: 'NGO Partner',
    roleSummary: 'Reviews incoming donation requests, verifies hygiene compliance, and oversees safe storage.',
    contributionModel: 'Cold-chain inspection & hub allocation',
    sampleSchedule: 'Daily Coverage · Fictional Demo Example',
  },
  {
    id: 'p3',
    name: 'Morning Crust Artisan Bakery',
    category: 'Restaurant Donor',
    roleSummary: 'Redirects unsold day-old wholegrain loaves and dry pantry items before closing.',
    contributionModel: 'Evening crate handoff · 10–18 kg',
    sampleSchedule: 'Tue / Thu / Sat · Fictional Demo Example',
  },
  {
    id: 'p4',
    name: 'Neighborhood Harvest Pantry',
    category: 'Community Hub',
    roleSummary: 'Distributes vetted food boxes and fresh produce to local households with dignity and care.',
    contributionModel: 'Walk-in & scheduled family distribution',
    sampleSchedule: 'Open 5 Days · Fictional Demo Example',
  },
];

export const IMPACT_SERIES = {
  '7d': {
    All: {
      meals: 1420,
      wasteKg: 665,
      volunteers: 86,
      partners: 24,
      deltaLabel: '+12% vs prior sample week',
      trend: [
        { label: 'Mon', meals: 165, wasteKg: 78 },
        { label: 'Tue', meals: 190, wasteKg: 89 },
        { label: 'Wed', meals: 215, wasteKg: 101 },
        { label: 'Thu', meals: 185, wasteKg: 86 },
        { label: 'Fri', meals: 245, wasteKg: 115 },
        { label: 'Sat', meals: 230, wasteKg: 108 },
        { label: 'Sun', meals: 190, wasteKg: 88 },
      ],
      breakdown: [
        { label: 'Prepared Meals', kg: 280, percent: 42 },
        { label: 'Fresh Produce', kg: 235, percent: 35 },
        { label: 'Bakery & Dry Goods', kg: 150, percent: 23 },
      ],
    },
    'Prepared Meals': {
      meals: 640,
      wasteKg: 280,
      volunteers: 44,
      partners: 14,
      deltaLabel: '+9% vs prior sample week',
      trend: [
        { label: 'Mon', meals: 72, wasteKg: 32 },
        { label: 'Tue', meals: 86, wasteKg: 38 },
        { label: 'Wed', meals: 98, wasteKg: 43 },
        { label: 'Thu', meals: 84, wasteKg: 37 },
        { label: 'Fri', meals: 112, wasteKg: 49 },
        { label: 'Sat', meals: 104, wasteKg: 45 },
        { label: 'Sun', meals: 84, wasteKg: 36 },
      ],
      breakdown: [
        { label: 'Restaurant Surplus', kg: 168, percent: 60 },
        { label: 'Event Catering', kg: 78, percent: 28 },
        { label: 'Campus Dining', kg: 34, percent: 12 },
      ],
    },
    'Fresh Produce': {
      meals: 470,
      wasteKg: 235,
      volunteers: 28,
      partners: 11,
      deltaLabel: '+15% vs prior sample week',
      trend: [
        { label: 'Mon', meals: 55, wasteKg: 27 },
        { label: 'Tue', meals: 64, wasteKg: 32 },
        { label: 'Wed', meals: 70, wasteKg: 35 },
        { label: 'Thu', meals: 62, wasteKg: 31 },
        { label: 'Fri', meals: 78, wasteKg: 39 },
        { label: 'Sat', meals: 75, wasteKg: 38 },
        { label: 'Sun', meals: 66, wasteKg: 33 },
      ],
      breakdown: [
        { label: 'Local Grocers', kg: 140, percent: 60 },
        { label: 'Market Co-ops', kg: 65, percent: 28 },
        { label: 'Community Gardens', kg: 30, percent: 12 },
      ],
    },
    'Bakery & Dry Goods': {
      meals: 310,
      wasteKg: 150,
      volunteers: 22,
      partners: 9,
      deltaLabel: '+8% vs prior sample week',
      trend: [
        { label: 'Mon', meals: 38, wasteKg: 19 },
        { label: 'Tue', meals: 40, wasteKg: 19 },
        { label: 'Wed', meals: 47, wasteKg: 23 },
        { label: 'Thu', meals: 39, wasteKg: 18 },
        { label: 'Fri', meals: 55, wasteKg: 27 },
        { label: 'Sat', meals: 51, wasteKg: 25 },
        { label: 'Sun', meals: 40, wasteKg: 19 },
      ],
      breakdown: [
        { label: 'Neighborhood Bakeries', kg: 98, percent: 65 },
        { label: 'Dry Pantry Drives', kg: 37, percent: 25 },
        { label: 'Wholesale Staples', kg: 15, percent: 10 },
      ],
    },
  },
  '30d': {
    All: {
      meals: 5840,
      wasteKg: 2730,
      volunteers: 215,
      partners: 36,
      deltaLabel: '+18% vs prior sample month',
      trend: [
        { label: 'Wk 1', meals: 1260, wasteKg: 590 },
        { label: 'Wk 2', meals: 1410, wasteKg: 660 },
        { label: 'Wk 3', meals: 1520, wasteKg: 710 },
        { label: 'Wk 4', meals: 1650, wasteKg: 770 },
      ],
      breakdown: [
        { label: 'Prepared Meals', kg: 1175, percent: 43 },
        { label: 'Fresh Produce', kg: 955, percent: 35 },
        { label: 'Bakery & Dry Goods', kg: 600, percent: 22 },
      ],
    },
    'Prepared Meals': {
      meals: 2620,
      wasteKg: 1175,
      volunteers: 108,
      partners: 21,
      deltaLabel: '+14% vs prior sample month',
      trend: [
        { label: 'Wk 1', meals: 580, wasteKg: 260 },
        { label: 'Wk 2', meals: 635, wasteKg: 285 },
        { label: 'Wk 3', meals: 685, wasteKg: 308 },
        { label: 'Wk 4', meals: 720, wasteKg: 322 },
      ],
      breakdown: [
        { label: 'Restaurant Surplus', kg: 690, percent: 59 },
        { label: 'Event Catering', kg: 325, percent: 28 },
        { label: 'Campus Dining', kg: 160, percent: 13 },
      ],
    },
    'Fresh Produce': {
      meals: 1940,
      wasteKg: 955,
      volunteers: 76,
      partners: 16,
      deltaLabel: '+21% vs prior sample month',
      trend: [
        { label: 'Wk 1', meals: 410, wasteKg: 202 },
        { label: 'Wk 2', meals: 465, wasteKg: 229 },
        { label: 'Wk 3', meals: 515, wasteKg: 254 },
        { label: 'Wk 4', meals: 550, wasteKg: 270 },
      ],
      breakdown: [
        { label: 'Local Grocers', kg: 545, percent: 57 },
        { label: 'Market Co-ops', kg: 285, percent: 30 },
        { label: 'Community Gardens', kg: 125, percent: 13 },
      ],
    },
    'Bakery & Dry Goods': {
      meals: 1280,
      wasteKg: 600,
      volunteers: 52,
      partners: 12,
      deltaLabel: '+11% vs prior sample month',
      trend: [
        { label: 'Wk 1', meals: 270, wasteKg: 128 },
        { label: 'Wk 2', meals: 310, wasteKg: 146 },
        { label: 'Wk 3', meals: 320, wasteKg: 148 },
        { label: 'Wk 4', meals: 380, wasteKg: 178 },
      ],
      breakdown: [
        { label: 'Neighborhood Bakeries', kg: 390, percent: 65 },
        { label: 'Dry Pantry Drives', kg: 144, percent: 24 },
        { label: 'Wholesale Staples', kg: 66, percent: 11 },
      ],
    },
  },
  '90d': {
    All: {
      meals: 12480,
      wasteKg: 5840,
      volunteers: 342,
      partners: 42,
      deltaLabel: '+24% vs prior sample quarter',
      trend: [
        { label: 'Month 1', meals: 3560, wasteKg: 1665 },
        { label: 'Month 2', meals: 4180, wasteKg: 1955 },
        { label: 'Month 3', meals: 4740, wasteKg: 2220 },
      ],
      breakdown: [
        { label: 'Prepared Meals', kg: 2510, percent: 43 },
        { label: 'Fresh Produce', kg: 2045, percent: 35 },
        { label: 'Bakery & Dry Goods', kg: 1285, percent: 22 },
      ],
    },
    'Prepared Meals': {
      meals: 5490,
      wasteKg: 2510,
      volunteers: 174,
      partners: 26,
      deltaLabel: '+20% vs prior sample quarter',
      trend: [
        { label: 'Month 1', meals: 1580, wasteKg: 720 },
        { label: 'Month 2', meals: 1840, wasteKg: 842 },
        { label: 'Month 3', meals: 2070, wasteKg: 948 },
      ],
      breakdown: [
        { label: 'Restaurant Surplus', kg: 1480, percent: 59 },
        { label: 'Event Catering', kg: 702, percent: 28 },
        { label: 'Campus Dining', kg: 328, percent: 13 },
      ],
    },
    'Fresh Produce': {
      meals: 4240,
      wasteKg: 2045,
      volunteers: 122,
      partners: 19,
      deltaLabel: '+28% vs prior sample quarter',
      trend: [
        { label: 'Month 1', meals: 1180, wasteKg: 570 },
        { label: 'Month 2', meals: 1420, wasteKg: 685 },
        { label: 'Month 3', meals: 1640, wasteKg: 790 },
      ],
      breakdown: [
        { label: 'Local Grocers', kg: 1165, percent: 57 },
        { label: 'Market Co-ops', kg: 615, percent: 30 },
        { label: 'Community Gardens', kg: 265, percent: 13 },
      ],
    },
    'Bakery & Dry Goods': {
      meals: 2750,
      wasteKg: 1285,
      volunteers: 88,
      partners: 15,
      deltaLabel: '+17% vs prior sample quarter',
      trend: [
        { label: 'Month 1', meals: 800, wasteKg: 375 },
        { label: 'Month 2', meals: 920, wasteKg: 428 },
        { label: 'Month 3', meals: 1030, wasteKg: 482 },
      ],
      breakdown: [
        { label: 'Neighborhood Bakeries', kg: 835, percent: 65 },
        { label: 'Dry Pantry Drives', kg: 308, percent: 24 },
        { label: 'Wholesale Staples', kg: 142, percent: 11 },
      ],
    },
  },
};

export const SDG_GOALS = [
  {
    code: 'SDG 2',
    title: 'Zero Hunger',
    focus: 'Consistent Community Nutrition',
    explanation:
      'Redirecting edible surplus from commercial kitchens and markets helps local community hubs provide regular, nutritious meals to families facing food insecurity.',
    exampleMechanism: 'Rapid meal-matching between nearby kitchens and community pantries.',
  },
  {
    code: 'SDG 12',
    title: 'Responsible Consumption & Production',
    focus: 'Cutting Post-Service & Retail Waste',
    explanation:
      'Structured surplus logging highlights recurring overproduction patterns, encouraging kitchens and grocers to recover food first rather than discarding it.',
    exampleMechanism: 'Category-level surplus tracking across prepared meals, produce, and dry goods.',
  },
  {
    code: 'SDG 13',
    title: 'Climate Action',
    focus: 'Preventing Landfill Emissions',
    explanation:
      'When organic food decomposes in landfills it releases methane. Timely local redistribution preserves the water, energy, and labor invested in producing every meal.',
    exampleMechanism: 'Short-radius volunteer routes designed to minimize transport emissions.',
  },
];

export const FAQ_ITEMS = [
  {
    id: 'how-it-works',
    question: 'How does the FoodBridge concept work?',
    answer:
      'FoodBridge demonstrates a four-stage coordination workflow: a donor submits surplus food details, a partner NGO reviews capacity and safety criteria, a volunteer courier coordinates collection, and a neighborhood hub distributes the food to people in need. All steps on this site run as an interactive client-side simulation.',
  },
  {
    id: 'who-participates',
    question: 'Who is designed to participate on FoodBridge?',
    answer:
      'The concept connects four groups: commercial or household food donors (restaurants, cafés, bakeries, caterers, and community events), verified NGOs, volunteer couriers/sorters, and neighborhood distribution hubs.',
  },
  {
    id: 'food-safety',
    question: 'How would food safety be handled in a real-world deployment?',
    answer:
      'Real-world food redistribution requires strict food safety protocols: verifying preparation timestamps, maintaining hot or cold holding temperatures, sealing containers, declaring common allergens, and requiring qualified NGO partner inspection before any meal is distributed.',
  },
  {
    id: 'volunteer-responsibilities',
    question: 'What responsibilities do volunteers have in this model?',
    answer:
      'Volunteers support safe last-mile pickup using insulated totes, assist NGO teams with sorting and timestamp checks, help coordinate hub schedules, or run local outreach with neighborhood kitchens.',
  },
  {
    id: 'is-operational',
    question: 'Is FoodBridge currently an active live service?',
    answer:
      'No. FoodBridge is an independent educational prototype created using AI tools for a Web Development Internship task (Task 3). No real donations, personal data, payments, or live deliveries are processed through this demonstration website.',
  },
];
