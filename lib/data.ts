import manifest from "./manifest.json";

export type Img = { src: string; w: number; h: number };
const M = manifest as unknown as Record<string, Img[]>;
export const imgs = (group: string) => M[group] ?? [];
export const img = (group: string, n: number) => M[group][n - 1];

export const site = {
  name: "Buzz Tiger",
  tagline: "Amplify the roar of your brand",
  email: "info@buzztiger.in",
  phone: "+91 91379 39951",
  phoneHref: "+919137939951",
  address: ["701, Peninsula Plaza", "A-16 Veera Industrial Estate", "Andheri West, Mumbai 400053"],
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Peninsula+Plaza+Veera+Industrial+Estate+Andheri+West+Mumbai",
  hours: "Mon to Sat, 8 am to 6 pm. Sunday closed.",
  instagram: "https://www.instagram.com/roarofbuzztiger/",
  brochure: "/brochure/Buzztiger-Company-Portfolio-2023.pdf",
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about/", label: "About" },
  { href: "/services/", label: "Services" },
  { href: "/work/", label: "Work" },
  { href: "/team/", label: "Team" },
  { href: "/contact/", label: "Contact" },
];

export const stats = [
  { value: 2018, label: "Roaring since", plain: true },
  { value: 50, suffix: "+", label: "Brands and collaborations" },
  { value: 4, label: "Markets: India, Dubai, Australia, Canada" },
  { value: 6, label: "Industries: wellness, F&B, fashion, art, NGO, lifestyle" },
];

export type Service = {
  slug: string;
  name: string;
  short: string;
  lead: string;
  body: string[];
  items: { name: string; img?: Img }[];
  hero: Img;
  card?: Img;
  work?: Img[];
};

export const services: Service[] = [
  {
    slug: "branding",
    name: "Branding",
    short: "Identity, strategy and the story people remember.",
    lead: "Strategy without design is lifeless. Design without strategy is mute.",
    body: [
      "Your business is never defined by just a logo, but by what sets you apart from the competition. Branding gives your company a distinct place in the minds of consumers.",
      "Through in-depth research and strategy we define your brand's past, present and future, then bring multidisciplinary ideas to life as timeless brand stories.",
    ],
    items: [
      "Brand Guidelines", "Logo Design", "Collateral Design", "Packaging Design", "Brand Strategy",
      "Creative Strategy", "Brand Communication", "Identity Design", "Positioning & Purpose", "Brand Naming",
    ].map((name) => ({ name })),
    hero: img("illo", 1),
    work: [img("brand", 3), img("brand", 9), img("brand", 1), img("brand", 13), img("brand", 17), img("candle", 1)],
  },
  {
    slug: "marketing",
    name: "Marketing",
    short: "Campaigns, content and collaborations that get heard.",
    lead: "Marketing builds a bridge between your idea and the people it was made for.",
    body: [
      "Marketing is required at every stage of your brand: launch, development, growth and expansion. We give you a plan, projecting the response we expect on a quarterly and annual basis.",
      "We research who your customers are and how their behaviour is changing, find what sets you apart from competitors, then build the road map: product inputs, pricing models, promotional channels and timelines for every phase.",
    ],
    items: [
      { name: "Digital Marketing", img: img("illo", 20) },
      { name: "Campaign Development & Management", img: img("illo", 7) },
      { name: "Content Strategy", img: img("illo", 11) },
      { name: "Collaborations & Associations", img: img("illo", 12) },
      { name: "Influencer Marketing", img: img("illo", 8) },
      { name: "Offline Marketing & Cross Promotions", img: img("illo", 2) },
    ],
    hero: img("illo", 2),
    work: [img("social", 2), img("social", 5), img("social", 7), img("social", 13), img("social", 17), img("social", 21)],
  },
  {
    slug: "technical-solutions",
    name: "Technical Solutions",
    short: "Websites, apps, UI/UX and SEO, built to perform.",
    lead: "Talking about brand experiences, let's get technical.",
    body: [
      "We build interfaces that focus on looks and style without losing sight of performance. Our work ranges from highly customised, multi-location franchise websites to web design for small businesses.",
      "With hands-on experience building mobile apps and websites, our track record for customer service has been excellent.",
    ],
    items: [
      { name: "UI/UX Design", img: img("illo", 13) },
      { name: "Website Development & Maintenance", img: img("illo", 14) },
      { name: "SEO", img: img("illo", 15) },
      { name: "Mobile Apps", img: img("illo", 21) },
    ],
    hero: img("illo", 5),
    work: [img("web", 1), img("web", 2)],
  },
  {
    slug: "consultancy",
    name: "Consultancy",
    short: "A road map when the execution energy is there but ideas run out.",
    lead: "Pumped up about execution but running out of ideas? We have got your back.",
    body: [
      "Our consultancy brings the same people who build brands every day to your table: strategists, designers, technologists and specialist advisors.",
      "Whether you need a fresh direction for the brand, a marketing plan, a technical audit or HR and legal grounding, we work in sync with your team and hand you a clear plan.",
    ],
    items: [
      { name: "Branding", img: img("illo", 10) },
      { name: "Marketing", img: img("illo", 23) },
      { name: "Technical", img: img("illo", 24) },
      { name: "Legal", img: img("illo", 25) },
      { name: "HR", img: img("illo", 26) },
    ],
    hero: img("illo", 3),
  },
  {
    slug: "export-trading",
    name: "Export Trading",
    short: "Setting up a market for your brand in a new country.",
    lead: "When there are sky-touching ambitions, there are no boundaries.",
    body: [
      "While you are wondering how to expand your audience, we are setting up a market for your brand in a new country altogether.",
      "We connect Indian brands with buyers abroad across the categories below, and bring the branding and marketing muscle needed to launch there.",
    ],
    items: [
      { name: "Skincare", img: img("illo", 16) },
      { name: "Lifestyle & Wellness", img: img("illo", 17) },
      { name: "Food & Beverages", img: img("illo", 18) },
      { name: "Food & Beverages (Veterinary)", img: img("illo", 19) },
      { name: "Clothing & Textile", img: img("illo", 20 - 0) },
      { name: "Nutraceuticals", img: img("illo", 21 - 0) },
      { name: "Automobiles & Technology", img: img("illo", 22) },
    ],
    hero: img("illo", 4),
  },
];

