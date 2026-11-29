import { images } from "@/lib/images";
import { formatKES, formatUSD, packages } from "@/lib/packages";

/** Prices in guides come from the packages list so they never disagree with /packages. */
const safari = packages.find((p) => p.slug === "vows-and-safari")!;
const destination = packages.find((p) => p.slug === "destination-wedding")!;
const signature = packages.find((p) => p.slug === "signature-wedding")!;

/**
 * Illustrative split of a wedding budget, used to build the worked example in
 * the cost guide. A planning rule of thumb, not market data.
 */
const budgetSplit: [string, number][] = [
  ["Venue and catering", 40],
  ["Décor, florals and lighting", 15],
  ["Photography and video", 10],
  ["Planning and coordination", 10],
  ["Attire, hair and make-up", 8],
  ["Music, MC and sound", 7],
  ["Cake, stationery and favours", 5],
  ["Transport and logistics", 5],
];

/** Round to the nearest $50 so the example reads like a real budget. */
const share = (total: number, pct: number) =>
  formatUSD(Math.round((total * pct) / 100 / 50) * 50);

export type JournalPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  /** ISO date of the last factual review, for guides that need to stay current. */
  updated?: string;
  readTime: string;
  image: string;
  /** Paragraphs. A block starting with "## " renders as a section heading. */
  content: string[];
};

