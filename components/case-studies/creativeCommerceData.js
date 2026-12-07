// Creative for commerce — single source of truth.
// Every line and figure below is taken verbatim (or near-verbatim for grammar)
// from the "Creative for Commerce" client deck, November 2026. Fields the deck
// leaves as placeholders ([n], [objective], [link], [period] …) are omitted on
// purpose — nothing here is estimated or invented.
//
// Consumers: /case-studies (CreativeFiles), /brand-solutions (CommerceFormats,
// BriefDesk, CreativeScorecard, CreatorShoots), /media-solutions and
// /ecommerce-solutions (CreativeProofStrip).

const PRODUCTION_PARTNER = {
  title: "Production partner.",
  body: "We deliver the videos; ad management sits outside Epigroww.",
};

const TEST_READY = { k: "Objective achieved", v: "Test-ready library" };
const TURNAROUND_20 = { k: "Avg. turnaround", v: "20 days" };
const TIMELINE_20 = { title: "Timeline:", body: "Avg. 20 days, brief to delivery." };
const INFLUENCER_LED = {
  title: "Influencer-led.",
  body: "We brief, shoot and edit creator videos built for Meta ads.",
};
const RAW_NATIVE_IN_USE = {
  title: "Raw and native.",
  body: "Creator-shot and to the point; product shown in use.",
};
const VIDEO_BANK_ACHIEVED = {
  title: "Objective achieved.",
  body: "A bank of influencer-led videos with real use and varied hooks, ready to test for trust and thumb-stop.",
};