/* fix illustration indices for export / tech after mapping (see manifest order) */
{
  const ill = imgs("illo");
  // manifest illo order: 0 Branding,1 Marketing,2 Consulting,3 Export,4 Technical,5 Innovation,6 Voice,7 TechStrategy,
  // 8 Branding-1,9 Photography,10 ContentStrategy,11 Collab,12 UIUX,13 WebDev,14 SEO,15 Skincare,16 Wellness,17 F&B,
  // 18 F&B vet,19 Clothing,20 Nutraceuticals,21 Auto,22 Marketing,23 Technical,24 Legal,25 HR
  const s = Object.fromEntries(services.map((x) => [x.slug, x]));
  s["branding"].hero = ill[0];
  s["marketing"].hero = ill[1];
  s["marketing"].items = [
    { name: "Digital Marketing", img: ill[22] },
    { name: "Campaign Development & Management", img: ill[8] },
    { name: "Content Strategy", img: ill[10] },
    { name: "Collaborations & Associations", img: ill[11] },
    { name: "Brand Building", img: ill[6] },
    { name: "Influencer & Offline Marketing", img: ill[5] },
  ];
  s["technical-solutions"].hero = ill[4];
  s["technical-solutions"].items = [
    { name: "UI/UX Design", img: ill[12] },
    { name: "Website Development & Maintenance", img: ill[13] },
    { name: "SEO", img: ill[14] },
    { name: "Mobile Apps & Strategy", img: ill[7] },
  ];
  s["consultancy"].hero = ill[2];
  s["consultancy"].items = [
    { name: "Branding", img: ill[8] },
    { name: "Marketing", img: ill[22] },
    { name: "Technical", img: ill[23] },
    { name: "Legal", img: ill[24] },
    { name: "HR", img: ill[25] },
  ];
  s["export-trading"].hero = ill[3];
  s["export-trading"].items = [
    { name: "Skincare", img: ill[15] },
    { name: "Lifestyle & Wellness", img: ill[16] },
    { name: "Food & Beverages", img: ill[17] },
    { name: "Food & Beverages (Veterinary)", img: ill[18] },
    { name: "Clothing & Textile", img: ill[19] },
    { name: "Nutraceuticals", img: ill[20] },
    { name: "Automobiles & Technology", img: ill[21] },
  ];
}

export const principles = [
  { t: "Your brand's growth is our badge of honour." },
  { t: "When it comes to creativity, the sky is the limit." },
  { t: "We work in sync.", d: "The moment we get your brief, strategy is drafted, brainstormed with creatives and operations, and executed in parallel." },
  { t: "Growth is an investment.", d: "When it comes to the development of your brand, we make sure every rupee works. #budgetfriendly" },
  { t: "We let our zest reflect in our work." },
  { t: "Our scope sees no boundaries.", d: "Serving brands on a global level." },
];