export const journalPosts: JournalPost[] = [
  {
    slug: "kenya-wedding-cost-breakdown",
    title: "How much does a wedding in Kenya cost? A clear breakdown",
    excerpt:
      "Where the money goes, what changes the total, what destination couples and their guests should budget for, and how to make every shilling count.",
    category: "Weddings",
    date: "2026-11-29",
    updated: "2026-11-29",
    readTime: "8 min",
    image: images.weddingFormal,
    content: [
      "\"How much will it cost?\" is usually the first question couples ask, and the hardest to answer in one number. A garden wedding for sixty in Nairobi and a three-day celebration on the coast for a hundred and fifty are very different things. What we can do is show you how a budget is built, what moves it, and where Marit's own starting points sit.",
      "## The short answer",
      ...packages
        .filter((p) => p.slug !== "corporate")
        .map(
          (p) =>
            `${p.name}: from ${formatUSD(p.fromUSD)} (about ${formatKES(p.fromKES)}), ${p.guests.toLowerCase()}, ${p.where}.`
        ),
      "These are typical total celebration budgets — décor, vendors and orchestration together — not our fee alone. Every proposal is built around your guest list, date and venue, and you will always see clearly what is included.",
      "## Where the money goes",
      `As a planning rule of thumb, here is how a ${formatUSD(signature.fromUSD)} Nairobi wedding budget might divide. Your own split will differ — some couples spend more on food, others on florals or music — but it is a useful starting map.`,
      ...budgetSplit.map(
        ([item, pct]) => `${item} — about ${pct}%, roughly ${share(signature.fromUSD, pct)}.`
      ),
      "On top of this, keep a contingency of 5 to 10 percent for the things nobody plans for: extra guests, a weather back-up, a last-minute change of heart about the flowers.",
      "## What changes the total most",
      "Guest count. Nothing moves a budget like the number of people. Every guest adds a seat, a meal, drinks, a share of décor and often transport. Trimming a list by twenty people usually saves more than any other single decision.",
      "Date and season. Peak months — July to October and December — bring the highest venue and accommodation rates. The green season from April to early June, and weekdays at any time of year, can be noticeably kinder to the budget.",
      "Venue type. A hotel package that includes catering, furniture and staff can be simpler to budget than a garden or private estate, where tents, toilets, power and lighting may all need to be brought in.",
      "Style. A relaxed garden lunch, a black-tie ballroom dinner and a multi-day destination celebration sit at very different points on the scale, even with the same guest list.",
      "## If you are planning from abroad",
      "Destination couples should think in two budgets: yours and your guests'. Your budget covers the celebration. Your guests usually pay their own flights and accommodation, so choose dates and venues with their costs in mind — a cheaper venue on dates when flights are expensive is not a saving for the people you love.",
      "Extra costs to plan for include your own flights and stays, Kenya's electronic travel authorisation for each traveller, documents for a legal ceremony if you are marrying in Kenya, and, for safari celebrations, daily park or conservancy fees for every guest. Our guides to legal marriage in Kenya, guest travel and safari weddings go into each of these.",
      "Many diaspora couples hold a traditional ceremony and a white wedding on the same trip. That saves a long-haul flight for everyone, but budget for two events: traditional ceremonies are often larger, with catering, tents and transport for extended family.",
      "## Paying in shillings or dollars",
      "Many Kenyan suppliers quote in shillings, while hotels, lodges and international guests often think in dollars. Agree early which currency each part of your budget is held in. If you are paying from abroad, exchange rates can move between deposit and final payment, so leave a little room for that.",
      "## How to make every shilling count",
      "Decide your three non-negotiables first — perhaps the food, the photographer and the setting — and spend there. Choose flowers that are in season locally; Kenya grows some of the world's finest roses. Use the venue's natural beauty instead of covering it. Combine moments: a ceremony and reception in one place saves on transport and set-up. And bring in a planner early, when good advice saves the most money.",
      "## How Marit helps",
      "We start with your budget range, not a package. Tell us the number you are comfortable with, your guest count and the feeling you want, and we will show you what is possible, where your money creates the most impact, and what we would recommend leaving out. If you only need advice, our consultation starts from KES 5,000.",
      "Every celebration is different, and supplier prices change. Use this guide as a map, and let us build your real numbers with you.",
    ],
  },
  {
    slug: "maasai-mara-safari-wedding-guide",
    title: "A safari wedding in the Maasai Mara: what's possible and what it costs",
    excerpt:
      "Vows on the open plains, sundowners by the river and a hot-air balloon at dawn — how a Mara wedding works, where it can happen, and what shapes the budget.",
    category: "Destination",
    date: "2026-10-28",
    updated: "2026-10-28",
    readTime: "9 min",
    image: images.maraBalloon,
    content: [
      "Few places on earth feel as cinematic as the Maasai Mara. Golden grass to the horizon, acacia trees in silhouette, elephants moving slowly in the distance, and a sky that turns every colour at sunset. For couples who want a wedding nobody will ever forget, it is hard to imagine a more extraordinary setting.",
      "A safari wedding is also different from a city or beach celebration. Guest numbers, travel, park rules and the rhythm of camp life all shape what is possible. Here is how it works.",
      "## The feel of a Mara wedding",
      "Most Mara weddings are intimate. Safari camps and lodges are deliberately small, and many hold somewhere between a dozen and a few dozen guests. That intimacy is the magic: a ceremony on a ridge overlooking the plains, dinner under the stars around a long table, and a few days of game drives together that turn guests into lifelong friends.",
      "Larger celebrations are possible by combining neighbouring camps or taking a lodge on exclusive use, but if you are imagining two hundred guests, a Nairobi or coast wedding followed by a smaller safari may suit you better.",
      "## Reserve or conservancy?",
      "The Maasai Mara National Reserve is the heart of the ecosystem and home to the famous river crossings of the Great Migration. Around it lie private conservancies, created in partnership with Maasai landowners, where visitor numbers are limited.",
      "For weddings, conservancies often offer more freedom: fewer vehicles, more privacy, and activities such as walking safaris, bush breakfasts and night drives that are not allowed everywhere in the reserve. Many couples hold the ceremony at a conservancy camp and still visit the reserve for game drives. Each camp and conservancy has its own rules on ceremonies and set-up, so this is one of the first things we confirm.",
      "## Moments that make it unforgettable",
      "A dawn hot-air balloon flight over the plains, often followed by a champagne breakfast in the bush. A sundowner ceremony with the sun dropping behind the escarpment. A bush dinner lit by lanterns and firelight. Game drives between celebrations, so guests see lions, elephants and giraffes as part of the weekend. And, where the community welcomes it, a Maasai blessing, songs or beadwork that connect the day to the land and its people.",
      "When Maasai culture is part of a celebration, it should be arranged respectfully and through community partnerships that pay fairly. We work with camps and conservancies that do this well.",
      "## When to go",
      "The dry seasons, roughly late June to October and January to March, are the most reliable. July to October usually brings the Great Migration, with dramatic river crossings often peaking in August and September, which is also when camps are busiest and rates are highest. April and May are the wettest months, and some camps close.",
      "## Getting guests there",
      "Most guests fly from Nairobi's Wilson Airport to one of the Mara's airstrips, a light-aircraft flight of roughly an hour. The drive from Nairobi takes most of a day. Light aircraft have strict luggage limits, often around 15 kg per person in soft bags, so guests usually leave extra luggage in Nairobi.",
      "Plan for at least three nights in the Mara: one to arrive and settle, one for the wedding, and one to enjoy it all with nothing to organise.",
      "## What shapes the cost",
      "A safari wedding is priced very differently from a wedding at home, because guests are usually staying in full-board camps where meals and game drives are included. The main drivers are the number of guests and nights; the camp or lodge level; whether you take exclusive use; flights to and from the Mara; daily park or conservancy fees for every guest, which can be significant in peak season; and the celebration itself — ceremony set-up, décor, music, photography and special experiences such as balloon flights.",
      "Many couples cover the ceremony, dinner and celebration, while guests pay for their own flights and accommodation. Others host everything. Either works; what matters is deciding early and telling guests clearly.",
      "## Our starting point",
      `Marit's Vows & Safari celebrations start from ${formatUSD(safari.fromUSD)} (about ${formatKES(safari.fromKES)}) for up to ${safari.guests.toLowerCase().replace(/^up to /, "")}, covering planning, design and orchestration of the celebration with a safari stay coordinated with your choice of lodge. For comparison, our Destination Wedding package on the coast starts from ${formatUSD(destination.fromUSD)}. Every proposal is tailored to your guest list, dates and camp, and we will show you clearly what is included and what guests pay for themselves.`,
      "## Respecting the wild",
      "Weddings in the Mara follow the rules of the place. No confetti, balloons or plastics that can harm wildlife. Drones are generally not permitted in parks and reserves without special authorisation. Ceremonies are timed around wildlife and park hours. These are not limitations so much as part of the experience: a celebration that leaves the land exactly as you found it.",
      "## How Marit helps",
      "We find the right camp or conservancy for your guest list and season, confirm what is permitted, coordinate flights and transfers, design a ceremony that belongs to the landscape, and orchestrate every moment from the first sundowner to the last game drive. If you want to start your celebration in Nairobi or finish on the coast, we plan the whole journey together.",
      "Park fees, camp rates and rules change from season to season. Use this guide to plan, and we will confirm current details for your dates.",
    ],
  },
  {
    slug: "kenya-wedding-guest-travel-guide",
    title: "Guest travel guide for a Kenya wedding: visas, flights and stays",
    excerpt:
      "Everything your guests need to know before they fly — Kenya's eTA, passports and health, flights into Nairobi and the coast, getting around, where to stay and what to pack.",
    category: "Destination",
    date: "2026-10-09",
    updated: "2026-10-09",
    readTime: "9 min",
    image: images.mombasaCoast,
    content: [
      "Your guests are flying across the world to celebrate with you. The kindest thing you can do is make the journey easy. This guide covers what international guests need to know for a wedding in Kenya, and you are welcome to share it with them directly.",
      "Entry rules, airline routes and health advice change, so treat this as a starting point. Each guest should check the official requirements for their own passport and confirm with their airline before travelling.",
      "## Entry: Kenya's electronic travel authorisation (eTA)",
      "Most visitors to Kenya need an electronic travel authorisation, known as an eTA, which replaced the traditional visa for most nationalities in 2024. Guests apply online before they travel, upload their passport details and itinerary, and pay a fee. Some nationalities, including citizens of East African Community countries and a number of other countries, are exempt, so guests should check whether it applies to them.",
      "Apply only through the official Government of Kenya eTA website. Lookalike sites charge extra fees for the same thing. Processing is often quick, but we recommend guests apply at least two to three weeks before travel to leave room for any problems.",
      "A note for the diaspora: guests who hold a valid Kenyan passport enter as Kenyan citizens. Family members travelling only on a foreign passport usually need an eTA, even if they were born in Kenya.",
      "## Passports and health",
      "Passports should be valid for at least six months beyond the date of arrival, with blank pages for stamps.",
      "Guests arriving from, or transiting through, a country with a risk of yellow fever may be asked for a yellow fever vaccination certificate. Malaria is present in parts of Kenya, including the coast and many safari areas, while the risk in Nairobi is low. Suggest that guests visit a travel clinic six to eight weeks before departure for personal advice on vaccinations and malaria prevention.",
      "Travel insurance that covers medical care and evacuation is strongly recommended, especially if a safari is part of the trip.",
      "## Flights into Kenya",
      "Most international guests will fly into Jomo Kenyatta International Airport in Nairobi (NBO), one of Africa's best-connected airports. There are direct flights from London, Amsterdam, Paris, Dubai, Doha, Istanbul, Addis Ababa, Johannesburg and other hubs, with Kenya Airways, British Airways, KLM, Emirates, Qatar Airways, Turkish Airlines and Ethiopian Airlines among the airlines serving it. Guests from North America typically connect through Europe, the Middle East or Addis Ababa, and Kenya Airways has operated direct flights to New York.",
      "For a coast wedding, guests can connect from Nairobi to Mombasa (MBA) or to Ukunda airstrip for Diani, or fly into Mombasa via the Middle East on some routes. Domestic and safari flights often depart from Nairobi's Wilson Airport, not the main international airport, so guests should check which airport their connection uses.",
      "## Getting around",
      "Nairobi traffic can be heavy, so allow generous time for airport transfers and between events. Licensed taxis and ride-hailing apps are widely used in Nairobi and Mombasa. For wedding weekends, we usually arrange shared shuttles between hotels and venues so guests never have to work out directions after a long flight.",
      "Light aircraft to safari areas usually have strict luggage limits, often around 15 kg per person in soft-sided bags. Guests combining a wedding and a safari should pack accordingly or leave extra luggage at a Nairobi hotel.",
      "## Where guests can stay",
      "Kenya has excellent hotels at every level, from boutique guesthouses and serviced apartments to international five-star hotels, beach resorts and luxury safari camps. For a wedding, it helps to recommend two or three options at different price points close to the venue, and to arrange a group rate where possible.",
      "In peak months, particularly July to October and December, the best rooms book early. Encourage guests to reserve as soon as they receive the save-the-date, ideally with flexible cancellation.",
      "## Money, phones and practicalities",
      "Kenya's currency is the Kenyan shilling (KES). Cards are widely accepted in hotels, restaurants and larger shops, and ATMs are easy to find in towns. M-Pesa mobile money is used almost everywhere. Some guests may want a little cash for tips, markets and small purchases.",
      "Local SIM cards and eSIMs are easy to buy at the airport or in town; a passport is needed to register a SIM. Kenya uses UK-style three-pin plugs (Type G) and 240-volt power.",
      "Single-use plastic bags are banned in Kenya, so guests should avoid packing items in them and leave duty-free shopping bags behind.",
      "## What to pack",
      "Nairobi evenings can be cool, especially from June to August, so a light jacket or wrap is useful. The coast is hot and humid all year. For safari, neutral colours, layers for chilly early mornings, a hat, sunscreen and insect repellent are essentials. If your celebration has a dress code, a traditional element or a theme, tell guests early so they can plan.",
      "## Keeping guests informed",
      "A simple wedding website or a WhatsApp group with travel information, key dates, venue addresses and a contact on the ground makes a huge difference. Send save-the-dates nine to twelve months ahead for destination weddings, so guests can book flights and leave in good time.",
      "## How Marit helps your guests",
      "We look after the guest journey as part of the celebration: recommended stays and group rates, airport welcomes, transfers and shuttles, welcome packs, safari and coast extensions, and a single point of contact your guests can message on the ground. You focus on each other. We make sure everyone arrives settled.",
      "Information in this guide was reviewed in October 2026. Entry requirements, airline routes and health advice can change, so always check official sources before travelling.",
    ],
  },
  {
    slug: "planning-a-kenyan-traditional-ceremony-from-abroad",
    title: "Planning a Kenyan traditional ceremony from abroad",
    excerpt:
      "Ruracio, ngurario, koito, ayie and more — a respectful guide for diaspora couples bringing family traditions home, and for partners meeting them for the first time.",
    category: "Weddings",
    date: "2026-10-06",
    updated: "2026-10-06",
    readTime: "9 min",
    image: images.heritageAttire,
    content: [
      "For many Kenyans living abroad, a wedding is not one day but a journey home. Before or alongside the white wedding, there is often a traditional ceremony: families meeting, elders speaking, gifts exchanged, songs at the gate and blessings that tie two families together.",
      "If you live in London, Toronto, Dubai or Houston, planning that from a distance raises real questions. When should it happen? Who speaks for you if your parents are abroad too? How do you explain it to a partner, or to guests, who have never seen one? This guide is here to help you think it through.",
      "## First, a note on respect",
      "Kenya has more than forty communities, and each has its own customs. Even within one community, traditions differ from region to region and family to family. The descriptions below are a general introduction, not a rulebook. Your parents, aunties, uncles and elders are the authorities on how your family does things, and their guidance always comes first.",
      "Our role as planners is to support the family's tradition, not to direct it. We handle the logistics so that your elders can focus on what only they can do.",
      "## Common elements across many communities",
      "Although the details vary, many Kenyan traditional ceremonies share a familiar shape. The groom's family announces its intention and visits the bride's family. Spokespeople from both sides discuss the dowry, often with humour, theatre and long negotiation. Gifts are presented. A meal is shared, often including a slaughtered goat or ram. Elders give blessings and advice to the couple. And there is music, dancing and plenty of food for everyone who comes.",
      "Traditional ceremonies are usually large, open and generous. Neighbours, extended family and friends may all attend, and it is common to host far more guests than at the white wedding.",
      "## Some ceremonies you may hear about",
      "Among the Kikuyu, ruracio refers to the dowry process, which may unfold over more than one visit. It is often followed by ngurario, a celebration that seals the union. In many ngurario ceremonies, the groom must find his bride among a group of women whose faces are covered — a joyful moment that guests love.",
      "Among the Kalenjin, koito is the engagement and dowry ceremony at which families formally agree to the marriage. It often includes blessings from elders and the sharing of mursik, the traditional fermented milk.",
      "Among the Luo, ayie marks the bride's family accepting the groom's proposal, and dowry is traditionally discussed in terms of cattle, even where cash is now often used.",
      "These are just three examples. Luhya, Kamba, Kisii, Meru, Maasai, Mijikenda, Somali, Swahili and many other communities have their own beautiful traditions, and many couples bring together two different ones.",
      "## Timing: one trip or two?",
      "The biggest decision for diaspora couples is whether the traditional ceremony and the white wedding happen on the same trip.",
      "Holding them in the same trip — for example, a ruracio on Saturday and a church or garden wedding the following weekend — means one long-haul flight for you and your overseas guests, and it is increasingly popular. The cost is pace: two major events close together need careful planning and a team on the ground.",
      "Holding them on separate trips gives each ceremony its own space and is often what families prefer, especially when dowry discussions happen over more than one visit. It also means more travel and more time off work.",
      "December is a popular choice because many Kenyans abroad travel home for the holidays, so family is already there. It also means busy venues, high fares and tight supplier availability, so book early.",
      "## Who speaks for you?",
      "Traditional negotiations are led by family representatives. If your parents also live abroad, or if family circumstances are complicated, decide early who will represent you: an uncle, an aunt, a respected family friend or an elder from your community. Give them time to prepare and make sure they are comfortable with the role. This is a family decision, and one to settle before any dates are fixed.",
      "## Welcoming a partner or guests from another culture",
      "If your partner is not Kenyan, or comes from a different community, the traditional ceremony can be one of the most meaningful days of the whole celebration. Help them prepare: explain what will happen, who will speak, what to wear and what is expected of them. A short printed or digital programme, or a relative assigned to guide them, makes international guests feel welcome rather than lost.",
      "Traditional attire is part of the joy. Matching outfits in kitenge, kikoy or community-specific dress for the couple, the families and sometimes the guests are common, and Nairobi's tailors can make them beautifully — but allow time for fittings, especially if you are measuring from abroad.",
      "## Is a traditional ceremony a legal marriage?",
      "Kenya's Marriage Act, 2014 recognises customary marriages, and they need to be registered with the Registrar of Marriages. Whether your particular ceremony completes a customary marriage depends on your community's customs and the steps taken. If legal recognition matters to you, for example for immigration or name changes abroad, confirm the requirements with the Registrar or a lawyer. Many diaspora couples also hold a civil or church wedding, which gives them a certificate that is straightforward to use overseas.",
      "## Practical things to plan",
      "Venue: many ceremonies are hosted at the bride's family home, which may need tents, chairs, lighting, power and toilets for a large crowd. Catering for a guest list that is hard to predict. Transport for elders and relatives travelling from other towns. Sound and an MC who understands the customs and can explain them gently to guests. Photography and, increasingly, a livestream for relatives who cannot travel. And a weather plan, because most ceremonies happen outdoors.",
      "Dowry and gifts themselves are a family matter. What we can help with is everything around them: the setting, the programme, the hospitality and the timing.",
      "## How Marit helps",
      "We work alongside your family to make the day run smoothly: tents and décor that honour your heritage, catering, guest transport, programme and timing, traditional attire coordination, photography and livestreaming, and on-the-day orchestration. If your white wedding is part of the same trip, we plan both together so the days flow into each other instead of competing.",
      "Tell us which traditions you are bringing together, where your family is based and when you hope to travel home. We will listen first, and then help you plan a celebration that your elders, your guests and you will remember.",
    ],
  },
  {
    slug: "diani-vs-zanzibar-vs-mauritius-beach-wedding",
    title: "Diani vs Zanzibar vs Mauritius for a beach wedding",
    excerpt:
      "Three Indian Ocean favourites compared honestly — getting there, beaches, weather, culture, safari add-ons and budget — so you can choose the shore that fits your celebration.",
    category: "Destination",
    date: "2026-10-05",
    updated: "2026-10-05",
    readTime: "9 min",
    image: images.dianiWater,
    content: [
      "If you are dreaming of saying your vows on white sand by the Indian Ocean, three names come up again and again: Diani on Kenya's south coast, the Tanzanian island of Zanzibar, and Mauritius. All three are beautiful. They are also very different in how they feel, how guests get there and what the celebration can include.",
      "We plan celebrations in Kenya, so we are naturally fond of Diani. But the right destination is the one that fits your guests, your budget and the story you want to tell, so this comparison is written to be fair. If Zanzibar or Mauritius suits you better, we would rather you knew.",
      "## At a glance",
      "Diani is a long, wide stretch of white-sand beach backed by tropical forest, with a relaxed, easy-going feel and the rest of Kenya, including world-class safari, close at hand. Zanzibar is a spice island with deep Swahili and Arab heritage, the historic Stone Town and a dramatic range of beaches. Mauritius is a polished island of luxury resorts, lagoons and mountains, with a long-established wedding industry.",
      "## Getting there",
      "Diani is reached by a short domestic flight from Nairobi to Ukunda airstrip, close to the beach, or by flying into Mombasa and driving south. Many international guests connect through Nairobi, which is one of Africa's best-connected airports, and that makes it easy to add a few days in the city or on safari.",
      "Zanzibar has its own international airport with connections through the Middle East, East Africa and some direct seasonal flights from Europe. Mauritius is the furthest from the African mainland, but it has strong long-haul links, particularly from Europe and through Dubai, so for many European guests it is a straightforward journey.",
      "Visa rules differ for each country and change from time to time. Kenya currently asks most visitors to apply for an electronic travel authorisation before travel. Check the current requirements for each guest's passport before you send save-the-dates.",
      "## The beaches and the sea",
      "Diani's beach is long, wide and soft, with water that stays swimmable for much of the day. Reef protects much of the shore, and at low tide rock pools appear. It is a beach that suits large ceremonies, beach dinners and barefoot receptions.",
      "Zanzibar's beaches vary a great deal by coast. The north, around Nungwi and Kendwa, is known for swimmable water at most tides and beautiful sunsets. The east coast, around Paje, has dramatic tides that can carry the sea far out for hours, which is stunning for photographs but needs careful ceremony timing.",
      "Mauritius is ringed by coral lagoons with calm, clear water, and many resorts sit directly on their own stretch of sand. Beach space is often resort-managed, which brings polish and privacy but can mean less flexibility over where and how you set up.",
      "## Weather and the best months",
      "On the Kenyan coast, the most reliable months are roughly July to October and January to March. The long rains, usually heaviest from April to early June, are the time to avoid an open beach ceremony.",
      "Zanzibar's pattern is broadly similar, with its main rains usually falling from around March to May and lighter rains around November.",
      "Mauritius is in the southern hemisphere, so its seasons run the other way. Its warm, humid summer from around November to April is also its cyclone season. The cooler months from around May to October are drier, though some coasts can be windy.",
      "## Culture and atmosphere",
      "Diani blends Swahili coastal culture with an international beach community. It feels relaxed rather than formal, and it is easy to bring in Kenyan design, food, music and family traditions — something many diaspora couples especially value.",
      "Zanzibar has an extraordinary sense of history, from the carved doors and alleys of Stone Town to spice farms and dhow sailing. It is a predominantly Muslim island, so modest dress in town and respect for local customs, especially during Ramadan, are part of planning.",
      "Mauritius mixes Indian, African, French and Chinese influences into a cosmopolitan island culture. Its wedding scene is highly resort-led, which suits couples who want a seamless, all-in-one experience.",
      "## Adding a safari",
      "This is where Diani stands apart. From the Kenyan coast, guests can fly to the Maasai Mara, Amboseli or Tsavo in a short hop, and some of Kenya's great wildlife areas can be combined in a single trip. A beach wedding followed by a safari — or a safari honeymoon — is simple to arrange.",
      "Zanzibar also pairs well with safari, through flights to Tanzania's national parks such as the Serengeti. Mauritius has no safari; couples who want wildlife usually add a separate trip to the African mainland.",
      "## Budget and guest experience",
      "Costs depend far more on the venue, the season and your guest list than on the destination name. Diani offers a wide range, from boutique hotels and private villas to luxury resorts, which makes it easier to host guests on different budgets. Zanzibar offers a similar spread. Mauritius is generally known for its premium resorts, and accommodation there often sits at the higher end.",
      "For any of the three, consider the total cost to your guests — flights, stays and time off work — as well as your own budget. A destination that is a little cheaper for you can be much more expensive for the people you most want there.",
      "## Getting legally married",
      "All three destinations allow foreign couples to marry, each with its own paperwork, notice periods and documents. Many couples choose to complete the legal formalities at home and hold a symbolic ceremony on the beach, which removes most of the paperwork. If you want to marry legally in Kenya, read our guide to how to legally marry in Kenya as a foreigner.",
      "## Which one is right for you?",
      "Choose Diani if you want a relaxed beach celebration with room for a big guest list, Kenyan culture and family woven in, and the option of a safari before or after.",
      "Choose Zanzibar if history and atmosphere matter most — Stone Town, spice-island character and sunset dhows — and you are happy to plan around its tides and customs.",
      "Choose Mauritius if you want a polished resort experience with everything in one place, your guests are mostly flying from Europe, and safari is not part of the plan.",
      "## How Marit can help",
      "If Diani or anywhere on the Kenyan coast feels right, we will be your team on the ground: venue and season advice, guest travel and stays, ceremony design and full orchestration across the celebration days — plus a safari extension if you want one. Tell us your date window, where your guests are flying from and the feeling you want, and we will be honest about whether Kenya's coast is the right fit.",
      "Travel information, visa rules and flight routes change. Use this guide to compare, and confirm the details for your dates before booking.",
    ],
  },
  {
    slug: "best-time-of-year-for-a-kenya-wedding",
    title: "The best time of year for a Kenya wedding",
    excerpt:
      "Dry seasons, rains, the Great Migration and holiday peaks — a season-by-season guide to choosing your date in Nairobi, on the coast or on safari.",
    category: "Destination",
    date: "2026-10-05",
    updated: "2026-10-05",
    readTime: "8 min",
    image: images.maraBalloon,
    content: [
      "Kenya sits on the equator, so there is no cold winter to avoid. What shapes your wedding date is rain, wildlife, heat on the coast and how busy the country is when your guests want to travel. Choose well and the landscape does half the styling for you.",
      "Here is how the year really moves, and how we help couples choose a date that works for the celebration, the guests and the budget.",
      "## The short answer",
      "Kenya has two main dry seasons: roughly late June to October, and from late December to early March. These are the most reliable months for outdoor ceremonies anywhere in the country. Kenya also has two rainy seasons: the long rains, roughly April to early June, and the short rains, usually from late October or November into December.",
      "Rains in Kenya rarely last all day. They often arrive as heavy afternoon or evening showers with clear mornings. But for a wedding, reliability matters more than averages, so we plan every outdoor moment with a covered alternative whatever the month.",
      "## Late June to October: the classic season",
      "This is Kenya at its most dependable. Skies are mostly clear, the air is dry and the light is beautiful for photography. In Nairobi, days are mild, typically in the low twenties Celsius, and evenings are genuinely cool — plan for wraps, heaters or fire pits if you are celebrating outdoors after sunset.",
      "July to October is also when the Great Migration usually reaches the Maasai Mara, with dramatic river crossings often peaking in August and September. If a safari wedding or a safari for your guests is part of the dream, this is the window.",
      "The trade-off is demand. July and August overlap with European and American summer holidays, so the best lodges, camps and coastal villas book up well ahead and rates are at their highest. For this season, enquire nine to twelve months out.",
      "## Late December to early March: warm, dry and festive",
      "The second dry season brings hot, sunny days, especially on the coast. Diani and Watamu are at their most tropical, with warm turquoise water and long golden evenings. Inland, the Mara and Amboseli are dry and green from the short rains, and Kilimanjaro views from Amboseli are often at their best on clear early mornings.",
      "December deserves its own note. It is the month when many Kenyans living abroad come home, which makes it the most popular time for diaspora weddings — family is already travelling. It also means Christmas and New Year peak rates, busy flights and venues that book early. If you want a December date, treat it like July: secure the venue first.",
      "## April to early June: the green season",
      "The long rains are Kenya's wettest period, with April and May usually the heaviest months — and on the coast, May can be especially wet. Some safari camps and coastal hotels close for maintenance during these weeks.",
      "For the right couple, though, the green season is a gift. Landscapes are lush, rates are often noticeably lower, and you will have far more choice of venues and suppliers. An indoor, marquee or covered celebration in Nairobi can be every bit as beautiful in May as in August. We recommend this season for couples who want value and flexibility, with a fully covered plan rather than one that depends on the sky.",
      "## Late October to December: the short rains",
      "The short rains are lighter and less predictable than the long rains, often arriving as brief showers. Many weddings take place happily in November with a sensible weather plan. Early in this window you may still catch the end of the migration in the Mara; by mid-December the festive peak begins.",
      "## Region by region",
      "Nairobi sits at roughly 1,700–1,800 metres, so it is pleasant all year with cool evenings. It suits weddings in any season, provided outdoor elements have a covered alternative during the rains.",
      "The coast — Diani, Mombasa and Watamu — is hot and humid year-round. The most comfortable months for guests are usually July to October, when sea breezes keep things fresh, and January to March, when it is hotter but dry. Avoid relying on an open beach ceremony in April to June.",
      "The Maasai Mara is at its most spectacular from July to October. January to March is also excellent, quieter and dry. Many camps are limited or closed in April and May.",
      "Amboseli is best in the dry seasons, when wildlife gathers around the swamps and the mountain views are more often clear.",
      "## Dates to check before you commit",
      "Kenyan public holidays — including Easter, Madaraka Day on 1 June, Mashujaa Day on 20 October, Jamhuri Day on 12 December, Christmas and Boxing Day — can affect government offices, supplier availability and travel. If you are having a legal ceremony in Kenya, avoid planning your registry appointment around them. Ramadan and Eid dates move each year and matter for coastal venues and Muslim families. School holiday calendars in your guests' home countries matter too: they decide when families can actually fly.",
      "## How we help you choose",
      "When you enquire, tell us your preferred months, where your guests are flying from and the feeling you want — a cool garden evening in Nairobi, a barefoot beach ceremony or vows with the Mara behind you. We will tell you honestly which dates suit that vision, what each season costs and how we would plan for the weather.",
      "Weather patterns in Kenya vary from year to year, and rainy seasons can start early or late. Use this guide to shortlist, and let us confirm the details for your venue and date.",
    ],
  },
  {
    slug: "how-to-legally-marry-in-kenya-as-a-foreigner",
    title: "How to legally marry in Kenya as a foreigner",
    excerpt:
      "Documents, notice periods, ceremony types and timelines for international couples — plus the simpler option most destination couples choose.",
    category: "Destination",
    date: "2026-10-05",
    updated: "2026-10-05",
    readTime: "9 min",
    image: images.dianiSunset,
    content: [
      "Kenya is one of the few places where you can say your vows on a white-sand beach in the morning and watch elephants cross the plains by evening. It is also a country where foreigners can legally marry, and where the paperwork is manageable with a little planning.",
      "This guide covers what international couples need to know. Requirements and fees are set by Kenya's Registrar of Marriages and can change, so treat this as a planning map and confirm the details for your situation before you book flights. When you plan with Marit, we check the current requirements with the Registrar for you.",
      "## Two routes: legal in Kenya, or legal at home",
      "Most destination couples choose one of two routes. The first is a legally binding marriage in Kenya, registered under Kenya's Marriage Act, 2014. The second is to complete the legal formalities at home, often a short registry appointment, and hold a symbolic ceremony in Kenya with the full celebration, vows and guests.",
      "The symbolic route removes almost all of the paperwork and timing risk, and your guests will not know the difference. The legal route means your certificate comes from Kenya. Both are beautiful; the right one depends on your timeline and what matters to you.",
      "## Who can marry in Kenya",
      "Both partners must be at least 18 years old, free to marry (single, divorced or widowed), and marrying of their own free will. Neither partner needs to be a Kenyan citizen or resident.",
      "Kenyan law recognises civil, Christian, Hindu, Islamic and customary marriages. Most international couples choose a civil marriage, conducted by a Registrar of Marriages, or a Christian marriage, conducted by a licensed minister.",
      "## Documents you will typically need",
      "Valid passports for both partners, plus copies. Passport-size photographs. Birth certificates. Evidence that you are free to marry, usually a certificate of no impediment or a sworn affidavit of single status from your home country. If either of you has been married before, the decree absolute or divorce certificate, or the former spouse's death certificate. Two witnesses over 18 with their passports or national IDs.",
      "Documents not in English generally need a certified translation. Some couples are also asked for proof of the documents' authenticity. Start gathering these early, because certificates of no impediment can take weeks to issue in some countries.",
      "## Notice of intention to marry",
      "Before a civil or Christian marriage, the couple gives notice of intention to marry, which in Kenya is now lodged through the government's eCitizen portal. The notice is published for at least 21 days before the wedding, and it remains valid for a limited period (typically three months), so the ceremony must take place within that window.",
      "If you cannot meet the 21-day period, the Registrar can grant a special licence that shortens it, for an additional fee. Plan for the standard notice period wherever possible; it is the least stressful route.",
      "Expect the Registrar to want to see original documents, and plan for both of you to be in Kenya a few days before the ceremony in case an in-person appointment is required.",
      "## The ceremony and certificate",
      "A civil ceremony can take place at a Registrar's office, or a registrar can officiate at your chosen venue, which usually carries an extra fee. A Christian ceremony is led by a licensed minister at a licensed place of worship or approved venue. Your two witnesses sign the register with you.",
      "You receive a Kenyan marriage certificate. Before you travel, check with your home country's registry whether it needs legalisation, translation or registration to be recognised there.",
      "## A realistic timeline",
      "Six to twelve months ahead: decide between the legal and symbolic routes, choose your region and season, and book the venue. Three to four months ahead: request your certificates of no impediment and gather documents. Around two months ahead: lodge the notice of intention to marry. One week ahead: arrive in Kenya, attend any Registrar appointment and confirm witnesses. Wedding day: sign, celebrate, and let us handle everything else.",
      "## Choosing when and where",
      "Kenya's main dry seasons run roughly from late June to October and from December to March. July to October also brings the Great Migration to the Maasai Mara. The coast at Diani is warm year-round, with the long rains usually falling between April and June.",
      "## How Marit helps",
      "We become your team on the ground: confirming current Registrar requirements, booking a registrar or minister for your venue, coordinating witnesses if you need them, and building the paperwork timeline into your wider plan. You focus on the vows. We handle the rest.",
      "Requirements in this guide were reviewed in October 2026. Always confirm with the Registrar of Marriages or your planner before making travel decisions.",
    ],
  },
  {
    slug: "destination-wedding-venues-kenya",
    title: "Best destination wedding venues in Kenya",
    excerpt:
      "From Nairobi rooftops to Diani shores — a considered guide to celebrating in Kenya.",
    category: "Destination",
    date: "2026-03-12",
    readTime: "6 min",
    image: images.dianiWater,
    content: [
      "Kenya offers something rare for destination weddings: genuine luxury alongside landscapes that feel cinematic without trying.",
      "Nairobi brings sophisticated hotels, gardens and private estates. The coast — Diani, Watamu, Mombasa — offers light, warmth and water. Further inland, the Mara and Amboseli create ceremonies guests will never forget.",
      "The right venue is not only beautiful. It must hold your guest count, support your timeline, and feel like you. That is where orchestration begins.",
      "If you are planning from abroad, start with season, guest travel and the emotional tone of the day. Then choose the place that makes everything else possible.",
    ],
  },
  {
    slug: "planning-a-wedding-in-kenya-from-abroad",
    title: "Planning a wedding in Kenya from abroad",
    excerpt:
      "How international couples in the UK, US, UAE and beyond can create a Kenya celebration — without flying in for every decision.",
    category: "Destination",
    date: "2026-02-20",
    readTime: "8 min",
    image: images.weddingEditorial,
    content: [
      "Distance should not mean uncertainty. With the right partner on the ground in Kenya, planning from London, Dubai, New York or Johannesburg can feel clear and calm.",
      "Begin with vision and constraints: date window, guest numbers, budget band and the kind of experience you want people to feel — city elegance, coastal light or wilderness drama.",
      "Then lean on local orchestration: venues, vendors, timelines, guest logistics and the quiet details that make a destination wedding feel effortless for everyone flying in.",
      "Your first message to Marit only needs the essentials — where you live now, where in Kenya you're drawn to, and what matters most. We reply within 2 hours with a clear next step.",
      "Marit exists for exactly this: you imagine it from abroad. We orchestrate everything in Kenya.",
    ],
  },
  {
    slug: "nairobi-wedding-venues",
    title: "Nairobi wedding venues worth knowing",
    excerpt:
      "City elegance for couples who want intimacy, architecture and atmosphere.",
    category: "Weddings",
    date: "2026-01-18",
    readTime: "5 min",
    image: images.weddingFormal,
    content: [
      "Nairobi's best wedding venues share a quality: they feel intentional. Gardens that hold soft light. Rooms with presence. Outdoor spaces that still feel composed.",
      "Whether you want a black-tie evening or a sunlit gathering, the city can hold both — when the venue, flow and styling are designed as one experience.",
      "We help couples look beyond aesthetics alone: access, guest comfort, weather contingencies and how the day will actually move.",
    ],
  },
  {
    slug: "luxury-wedding-planners-kenya",
    title: "What luxury wedding planning in Kenya should feel like",
    excerpt:
      "Premium is not more decoration. It is more clarity, care and presence.",
    category: "Brand",
    date: "2025-12-04",
    readTime: "4 min",
    image: images.hero,
    content: [
      "Luxury wedding planning is not a longer checklist. It is the freedom to be fully present while someone exceptional manages every detail behind the scenes.",
      "At Marit, that means listening first, curating with purpose, and orchestrating with precision — so your day feels unmistakably yours.",
      "If you are searching for a planner in Kenya who understands both African soul and international expectation, you are in the right place.",
    ],
  },
];

export function getJournalPost(slug: string) {
  return journalPosts.find((post) => post.slug === slug);
}

export function getRelatedJournalPosts(slug: string, limit = 2) {
  const current = getJournalPost(slug);
  if (!current) return [];
  const sameCategory = journalPosts.filter(
    (post) => post.slug !== slug && post.category === current.category
  );
  const others = journalPosts.filter(
    (post) => post.slug !== slug && post.category !== current.category
  );
  return [...sameCategory, ...others].slice(0, limit);
}
