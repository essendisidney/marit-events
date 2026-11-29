/** Marit Events — site configuration. Update contact details before launch. */

import { images } from "@/lib/images";

export const siteConfig = {
  name: "Marit Events",
  shortName: "MARIT",
  tagline: "Exceptional moments. Impeccably orchestrated.",
  slogan: "Designed with Passion, Delivered with Perfection",
  description:
    "Premium event experiences, beautifully orchestrated — weddings, destination celebrations and corporate events from Nairobi, Kenya.",
  location: "Nairobi, Kenya",
  locationLine: "Nairobi, Kenya · Creating experiences wherever your celebration takes us",
  /**
   * Public contact address. Set NEXT_PUBLIC_CONTACT_EMAIL=hello@maritevents.com
   * in Vercel once that mailbox receives mail; until then the Gmail inbox stays.
   */
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "maritevents@gmail.com",
  phone: "+254115251888",
  whatsapp: "254115251888",
  instagram: "https://instagram.com/maritevents",
  responseTime: "We'll reply within 2 hours, 8am–8pm Nairobi time (EAT).",
  /** Short window for trust strip / FAQs */
  responseWindow: "2 hours max",
  /** Hours the 2-hour reply promise covers, in Nairobi time (EAT, UTC+3, no DST). */
  replyHours: { open: 8, close: 20, timeZone: "Africa/Nairobi", label: "EAT" },
  /**
   * Video-call booking page (Cal.com or Calendly), e.g. https://cal.com/maritevents/30min.
   * When unset, the booking section falls back to WhatsApp so nothing breaks.
   */
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL || "",
  /** Production URL — update when custom domain is connected */
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://maritevents.com",
  logo: "/marit-logo.png",
  /** Monogram-only mark (no wordmark text) — used at compact sizes like the nav bar, where the full lockup reads too faint/thin */
  mark: "/marit-mark.png",
  /** Generated at /opengraph-image — branded 1200×630 */
  ogImage: "/opengraph-image",
};