export const CREATIVE_CASES = [
  {
    id: "cc-beardo",
    brand: "Beardo",
    line: "Grooming and fragrance at scale.",
    headline: "₹7.8 Cr spend · 1.65x ROAS",
    approach: [
      { title: "Volume engine.", body: "40+ creatives per month across grooming + fragrance lines." },
      { title: "Masculine, blunt hooks.", body: "Problem-first grooming angles, no skincare politeness." },
      { title: "Format mix.", body: "UGC demos + offer statics carry volume; AI variants extend winners." },
      { title: "Last 90 days.", body: "141,614 purchases at ₹552 each; frequency near 12 shows why a steady creative pipeline matters." },
    ],
    formats: [
      { title: "Formats:", body: "UGC testimonial, unboxing + demo, bundle statics." },
      { title: "Hooks:", body: "Problem-first lines, before/after beard shots." },
      { title: "Placement skew:", body: "Reels carry ~60% of spend." },
    ],
    feature: { label: "Top ad", text: "Best Day Perfumes Combo · Video · 1.81x ROAS · ₹20L" },
    results: [
      { k: "Spend", v: "₹7.8 Cr" },
      { k: "ROAS / CPA", v: "1.65x · ₹552" },
      { k: "Best format", v: "In-house video" },
      { k: "Best hook / angle", v: "Perfume combo" },
      { k: "Period", v: "Last 90 days" },
      { k: "Platform", v: "Meta" },
      { k: "Notes", v: "Freq. 11.9" },
    ],
  },
  {
    id: "cc-armaf",
    brand: "Armaf",
    line: "Fragrance — efficiency first, then volume.",
    headline: "8.4x ROAS · ₹315 CPA",
    approach: [
      { title: "Efficiency gate.", body: "New creative must clear 7x ROAS at under Rs 350 CPA before volume is unlocked." },
      { title: "Premium-coded creative.", body: "Scent-as-status angles; dark, editorial frames even in UGC." },
      { title: "Then scale.", body: "Once efficiency holds, formats multiply — gifting, bundles, offers." },
      { title: "Last 3 months.", body: "ROAS went 7.55x, 9.68x, 7.93x across Jul, Aug, Sep on ₹9.7L spend; August order value rose 25%." },
    ],
    formats: [
      { title: "Formats:", body: "Cinematic b-roll cuts, offer statics, creator “compliments” angles." },
      { title: "Hooks:", body: "Scent-as-status openers, compliment reactions." },
      { title: "Efficiency read:", body: "Hold 5 days before scaling." },
    ],
    feature: { label: "Top campaign", text: "CDN Men 210226 · 12.5x ROAS in Sep (10.1x Jul, 9.1x Aug)" },
    results: [
      { k: "Spend", v: "₹9.7L" },
      { k: "ROAS / CPA", v: "8.4x · ₹315" },
      { k: "Top campaign", v: "CDN Men 210226" },
      { k: "Its ROAS", v: "12.5x (Sep)" },
      { k: "Period", v: "Jul – Sep 2026" },
      { k: "Platform", v: "Meta" },
      { k: "Notes", v: "Campaign-level" },
    ],
  },
  {
    id: "cc-brillare",
    brand: "Brillare",
    line: "Influencer-led videos for Meta ads.",
    headline: "~28 videos · 20-day turnaround",
    approach: [
      INFLUENCER_LED,
      { title: "Raw and native.", body: "Creator-shot and to the point; product application shown on camera." },
      PRODUCTION_PARTNER,
      VIDEO_BANK_ACHIEVED,
    ],
    formats: [
      { title: "Formats:", body: "Influencer-led videos, creator UGC." },
      { title: "Volume:", body: "~28 videos in the period." },
      TIMELINE_20,
    ],
    results: [
      { k: "Videos delivered", v: "~28" },
      TURNAROUND_20,
      { k: "Objective", v: "UGC video bank" },
      TEST_READY,
      { k: "Period", v: "Sep – Nov 2026" },
      { k: "Content type", v: "Influencer-led" },
      { k: "Notes", v: "2 creator batches" },
    ],
  },
  {
    id: "cc-plix",
    brand: "Plix",
    line: "Influencer-led videos for Meta ads.",
    headline: "Test-ready video library",
    approach: [INFLUENCER_LED, RAW_NATIVE_IN_USE, PRODUCTION_PARTNER, VIDEO_BANK_ACHIEVED],
    formats: [{ title: "Formats:", body: "Influencer-led videos, creator UGC." }, TIMELINE_20],
    briefLink: true,
    results: [TURNAROUND_20, TEST_READY, { k: "Content type", v: "Influencer-led" }],
  },
  {
    id: "cc-dream-beauty",
    brand: "Dream Beauty",
    line: "Skincare — statics and bundles.",
    headline: "₹37 L spend · 1.32x ROAS",
    approach: [
      { title: "Bundle-first storytelling.", body: "Creative sells the kit; single SKUs play supporting roles." },
      { title: "Static-led efficiency.", body: "Offer + result statics as the workhorse; UGC as proof layer." },
      { title: "Seasonal refresh.", body: "Bundle creative rebuilt around offers and gifting windows." },
      { title: "Last 90 days.", body: "Among the top 20 ads, statics returned 1.58x against 1.33x for video and UGC; frequency of 7 calls for fresh concepts." },
    ],
    formats: [{ title: "Formats:", body: "Bundle statics, price-anchored carousels, UGC routine clips." }],
    feature: { label: "Top ad", text: "Buy 4 Tan Combo · Static · 2.27x ROAS · ₹1.3L" },
    results: [
      { k: "Spend", v: "₹37 L" },
      { k: "ROAS / CPA", v: "1.32x · ₹776" },
      { k: "Best format", v: "Bundle statics" },
      { k: "Best hook / angle", v: "Buy 4 Tan combo" },
      { k: "Period", v: "Last 90 days" },
      { k: "Platform", v: "Meta" },
      { k: "Notes", v: "Freq. 7.0" },
    ],
  },
  {
    id: "cc-dermatouch",
    brand: "Dermatouch",
    line: "Videos, UGC and creators for Meta ads.",
    headline: "41 creators · 20-day turnaround",
    approach: [
      { title: "End to end.", body: "Videos, UGC and creator sourcing, all produced for performance ads." },
      { title: "Claim-safe.", body: "Clinical tone, claims kept within compliance." },
      PRODUCTION_PARTNER,
      { title: "Objective achieved.", body: "Creator-led proof of real product use across 41 creators, giving the brand many hooks to test against its clinical creative." },
    ],
    formats: [
      { title: "Formats:", body: "Creator UGC, product videos, influencer-led videos." },
      { title: "Volume:", body: "41 creators, one video folder each." },
      TIMELINE_20,
    ],
    feature: { label: "Hero video", text: "Salicylic Acid 2% Face Wash (Ritik M.)" },
    results: [
      { k: "Videos delivered", v: "41 creators" },
      TURNAROUND_20,
      TEST_READY,
      { k: "Period", v: "Nov 2026" },
      { k: "Content type", v: "UGC + creators" },
    ],
  },
  {
    id: "cc-boheco",
    brand: "Boheco",
    line: "Big Boheco Bonanza (BBB): two shoots.",
    headline: "6 videos + AI set",
    approach: [
      { title: "Campaign-led shoot.", body: "Produced for Big Boheco Bonanza (BBB)." },
      { title: "UGC video shoot.", body: "Creator-shot videos for BBB." },
      { title: "Compliance-safe.", body: "Calm visuals, claims within brand rules." },
      { title: "Objective achieved.", body: "Campaign, UGC and AI cuts of one story, so the brand can test which format carries a calm, compliance-safe message." },
    ],
    formats: [
      { title: "Formats:", body: "Campaign shoot, UGC, AI videos." },
      { title: "Volume:", body: "6 videos plus an AI video set." },
      TIMELINE_20,
    ],
    feature: { label: "Hero video", text: "Boheco Bliss Mint, 9:16" },
    results: [
      { k: "Videos delivered", v: "6 + AI set" },
      TURNAROUND_20,
      TEST_READY,
      { k: "Period", v: "27 Oct – 5 Nov" },
      { k: "Content type", v: "Shoot, UGC, AI" },
    ],
  },
  {
    id: "cc-indulgeo",
    brand: "Indulgeo",
    line: "Influencer-led videos for Meta ads.",
    headline: "Test-ready video library",
    approach: [INFLUENCER_LED, RAW_NATIVE_IN_USE, PRODUCTION_PARTNER, VIDEO_BANK_ACHIEVED],
    formats: [{ title: "Formats:", body: "Influencer-led videos, creator UGC." }, TIMELINE_20],
    results: [TURNAROUND_20, TEST_READY, { k: "Content type", v: "Influencer-led" }],
  },
  {
    id: "cc-rivona",
    brand: "Rivona",
    line: "Influencer-led videos for Meta ads.",
    headline: "20 approved videos",
    approach: [INFLUENCER_LED, RAW_NATIVE_IN_USE, PRODUCTION_PARTNER, VIDEO_BANK_ACHIEVED],
    formats: [
      { title: "Formats:", body: "Influencer-led UGC for perfume and skincare." },
      { title: "Volume:", body: "20 approved videos: 12 perfume, 8 skincare." },
      TIMELINE_20,
    ],
    results: [
      { k: "Videos delivered", v: "20" },
      TURNAROUND_20,
      { k: "Objective", v: "UGC video bank" },
      TEST_READY,
      { k: "Content type", v: "Influencer-led" },
      { k: "Notes", v: "1 in review" },
    ],
  },
  {
    id: "cc-damensch",
    brand: "DaMENSCH",
    line: "UGC at scale across the range.",
    headline: "37 of 115 approved · live",
    approach: [
      { title: "Range-wide UGC.", body: "115-video target across 30+ product lines." },
      { title: "Funnel-mapped.", body: "Maniversary offer videos planned by TOF, MOF and BOF." },
      { title: "Managed pipeline.", body: "Creators, dispatch, scripts, edits and approvals tracked in one sheet." },
      { title: "Objective achieved.", body: "Product-wise UGC across the range, mapped to funnel stages, so every launch and offer has creator proof ready." },
    ],
    formats: [
      { title: "Formats:", body: "Creator UGC, offer, product." },
      { title: "Volume:", body: "102 locked, 37 approved." },
      TIMELINE_20,
    ],
    feature: { label: "Hero video", text: "Shapewear Trunks, Tummy Andar" },
    results: [
      { k: "Videos delivered", v: "37 approved" },
      TURNAROUND_20,
      { k: "Objective", v: "Range-wide UGC" },
      { k: "Objective achieved", v: "37 of 115 approved" },
      { k: "Period", v: "Aug – Nov 2026" },
      { k: "Content type", v: "Creator UGC" },
      { k: "Notes", v: "Live pipeline" },
    ],
  },
  {
    id: "cc-hume",
    brand: "Hume Health",
    line: "Hume Band 2.0: India campaign activation.",
    headline: "10 videos in 15 days",
    approach: [
      { title: "Campaign activation.", body: "India launch content for Hume Band 2.0." },
      { title: "Creator-led.", body: "Creators across the campaign, edits approved before delivery." },
      { title: "Fast batch.", body: "10 videos delivered in 15 days." },
      { title: "Objective achieved.", body: "Ten creator videos for the India launch, each with a different angle, to find the message that explains a new wearable." },
    ],
    formats: [
      { title: "Formats:", body: "Creator UGC and a shoot." },
      { title: "Volume:", body: "10 videos." },
      { title: "Timeline:", body: "15 days for the batch." },
    ],
    feature: { label: "Hero video", text: "Band Pays for Itself (Ishank V1)" },
    results: [
      { k: "Videos delivered", v: "10" },
      { k: "Avg. turnaround", v: "15 days" },
      TEST_READY,
      { k: "Period", v: "Oct – Nov 2026" },
      { k: "Content type", v: "Creator UGC + shoot" },
    ],
  },
  {
    id: "cc-anemone",
    brand: "Anemone",
    line: "From ₹15K to ₹3L a month in 6 months.",
    headline: "0.45x → 5.21x ROAS",
    approachLabel: "The journey",
    approach: [
      { title: "Month 0.", body: "₹15K a month in spend at a 0.45x ROAS." },
      { title: "Month 6.", body: "₹3L a month in spend at a 5.21x ROAS." },
      { title: "Scaled 20x.", body: "Spend grew 20x while ROAS improved about 11.6x." },
      { title: "UGC engine.", body: "A handful of UGC videos now carry 63% of ad spend at 7x ROAS." },
    ],
    impact: [
      { n: "7X", l: "ROAS from our UGC videos" },
      { n: "63%", l: "of total ad account spend" },
    ],
    results: [
      { k: "Starting ROAS", v: "0.45x" },
      { k: "Current ROAS", v: "5.21x" },
      { k: "Starting spend", v: "₹15K / mo" },
      { k: "Current spend", v: "₹3L / mo" },
      { k: "Avg. CTR", v: "1.76%" },
      { k: "CAC", v: "₹175" },
      { k: "Period", v: "6 months" },
    ],
  },
];

