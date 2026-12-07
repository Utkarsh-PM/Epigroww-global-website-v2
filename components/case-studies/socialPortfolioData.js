// Social media portfolio — single source of truth.
// Taken from the "EpigrowwGlobal Social Media Portfolio" client deck (2026).
// Snapshots, storytelling lenses, handles and follower counts are as published
// in the deck; nothing is estimated. Only Armaf carries follower figures
// because it is the only account the deck reports them for.
//
// `tile` drives the typographic brand plate on each card. The colours echo
// each brand's own palette as shown on its deck slide; they are styling only.

export const SOCIAL_INTRO = {
  body: "We partner with brands across fragrance, beauty, wellness, food and lifestyle — translating what makes each one distinctive into a social presence that feels unmistakably theirs.",
  pillars: [
    { num: "01", title: "Category fluency", body: "We speak the language of each category." },
    { num: "02", title: "Content systems", body: "A repeatable rhythm, not random posts." },
    { num: "03", title: "Always-on care", body: "Community, consistency and course-correction." },
  ],
  totals: { brands: "10", accounts: "11", line: "Five categories.", lineRest: "One consistent standard of care." },
  close: "Let’s make your next story matter.",
};

export const SOCIAL_BRANDS = [
  {
    num: "01",
    name: "Armaf",
    category: "Fragrance & perfumery",
    snapshot:
      "A Middle Eastern fragrance house with a global following, known for Club de Nuit and Odyssey across eau de parfum, body sprays and gift sets.",
    lensLabel: "Social storytelling lens",
    lens: [
      "Collection-led launches, from Club de Nuit to Odyssey.",
      "Scent translated into a visual world: notes, mood, texture.",
      "Gifting and occasion moments that turn fragrance into ritual.",
    ],
    handles: ["@armaf_official", "@armafindiaofficial"],
    stats: [
      { n: "1.61M", l: "Global followers" },
      { n: "104.6K", l: "India followers" },
    ],
    tile: { mark: "ARMAF", variant: "armaf" },
  },
  {
    num: "02",
    name: "Infinity Beauty",
    category: "Fragrance & perfumery",
    snapshot:
      "A fragrance-first beauty brand built around Eau de Parfum, named scent collections and customisable gift boxes.",
    lensLabel: "Social storytelling lens",
    lens: [
      "Scent discovery, one profile at a time.",
      "Gifting made personal and shareable.",
      "Everyday luxury, without the formality.",
    ],
    handles: ["@infinitybeauty.in"],
    tile: { mark: "INFINITY", sub: "Infinite Possibilities", variant: "infinity" },
  },
  {
    num: "03",
    name: "Exactly Health",
    category: "Health education",
    snapshot:
      "An evidence-based health education platform exploring sleep and pre-diabetes through expert conversations, podcasts and community learning.",
    lensLabel: "Social storytelling lens",
    lens: [
      "Expert voices, made approachable.",
      "Everyday habits, explained with care.",
      "Community questions that open the conversation.",
    ],
    handles: ["@exactlyhealth"],
    tile: { mark: "EXACTLY", dot: ".", variant: "exactly" },
  },
  {
    num: "04",
    name: "Secret Temptation",
    category: "Women's fragrance & personal care",
    snapshot:
      "A women’s fragrance and personal-care brand spanning perfumes, body mists, deodorants, talc and fragrance gift combos.",
    lensLabel: "Social storytelling lens",
    lens: [
      "Fragrance moods for every version of her.",
      "Everyday freshness, styled with intention.",
      "Occasion and gifting stories that feel personal.",
    ],
    handles: ["@secrettemptationofficial"],
    tile: { mark: "secret", sub: "TEMPTATION", variant: "secret" },
  },
  {
    num: "05",
    name: "Gourmax Foods",
    category: "Better-for-you snacks",
    snapshot:
      "An Indian snack brand reimagining bhel and makhana in modern, better-for-you formats — with a premium range for corporate and festive gifting.",
    lensLabel: "Social storytelling lens",
    lens: [
      "Flavour-first product storytelling.",
      "Snack occasions, from desk to celebration.",
      "Corporate and festive gifting, made generous.",
    ],
    handles: ["@gourmaxfoods"],
    tile: { mark: "GOURMAX", variant: "gourmax" },
  },
  {
    num: "06",
    name: "BeYour Story",
    category: "Culture & storytelling",
    snapshot:
      "A culture-led storytelling platform “by La Mont”, built around creators, dreamers and icons — with fragrance at its core.",
    lensLabel: "Social storytelling lens",
    lens: [
      "People-led stories, told with texture.",
      "Creator collaborations that shape culture.",
      "Editorial content with fragrance at the centre.",
    ],
    handles: ["@beyour.story"],
    tile: { mark: "#beyourstory", variant: "beyour" },
  },
  {
    num: "07",
    name: "Oura Life",
    category: "Home fragrance",
    snapshot: "A home-fragrance brand built around the idea that every space tells a story.",
    lensLabel: "Signature scents",
    lens: ["Floral Bouquet", "Tropical", "Monsoon Melody"],
    handles: ["@oura.life"],
    tile: { mark: "oura", sub: "AMBIENT FRAGRANCES", variant: "oura" },
  },
  {
    num: "08",
    name: "Freed World",
    category: "Beauty & self-expression",
    snapshot:
      "A playful beauty brand spanning eau de parfum, body mists and lip gloss — made for self-expression and available across Amazon, Flipkart and Myntra.",
    lensLabel: "Social storytelling lens",
    lens: [
      "Scent personalities, not just products.",
      "Playful formats built for sharing.",
      "Marketplace-led discovery, turned into brand love.",
    ],
    handles: ["@freedworld.official"],
    tile: { mark: "F", variant: "freed" },
  },
  {
    num: "09",
    name: "Oshea PhytoDerma",
    category: "Skincare",
    snapshot:
      "An Ayurveda-inspired herbal skincare line crafted for Indian skin — from gentle face washes to SPF 50 sunscreen gels, built around ingredients like hyaluronic acid and salicylic acid.",
    lensLabel: "Social storytelling lens",
    lens: [
      "Active ingredients, explained simply.",
      "Everyday routines: cleanse, treat, protect.",
      "Gentle herbal care, made for Indian skin.",
    ],
    handles: ["@osheaphytoderma"],
    tile: { mark: "OSHEA", sub: "PhytoDERMA", variant: "oshea" },
  },
  {
    num: "10",
    name: "Klaw",
    category: "Supergrain puffs",
    snapshot:
      "A bold supergrain snack brand — baked, not fried, protein-rich puffs in playful Indian-inspired flavours like Spicy Guava and Rowdy Rasam.",
    lensLabel: "Social storytelling lens",
    lens: [
      "Flavour-first, with attitude.",
      "Better-for-you snacking that is never boring.",
      "Flavour drops and playful campaigns built for Gen Z.",
    ],
    handles: ["@klawsnacks"],
    tile: { mark: "KLAW", sub: "supergrain puffs", variant: "klaw" },
  },
];