export const navLinks = [
  { href: "/experiences", label: "Experiences" },
  { href: "/weddings", label: "Weddings" },
  { href: "/corporate", label: "Corporate" },
  { href: "/destination", label: "Destination" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/story", label: "Our Story" },
  { href: "/journal", label: "Journal" },
] as const;

export const processSteps = [
  {
    number: "01",
    title: "Discover",
    description: "Tell us what you're imagining.",
  },
  {
    number: "02",
    title: "Design",
    description: "We turn your vision into an experience.",
  },
  {
    number: "03",
    title: "Orchestrate",
    description: "Vendors, timelines, logistics, guests, details.",
  },
  {
    number: "04",
    title: "Experience",
    description: "You arrive. Everything is ready.",
  },
] as const;

export const maritExperience = [
  {
    number: "01",
    title: "Vision",
    description: "We listen before we plan.",
  },
  {
    number: "02",
    title: "Curated",
    description: "Every supplier, detail and decision has purpose.",
  },
  {
    number: "03",
    title: "Orchestrated",
    description: "Your event is managed down to the minute.",
  },
  {
    number: "04",
    title: "Personal",
    description: "Your celebration should feel unmistakably yours.",
  },
  {
    number: "05",
    title: "Exceptional",
    description: "Because extraordinary moments don't happen by accident.",
  },
] as const;

/**
 * Honest trust signals — every one is true of how Marit works today. When Rose
 * has verified counts (events delivered, years, client countries), swap them
 * in here, e.g. { value: "120+", label: "Events Delivered" }.
 */
export const trustStats = [
  { value: "2h", label: "Reply Promise · 8am–8pm EAT" },
  { value: "5", label: "Kenya Regions · City, Coast, Wild" },
  { value: "Free", label: "30-Minute Video Call" },
  { value: "USD", label: "& KES Pricing · No Surprises" },
] as const;

export const destinations = [
  {
    name: "Diani",
    description: "Coastal light, white sand, celebrations by the Indian Ocean.",
    image: images.dianiSunset,
  },
  {
    name: "Nairobi",
    description: "Sophisticated venues, skyline evenings, city elegance.",
    image: images.hospitality,
  },
  {
    name: "Mombasa",
    description: "Heritage, warmth and coastal grandeur.",
    image: images.mombasaCoast,
  },
  {
    name: "Maasai Mara",
    description: "Wilderness drama for unforgettable destination vows.",
    image: images.maraBalloon,
  },
  {
    name: "Amboseli",
    description: "Kilimanjaro horizons and open-sky ceremonies.",
    image: images.amboseli,
  },
] as const;

export const corporateTypes = [
  "Corporate Events",
  "Conferences",
  "Product Launches",
  "Gala Dinners",
  "Team Experiences",
  "Brand Activations",
] as const;

/**
 * Client words. `client` and `from` are optional: add them only with the
 * client's permission (e.g. client: "Amina & James", from: "London, UK").
 * Named testimonials are shown with the client's name and published as
 * schema.org Reviews; unnamed ones fall back to the event title.
 */
export type Testimonial = {
  quote: string;
  name: string;
  detail: string;
  image: string;
  client?: string;
  from?: string;
};

export const testimonials: readonly Testimonial[] = [
  {
    quote:
      "Marit didn't just plan our wedding. They gave us the freedom to actually enjoy it.",
    name: "An African Print Celebration",
    detail: "Wedding · Nairobi",
    image: images.weddingFormal,
  },
  {
    quote:
      "From the first call to the last song, everything felt calm, considered and completely ours.",
    name: "A Starlit Pavilion Reception",
    detail: "Wedding · Nairobi",
    image: images.hero,
  },
  {
    quote:
      "Our corporate evening looked premium and ran with precision. Guests still talk about it.",
    name: "Black & Gold Corporate",
    detail: "Corporate · Nairobi",
    image: images.celebrationGold,
  },
];

export const storyPillars = [
  {
    title: "Listen deeply",
    body: "Every celebration begins with your story — not a package.",
  },
  {
    title: "Design with intent",
    body: "Spaces, light, flow and detail composed as one experience.",
  },
  {
    title: "Orchestrate quietly",
    body: "Vendors, timelines and logistics managed so you stay present.",
  },
] as const;

/** Rose Kimonge — Event & Operations Consultant, Marit Events founder profile ("Our Story" page). */
export const founderFocusAreas = [
  {
    title: "Event & Project Coordination",
    body: "Bringing together timelines, people, suppliers, logistics and deliverables so nothing important falls through the cracks.",
  },
  {
    title: "Operations Support",
    body: "Coordinating people, information, suppliers, schedules and follow-ups so teams operate more efficiently.",
  },
  {
    title: "Stakeholder & Vendor Coordination",
    body: "The link between clients, internal teams, suppliers and partners — clear expectations, timely communication, followed-through actions.",
  },
  {
    title: "Problem Solving & Follow-Through",
    body: "Investigating what's stuck, identifying the next step, and coordinating the right people to move it forward.",
  },
] as const;

export const founderApproach = [
  {
    number: "01",
    title: "Understand",
    description: "I start with the objective, the moving parts and what success needs to look like.",
  },
  {
    number: "02",
    title: "Structure",
    description: "Requirements become clear actions, timelines, responsibilities and priorities.",
  },
  {
    number: "03",
    title: "Coordinate",
    description: "The relevant people stay informed, aligned and accountable.",
  },
  {
    number: "04",
    title: "Resolve",
    description: "Issues are identified early, with practical action to address them.",
  },
  {
    number: "05",
    title: "Deliver",
    description: "I follow through until the agreed outcome is achieved.",
  },
] as const;

export const founderExpectations = [
  "Takes ownership",
  "Clear, professional communication",
  "Strong attention to detail",
  "Calm coordination under multiple priorities",
  "Practical problem solving",
  "Reliable follow-through",
] as const;

export const founderCredentials = [
  "Bachelor of Business Administration — Kenya Methodist University",
  "Diploma in Event Management",
  "Diploma in Leadership",
  "Certificate in Wedding Planning",
] as const;

export const weddingFaqs = [
  {
    q: "Can you plan a wedding in Kenya if we live abroad?",
    a: "Yes. Many of our clients plan from London, Dubai, Johannesburg and beyond. We handle venues, vendors, guest logistics and on-the-day orchestration so distance never becomes chaos.",
  },
  {
    q: "How far in advance should we enquire?",
    a: "For peak wedding seasons and destination celebrations, 6–12 months is ideal. Shorter timelines are possible — tell us your date window and we'll be honest about what's achievable.",
  },
  {
    q: "Do you only do large weddings?",
    a: "No. We design intimate gatherings and spectacular destination weddings with the same standard — presence, polish and personal detail.",
  },
  {
    q: "What's included in working with Marit?",
    a: "Discovery, design direction, vendor curation, timelines, guest experience planning and full on-the-day orchestration. Every engagement is scoped to your celebration.",
  },
] as const;

export const corporateFaqs = [
  {
    q: "What kinds of corporate events do you deliver?",
    a: "Conferences, product launches, gala dinners, team experiences, brand activations and executive gatherings — from boardroom precision to ballroom presence.",
  },
  {
    q: "Can you work with our brand guidelines?",
    a: "Absolutely. We translate brand systems into spatial experience — styling, flow, production and guest journey — without losing operational clarity.",
  },
  {
    q: "How quickly can you turn around a corporate enquiry?",
    a: "We'll respond within 2 hours. Timeline depends on scale and date — share your brief and we'll propose a clear next step.",
  },
] as const;

export const enquireFaqs = [
  {
    q: "How soon will we hear back?",
    a: "Within 2 hours on working days. Urgent dates — say so in your enquiry and WhatsApp us directly.",
  },
  {
    q: "Do we need a finished budget?",
    a: "A range is enough to begin. We'll help you understand where investment creates the most impact.",
  },
  {
    q: "WhatsApp or email — which should we use?",
    a: "Both work. Local clients often prefer WhatsApp; international clients often prefer email. Choose whichever feels natural on the form.",
  },
] as const;

export const destinationFaqs = [
  {
    q: "Can you plan a Kenya wedding if we live abroad?",
    a: "Yes. We become your on-the-ground team — venues, vendors, guest logistics and day-of orchestration — so distance stays calm, not chaotic.",
  },
  {
    q: "Coast, city or wilderness — how do we choose?",
    a: "It depends on your guest journey, season and the feeling you want. We'll help you weigh Diani light, Nairobi polish or Mara drama against travel and timeline.",
  },
  {
    q: "Do you help with guest travel and stays?",
    a: "We coordinate the celebration experience and can guide preferred stays, transfers and welcome touches so guests arrive settled.",
  },
  {
    q: "How far ahead should destination couples enquire?",
    a: "9–12 months is ideal for peak seasons. Shorter timelines are possible — share your window and we'll be honest about what's achievable.",
  },
] as const;

/** Conversion content for international couples planning Kenya celebrations remotely. */
export const abroadPlanningSteps = [
  {
    number: "01",
    title: "Share the vision",
    description:
      "Date window, guest count, budget band and the feeling you want — from Nairobi polish to coastal light or wilderness drama.",
  },
  {
    number: "02",
    title: "We map Kenya for you",
    description:
      "Venues, season, guest travel and the celebration shape. You stay abroad; we pressure-test what will actually work on the ground.",
  },
  {
    number: "03",
    title: "Design & confirm",
    description:
      "Styling, vendors, timeline and logistics — clear decisions, no chaos. Video calls and WhatsApp keep everything moving.",
  },
  {
    number: "04",
    title: "You arrive. It's ready.",
    description:
      "We orchestrate the days around the celebration so you — and your people — can be fully present.",
  },
] as const;

export const abroadFaqs = [
  {
    q: "We live in the UK / US / UAE / South Africa — can you still plan for us?",
    a: "Yes. Most of our destination work begins remotely. We become your team in Kenya — venues, vendors, guest flow and day-of orchestration — while you decide from home.",
  },
  {
    q: "How do we work together across time zones?",
    a: "Email for long briefs, WhatsApp for quick decisions, and scheduled video calls for design milestones. We reply within 2 hours between 8am and 8pm Nairobi time (EAT, UTC+3) — that's 6am–6pm in London for most of the year, and 1am–1pm in New York. Messages sent overnight are answered first thing.",
  },
  {
    q: "What do you need from us in the first enquiry?",
    a: "Rough date window, where you're flying from, estimated guests, preferred region (city, coast or wilderness) and anything non-negotiable. We'll guide the rest.",
  },
  {
    q: "Do you only do weddings?",
    a: "Weddings are our heart — we also orchestrate proposals, private celebrations and brand moments for international hosts in Kenya.",
  },
] as const;

export const primaryNav = [
  { href: "/experiences", label: "Experiences" },
  { href: "/weddings", label: "Weddings" },
  { href: "/corporate", label: "Corporate" },
  { href: "/destination", label: "Destination" },
] as const;

export const moreNav = [
  { href: "/packages", label: "Packages & Prices" },
  { href: "/consultation", label: "Consultation" },
  { href: "/downloads", label: "Downloads" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/concepts", label: "Vision to Venue" },
  { href: "/story", label: "Our Story" },
  { href: "/journal", label: "Journal" },
] as const;

export const enquiryTypes = [
  "Wedding",
  "Corporate Event",
  "Private Celebration",
  "Destination Event",
  "Event Consultation",
  "Other",
] as const;

/** Standalone advisory — not full event management. */
export const consultationIncludes = [
  {
    title: "Event assessment",
    body: "A clear-eyed look at your plan, venue options, timeline and risk points.",
  },
  {
    title: "Planning direction",
    body: "Priorities, sequence and decisions that keep the celebration coherent.",
  },
  {
    title: "Operational recommendations",
    body: "Vendors, flow, guest experience and day-of practicalities — without taking over the brief.",
  },
] as const;

export const consultationFaqs = [
  {
    q: "Is this the same as hiring Marit to plan the whole event?",
    a: "No. Consultation is for hosts who want expert guidance — assessment, direction and operational recommendations — without engaging us for full event management.",
  },
  {
    q: "What does the fee cover?",
    a: "Consultation starts from KES 5,000. The scope (call, written notes, or a short review session) is agreed when you enquire so you know exactly what you're booking.",
  },
  {
    q: "Can we hire Marit for full planning later?",
    a: "Yes. Many clients begin with advice and later ask us to orchestrate. Consultation never obliges you to a full engagement.",
  },
] as const;

export function whatsappUrl(message?: string) {
  const text = encodeURIComponent(
    message ?? "Hello Marit — I'd like to talk about planning an event."
  );
  return `https://wa.me/${siteConfig.whatsapp}?text=${text}`;
}

export function whatsappMessageForPath(pathname: string) {
  if (pathname.startsWith("/weddings"))
    return "Hello Marit — I'd like to talk about planning a wedding.";
  if (pathname.startsWith("/destination/from-abroad"))
    return "Hello Marit — I'm abroad and would like to plan a celebration in Kenya.";
  if (pathname.startsWith("/destination"))
    return "Hello Marit — I'd like to talk about a destination celebration in Kenya.";
  if (pathname.startsWith("/corporate"))
    return "Hello Marit — I'd like to talk about a corporate event.";
  if (pathname.startsWith("/consultation"))
    return "Hello Marit — I'd like to book an event consultation (advice only, not full planning).";
  if (pathname.startsWith("/concepts"))
    return "Hello Marit — I have a vision for a celebration and would love you to design the concept.";
  if (pathname.startsWith("/portfolio/")) {
    const type = enquiryTypeForPortfolioPath(pathname);
    if (type === "Wedding")
      return "Hello Marit — I saw a wedding in your portfolio and would like to plan one.";
    if (type === "Corporate Event")
      return "Hello Marit — I saw a corporate event in your portfolio and would like to plan one.";
    return "Hello Marit — I saw your portfolio and would like to plan an event.";
  }
  if (pathname.startsWith("/portfolio"))
    return "Hello Marit — I saw your portfolio and would like to plan an event.";
  if (pathname.startsWith("/enquire"))
    return "Hello Marit — I'm ready to enquire about an event.";
  return "Hello Marit — I'd like to talk about planning an event.";
}

function enquiryTypeForPortfolioPath(
  pathname: string
): (typeof enquiryTypes)[number] | null {
  const slug = pathname.split("/")[2];
  if (!slug) return null;
  // Inline map avoids circular import with portfolio.ts
  const bySlug: Record<string, (typeof enquiryTypes)[number]> = {
    "african-print-celebration": "Wedding",
    "starlit-pavilion-reception": "Wedding",
    "she-said-yes": "Private Celebration",
    "black-and-gold-corporate": "Corporate Event",
    "celebrations-in-colour": "Private Celebration",
  };
  return bySlug[slug] ?? null;
}

export function enquireHrefForPath(pathname: string) {
  if (pathname.startsWith("/weddings"))
    return enquireHref({ type: "Wedding" });
  if (pathname.startsWith("/destination"))
    return enquireHref({ type: "Destination Event" });
  if (pathname.startsWith("/corporate"))
    return enquireHref({ type: "Corporate Event" });
  if (pathname.startsWith("/consultation"))
    return enquireHref({ type: "Event Consultation" });
  if (pathname.startsWith("/portfolio/")) {
    const type = enquiryTypeForPortfolioPath(pathname);
    return enquireHref({ type: type ?? "Private Celebration" });
  }
  if (pathname.startsWith("/portfolio")) return "/enquire";
  if (pathname.startsWith("/journal/")) {
    const type = enquiryTypeForJournalPath(pathname);
    return enquireHref({ type: type ?? "Wedding" });
  }
  if (pathname.startsWith("/journal")) return "/enquire";
  if (pathname.startsWith("/experiences")) return "/enquire";
  if (pathname.startsWith("/story")) return "/enquire";
  if (pathname.startsWith("/packages")) return "/enquire";
  if (pathname.startsWith("/concepts"))
    return enquireHref({ type: "Private Celebration" });
  return "/enquire";
}

function enquiryTypeForJournalPath(
  pathname: string
): (typeof enquiryTypes)[number] | null {
  const slug = pathname.split("/")[2];
  if (!slug) return null;
  const bySlug: Record<string, (typeof enquiryTypes)[number]> = {
    "destination-wedding-venues-kenya": "Destination Event",
    "planning-a-wedding-in-kenya-from-abroad": "Destination Event",
    "how-to-legally-marry-in-kenya-as-a-foreigner": "Destination Event",
    "best-time-of-year-for-a-kenya-wedding": "Destination Event",
    "diani-vs-zanzibar-vs-mauritius-beach-wedding": "Destination Event",
    "kenya-wedding-guest-travel-guide": "Destination Event",
    "maasai-mara-safari-wedding-guide": "Destination Event",
    "kenya-wedding-cost-breakdown": "Wedding",
    "planning-a-kenyan-traditional-ceremony-from-abroad": "Wedding",
    "nairobi-wedding-venues": "Wedding",
    "luxury-wedding-planners-kenya": "Wedding",
  };
  return bySlug[slug] ?? null;
}

export function enquireTypeForJournalCategory(category: string) {
  const key = category.toLowerCase();
  if (key.includes("destination")) return "Destination Event" as const;
  if (key.includes("corporate")) return "Corporate Event" as const;
  if (key.includes("wedding")) return "Wedding" as const;
  return "Wedding" as const;
}

export function canonical(path = "/") {
  const base = siteConfig.url.replace(/\/$/, "");
  if (!path || path === "/") return base;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export function enquireHref(opts?: {
  type?: (typeof enquiryTypes)[number] | string;
  location?: string;
}) {
  const params = new URLSearchParams();
  if (opts?.type) params.set("type", opts.type);
  if (opts?.location) params.set("location", opts.location);
  const q = params.toString();
  return q ? `/enquire?${q}` : "/enquire";
}

export function resolveEnquiryType(
  raw?: string | null
): (typeof enquiryTypes)[number] {
  if (!raw) return enquiryTypes[0];
  const exact = enquiryTypes.find(
    (t) => t.toLowerCase() === raw.toLowerCase()
  );
  if (exact) return exact;
  const key = raw.toLowerCase();
  if (key.includes("wedding")) return "Wedding";
  if (key.includes("corporate")) return "Corporate Event";
  if (key.includes("destination")) return "Destination Event";
  if (key.includes("consult")) return "Event Consultation";
  if (key.includes("private") || key.includes("celebration"))
    return "Private Celebration";
  return enquiryTypes[0];
}