// ── Method (deck slides 02–06, 18–22) ────────────────────────────────

export const FORMATS = [
  { num: "01", title: "UGC", body: "Creator-shot, native-to-feed ads. Hooks, testimonials and demos that look like content, not advertising. Volume plays for testing angles fast." },
  { num: "02", title: "Repurposing", body: "Existing brand assets, founder content and top-performing ads rebuilt into new hooks, captions and cuts — maximum mileage from every shoot." },
  { num: "03", title: "Static", body: "Design-led stills for feeds and placements where clarity beats motion. Offer-led, price-led and benefit-led variants for rapid iteration." },
  { num: "04", title: "AI video", body: "AI-assisted versions, localisations and hook variants that extend proven winners into new audiences without a reshoot." },
];

export const PROCESS = [
  { num: "01", title: "Analysis", body: "Audit the account: past winners, losers, placements, funnel gaps." },
  { num: "02", title: "Brief", body: "One-page brief per batch — angle, format, hook, CTA. To the point." },
  { num: "03", title: "Production", body: "In-house shoot + creator + AI pipeline builds the batch." },
  { num: "04", title: "Test", body: "Launch structured tests. One variable at a time, clear read." },
  { num: "05", title: "Scale", body: "Feed winners, kill losers, document learnings, brief the next wave." },
];