export const testimonials = [
  {
    q: "I needed to refresh my menu and web presence and Buzztiger did just that, with professional focus, technical nous and great customer orientation. They took me on a journey with many design concepts which helped me clarify my preferences and see the possibilities. That's five stars from me. I'll be back.",
    n: "Deepanshu Singh",
    r: "Founder, Punjabi by Nature, Melbourne",
  },
  {
    q: "Buzztiger clearly knows how to make your brand an exceptional one from the usual. Their innovative ideas have made my brand look rich and international, and most important is how they stay in close touch with the customers.",
    n: "Eklavya Rishi",
    r: "Founder, Botany Bar, India",
  },
  {
    q: "Wonderful creativity and design. The entire presentation was excellent. Srishti and her team had to work late hours as we were running against time, but they delivered, and that too in style.",
    n: "Sangeet Modi",
    r: "President, Rotary Club of Mumbai Royals",
  },
  {
    q: "Really thankful to Buzztiger for all our social media posts. Give them free rein and they can create magic.",
    n: "Susan Lakshman",
    r: "Founder, Bella Curve, India",
  },
  {
    q: "Awesome experience of social media marketing! A very professional and hardworking team who helps your business grow in leaps.",
    n: "Radhika Mehta",
    r: "Founder, Pure Jiva",
  },
];

export const team: { n: string; r: string; q?: string; photo?: Img }[] = [
  { n: "Srishti Rishi", r: "CEO & Founder", q: "Can't stop. Won't stop.", photo: img("team", 1) },
  { n: "Gopi Kanani", r: "Head of Marketing & Strategy", q: "You can't spell strategy and my name without a G." },
  { n: "Suhasini Vivek", r: "Head of Creativity & Design", q: "There are three responses to a piece of design: yes, no, and WOW! Wow is the one to aim for." },
  { n: "Arsalaan Khan", r: "Tech Head", q: "A senior developer doesn't just write code. They make good decisions that prevent problems." },
  { n: "Dhanesh Unnikrishnan", r: "Photography & Videography Director", q: "A creative maverick floating through the industry with his camera." },
  { n: "Apeksha Parekh", r: "Legal Advisor", q: "Making sure your ideas and words are valuable and legally well protected." },
];

export const press = [
  { n: "Official Vocal for Local", i: img("press", 1) },
  { n: "The Business Press", i: img("press", 2) },
  { n: "The Balls of Steel Show", i: img("press", 3) },
  { n: "The Channel 46", i: img("press", 4) },
  { n: "Startup Story", i: img("press", 5) },
  { n: "Sankush Media", i: img("press", 6) },
  { n: "Teens Script", i: img("press", 7) },
  { n: "The Entrepreneur Ethics", i: img("press", 8) },
];

export type WorkItem = Img & { cat: "Branding" | "Social" | "Photography" | "Web"; t: string };
const W = (cat: WorkItem["cat"], t: string, i: Img): WorkItem => ({ ...i, cat, t });

export const work: WorkItem[] = [
  W("Branding", "Educate Girls, campaign creatives", img("brand", 5)),
  W("Photography", "Festive menu, food styling", img("foodhi", 1)),
  W("Branding", "Salt & pepper shakers, product launch", img("brand", 2)),
  W("Photography", "Skin oil, product shoot", img("skincare", 4)),
  W("Social", "The Stitch Shop, Valentine's", img("social", 5)),
  W("Photography", "Ethnic wear lookbook", img("fashion", 2)),
  W("Branding", "Educate Girls, Walk a mile", img("brand", 6)),
  W("Branding", "Botany Bar, hamper cover", img("brand", 13)),
  W("Photography", "Snack range, packshots", img("snacks", 1)),
  W("Social", "Bombay Munchies, Christmas", img("social", 14)),
  W("Photography", "Jewellery close-ups", img("jewellery", 2)),
  W("Branding", "Mr Crumb, loyalty card", img("brand", 14)),
  W("Social", "Traditions Indian Art, colour tones", img("social", 10)),
  W("Photography", "Papaya cream, product shoot", img("skincare", 3)),
  W("Branding", "Educate Girls, Seed of education", img("brand", 8)),
  W("Photography", "Editorial portraits", img("editorial", 1)),
  W("Social", "Wheelers, Santa is here", img("social", 16)),
  W("Branding", "Sangi masks, packaging", img("brand", 17)),
  W("Photography", "Winter cocktails", img("foodhi", 2)),
  W("Social", "Amaro, Diwali", img("social", 1)),
  W("Photography", "Co-ord sets, rooftop shoot", img("fashion", 6)),
  W("Branding", "Educate Girls, Education improves lives", img("brand", 7)),
  W("Web", "Elite Sports Cars Rental, website", img("web", 1)),
  W("Social", "Botany Bar skincare, Diwali", img("social", 2)),
  W("Photography", "Monte Carlo ice-cream jars", img("skincare", 1)),
  W("Photography", "Fashion, festive edit", img("fashion", 9)),
  W("Social", "Bootcamp launch, Botany Bar", img("social", 19)),
  W("Web", "Sarah Jane Dias, website", img("web", 2)),
  W("Photography", "Snack range, lifestyle", img("snacks", 5)),
  W("Branding", "The Poppi Inc, scented candles", img("candle", 1)),
];

/* home-page service cards: collages of Buzz Tiger's own work (public/img/svc) */
for (const sv of services) sv.card = { src: `/img/svc/${sv.slug}.webp`, w: 1400, h: 1050 };
