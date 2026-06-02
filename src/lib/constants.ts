import type {
  GalleryImage,
  JournalPost,
  MembershipTier,
  Service,
  Therapist,
} from "@/lib/types";

export const SITE = {
  name: "SOLACE",
  tagline: "The Art of Relaxation",
  description:
    "A serene, high-end sanctuary of customized wellness experiences — massage, yoga, spa treatments and thermal therapy.",
  phone: "+1 (415) 555-0172",
  email: "hello@solace-spa.com",
  address: "14 Cypress Grove, Sausalito, California",
  hours: [
    { day: "Monday – Thursday", time: "9:00 — 21:00" },
    { day: "Friday – Saturday", time: "8:00 — 22:00" },
    { day: "Sunday", time: "10:00 — 19:00" },
  ],
  social: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Pinterest", href: "https://pinterest.com" },
    { label: "Journal", href: "/journal" },
  ],
} as const;

export const NAV_LINKS = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Experiences", href: "/experiences" },
  { label: "Pricing", href: "/pricing" },
  { label: "Gallery", href: "/gallery" },
  { label: "Journal", href: "/journal" },
  { label: "Contact", href: "/contact" },
] as const;

export const CATEGORY_LABELS: Record<Service["category"], string> = {
  massage: "Massage",
  yoga: "Yoga",
  "spa-treatments": "Spa Treatments",
  "thermal-therapy": "Thermal Therapy",
};

const U = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const SERVICES: Service[] = [
  {
    slug: "deep-tissue-massage",
    name: "Deep Tissue Ritual",
    category: "massage",
    durationMin: 80,
    price: 185,
    blurb: "Slow, firm pressure that unwinds held tension.",
    description:
      "A grounding full-body massage using warm botanical oils and sustained pressure to release the deepest layers of tension. Concludes with a scalp and décolleté ritual.",
    image: U("1544161515-4ab6ce6db874"),
  },
  {
    slug: "hot-stone-massage",
    name: "Hot Stone Reverie",
    category: "massage",
    durationMin: 90,
    price: 210,
    blurb: "Smooth basalt stones melt away fatigue.",
    description:
      "Heated basalt stones glide along the body's meridians, drawing out fatigue and restoring circulation. A deeply sedative experience.",
    image: U("1600334129128-685c5582fd35"),
  },
  {
    slug: "restorative-yoga",
    name: "Restorative Yoga",
    category: "yoga",
    durationMin: 60,
    price: 75,
    blurb: "Supported postures for the nervous system.",
    description:
      "A private, props-supported practice that invites the nervous system into rest. Guided breath and long, held shapes leave you spacious and calm.",
    image: U("1545205597-3d9d02c29597"),
  },
  {
    slug: "vinyasa-flow",
    name: "Morning Vinyasa",
    category: "yoga",
    durationMin: 60,
    price: 70,
    blurb: "A gentle flow to greet the day.",
    description:
      "An unhurried, breath-led flow designed to awaken the body without strain. Suitable for all levels and tailored to you.",
    image: U("1518611012118-696072aa579a"),
  },
  {
    slug: "signature-facial",
    name: "Signature Botanical Facial",
    category: "spa-treatments",
    durationMin: 75,
    price: 165,
    blurb: "Cold-pressed botanicals for luminous skin.",
    description:
      "A results-driven facial built around cold-pressed plant actives, lymphatic massage and a layered mask ritual for visible luminosity.",
    image: U("1570172619644-dfd03ed5d881"),
  },
  {
    slug: "body-polish",
    name: "Sea Salt Body Polish",
    category: "spa-treatments",
    durationMin: 60,
    price: 140,
    blurb: "Mineral exfoliation and a silk-finish wrap.",
    description:
      "Mineral sea salt and citrus oils resurface the skin, followed by a hydrating wrap that leaves a true silk finish.",
    image: U("1519823551278-64ac92734fb1"),
  },
  {
    slug: "thermal-circuit",
    name: "Thermal Bathing Circuit",
    category: "thermal-therapy",
    durationMin: 120,
    price: 95,
    blurb: "Sauna, cold plunge and mineral soak.",
    description:
      "A self-guided contrast circuit — infrared sauna, cold plunge, and warm mineral soak — designed to reset circulation and mind.",
    image: U("1604881991720-f91add269bed"),
  },
  {
    slug: "private-onsen",
    name: "Private Onsen Soak",
    category: "thermal-therapy",
    durationMin: 90,
    price: 120,
    blurb: "A secluded mineral bath for two.",
    description:
      "A secluded, candle-lit mineral bath drawn for one or two, paired with herbal tea and a quiet relaxation lounge.",
    image: U("1583416750470-965b2707b355"),
  },
];