export const LOOP = {
  flow: "scale → re-brief → test.",
  body: "Winners never “finish” — every scaled ad enters the next round of variants.",
  cycle: "~7 days",
};

export const SAMPLE_BRIEF = {
  title: "Brief — Plix / Batch 04",
  pages: "1 page",
  rows: [
    { k: "Brand / product", v: "Plix — Vitamin C Serum 30 ml" },
    { k: "Objective", v: "Scale the proven Day 1 vs Day 14 glow hook into new audiences" },
    { k: "Audience", v: "Women 22–34, metro India. Want visible glow, doubt serum claims" },
    { k: "Angle", v: "Visible glow in 14 days, shown not told" },
    { k: "Format split", v: "4 UGC / 3 Static / 2 AI variants" },
    { k: "Hooks", v: "“Day 1 vs Day 14” / “My dull skin fix” / “Derm asked what I use”" },
    { k: "Must-use / avoid", v: "No medical claims. Real skin, no filters. Mention SPF use" },
    { k: "Deadline", v: "14 Dec 2026 → 7 working days" },
  ],
  reading: [
    { title: "Angle before asset.", body: "The brief locks the argument first; formats serve it." },
    { title: "Hooks are hypotheses.", body: "Each hook maps to an objection or desire we saw in analysis." },
    { title: "Everything is testable.", body: "If a line can’t be verified in data, it doesn’t ship." },
    { title: "One page = one week.", body: "Brief to live ads in 7 working days." },
  ],
  footnote: "No decks, no fluff. Real briefs are shared per brand in Drive.",
};