export const THERAPISTS: Therapist[] = [
  {
    id: "maya",
    name: "Maya Lindqvist",
    title: "Lead Bodywork Therapist",
    specialties: ["massage", "thermal-therapy"],
    image: U("1559599101-f09722fb4948", 600),
  },
  {
    id: "rohan",
    name: "Rohan Mehta",
    title: "Yoga & Breath Guide",
    specialties: ["yoga"],
    image: U("1633332755192-727a05c4013d", 600),
  },
  {
    id: "elise",
    name: "Élise Moreau",
    title: "Senior Skin Therapist",
    specialties: ["spa-treatments"],
    image: U("1494790108377-be9c29b29330", 600),
  },
  {
    id: "noa",
    name: "Noa Bergström",
    title: "Thermal & Hydro Specialist",
    specialties: ["thermal-therapy", "massage"],
    image: U("1438761681033-6461ffad8d80", 600),
  },
];

export const MEMBERSHIPS: MembershipTier[] = [
  {
    name: "Serene",
    tagline: "An gentle monthly ritual.",
    monthly: 120,
    annual: 1200,
    perks: [
      "One 60-min treatment monthly",
      "Unlimited thermal circuit access",
      "10% off retail & add-ons",
      "Priority booking window",
    ],
  },
  {
    name: "Sanctuary",
    tagline: "Our most-loved devotion.",
    monthly: 240,
    annual: 2400,
    perks: [
      "Two 80-min treatments monthly",
      "Unlimited thermal & yoga",
      "15% off retail & packages",
      "Bring-a-guest pass each month",
      "Complimentary seasonal facial",
    ],
    featured: true,
  },
  {
    name: "Solace Circle",
    tagline: "Total immersion, unlimited calm.",
    monthly: 420,
    annual: 4200,
    perks: [
      "Four treatments monthly",
      "Unlimited everything",
      "20% off retail & packages",
      "Two guest passes monthly",
      "Dedicated concierge & private onsen",
    ],
  },
];

export const JOURNAL_POSTS: JournalPost[] = [
  {
    slug: "the-art-of-slow-mornings",
    title: "The Art of Slow Mornings",
    excerpt:
      "How an unhurried first hour rewires your whole day — and the small rituals that make it possible.",
    category: "Ritual",
    readMin: 5,
    date: "2026-05-18",
    author: "Maya Lindqvist",
    image: U("1540206395-68808572332f"),
    body: [
      "There is a particular quality of light in the first hour after waking — soft, unjudging, full of possibility. Most of us rush past it.",
      "At SOLACE we believe the morning is not a problem to be solved but a threshold to be crossed slowly. Begin with warmth: a mineral soak, a cup of something herbal, the deliberate absence of a screen.",
      "Try this for one week. Wake fifteen minutes earlier than you need to, and spend those minutes doing nothing of consequence. Notice what changes.",
    ],
  },
  {
    slug: "why-contrast-therapy-works",
    title: "Why Contrast Therapy Works",
    excerpt:
      "The simple science behind moving between heat and cold — and how to build your own circuit.",
    category: "Wellness",
    readMin: 7,
    date: "2026-04-29",
    author: "Noa Bergström",
    image: U("1571902943202-507ec2618e8f"),
    body: [
      "Contrast therapy — alternating heat and cold — is among the oldest wellness practices, and among the most quietly effective.",
      "Heat dilates, cold constricts. Moving between the two is a gentle pump for circulation and a reset for the nervous system.",
      "A simple circuit: ten minutes warm, one minute cold, repeated three times, finishing cold. Always listen to your body and stay hydrated.",
    ],
  },
  {
    slug: "botanicals-we-love",
    title: "Five Botanicals We Love",
    excerpt:
      "From blue tansy to sea buckthorn — the plant actives behind our signature facial.",
    category: "Skin",
    readMin: 4,
    date: "2026-04-10",
    author: "Élise Moreau",
    image: U("1556228578-8c89e6adf883"),
    body: [
      "Great skin is rarely about a single hero ingredient. It is about a considered, seasonal blend.",
      "Our signature facial leans on five botanicals: blue tansy to calm, sea buckthorn to nourish, rosehip to renew, calendula to soothe, and prickly pear to brighten.",
      "Each is cold-pressed and chosen for what your skin needs that day — never one-size-fits-all.",
    ],
  },
];

export const GALLERY: GalleryImage[] = [
  { src: U("1540555700478-4be289fbecef"), alt: "Treatment room with arched window", span: "tall" },
  { src: U("1571902943202-507ec2618e8f"), alt: "Thermal pool at dusk", span: "wide" },
  { src: U("1600334129128-685c5582fd35"), alt: "Hot stone ritual", span: "square" },
  { src: U("1532926381893-7542290edf1d"), alt: "Folded linens and oils", span: "square" },
  { src: U("1556228578-8c89e6adf883"), alt: "Botanical facial detail", span: "tall" },
  { src: U("1545205597-3d9d02c29597"), alt: "Restorative yoga studio", span: "wide" },
  { src: U("1519823551278-64ac92734fb1"), alt: "Body polish ingredients", span: "square" },
  { src: U("1583416750470-965b2707b355"), alt: "Private onsen by candlelight", span: "square" },
];

/** 30-minute booking slots offered each day. */
export const TIME_SLOTS = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "12:00", "12:30", "13:00", "13:30", "14:00", "14:30",
  "15:00", "15:30", "16:00", "16:30", "17:00", "17:30",
  "18:00", "18:30", "19:00", "19:30",
] as const;