export const STRATEGY = [
  {
    num: "01",
    title: "Angle pillars",
    items: [
      { title: "Problem-agitation", body: "— name the frustration sharper than the brand does." },
      { title: "Demonstration", body: "— show the product working, visibly, fast." },
      { title: "Social proof", body: "— real users, real results language." },
      { title: "Offer", body: "— price, bundle or guarantee as the hook." },
    ],
  },
  {
    num: "02",
    title: "Testing roadmap",
    items: [
      { title: "Wave 1", body: "broad angle test — 1 ad per pillar, same format." },
      { title: "Wave 2", body: "winning angle × format matrix." },
      { title: "Wave 3", body: "hook-level variants on the winning combo." },
      { title: "Wave 4", body: "scale variants — length, caption, CTA, placement." },
      { title: "Cadence", body: "~12 new ads per week." },
    ],
  },
  {
    num: "03",
    title: "Scale or kill",
    items: [
      { title: "Kill", body: "below 2.0x ROAS after Rs 5,000 spend." },
      { title: "Scale", body: "beat benchmark in 5-day window → triple variants of the angle." },
      { title: "Pause & re-read", body: "spiking but inconsistent → hold spend, audit hook retention." },
      { title: "Document", body: "every kill gets a one-line “why”." },
    ],
  },
];

export const RULE_OF_THUMB = "budget follows evidence, never opinion.";

export const FATIGUE = {
  diversity:
    "The spread of angles, formats, hooks and creators running at any time. High diversity keeps finding new pockets of demand; low diversity means one ad family carries all the spend.",
  fatigue:
    "The decay of a winning ad as its audience saturates: frequency climbs, CTR and hook-rate slide, CPA creeps up. Fatigue isn’t failure — it’s the signal to refresh.",
  track: ["Frequency", "CTR decay", "Hook-rate", "Spend concentration per creative"],
  before: { label: "Fatigued ad", ctr: "0.9%", cpa: "Rs 640" },
  after: { label: "Refreshed variant", ctr: "1.7%", cpa: "Rs 410" },
};

export const SCORECARD = [
  { format: "UGC", wins: "Trust, native feel, hook speed", watch: "Creator variance, quality drift" },
  { format: "Static", wins: "Clarity, offers, fast iteration", watch: "Fatigues fastest, no motion proof" },
  { format: "Video (prod.)", wins: "Demonstration, brand feel", watch: "Cost per variant, slower to ship" },
  { format: "AI video", wins: "Variants, localisation, scaling winners", watch: "Needs a proven base ad first" },
];

export const SCORECARD_READ = "Every brand’s mix is rebalanced monthly from this sheet.";

export const REFERENCE_POLICY =
  "References inspire structure, never copies. Every “our version” is re-scripted, re-shot and re-edited in-house.";

export const MICRO_STEPS = [
  { num: "01", title: "Source", body: "Profile micro creators per niche; vet content quality, not follower count." },
  { num: "02", title: "Brief", body: "Same one-page brief as in-house — angle + hook, freedom on delivery." },
  { num: "03", title: "Produce", body: "Creator shoots on our brief; edits and captions finished in-house." },
  { num: "04", title: "Test", body: "Run as partnership / whitelisted ads vs house UGC." },
  { num: "05", title: "Results", body: "Winners re-booked and scaled." },
];

export const CREATOR_WHY =
  "A creator who has won on three skincare brands starts pre-qualified on the fourth.";

export const SHOOTS = {
  points: [
    { title: "Owned studio setup.", body: "Shoots planned and executed in-house — no external agency dependency." },
    { title: "Batch model.", body: "One shoot day feeds variants across statics and video." },
    { title: "Campaign builds.", body: "Launches, seasonal pushes and category moments produced end-to-end." },
    { title: "Consistency.", body: "Same lighting, grading and edit language across a campaign." },
  ],
  output: { n: "50+", l: "Videos / month" },
};
