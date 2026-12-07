// Brand-by-brand work index for /work.
// Built by merging the three existing sources — performance dossiers,
// creative-for-commerce files and the social media portfolio — so every
// figure shown here is the same one /case-studies shows. Nothing is added.
import { CASE_STUDIES } from "../case-studies/caseStudiesData";
import { CREATIVE_CASES } from "../case-studies/creativeCommerceData";
import { SOCIAL_BRANDS } from "../case-studies/socialPortfolioData";

export const SERVICES = {
  performance: "Growth & launch",
  creative: "Creative & UGC",
  social: "Social media",
};

const key = (name) => name.toLowerCase().replace(/[^a-z0-9]/g, "");

function build() {
  const map = new Map();
  const get = (name) => {
    const k = key(name);
    if (!map.has(k)) map.set(k, { name, order: map.size, services: [], proofs: [], about: "", links: [] });
    return map.get(k);
  };

  CASE_STUDIES.forEach((c) => {
    const b = get(c.brand);
    b.services.push("performance");
    // The dossier's own label: Performance, Launch or Full-stack.
    b.tags = { ...(b.tags || {}), performance: c.category };
    b.about = b.about || c.discipline;
    b.proofs.push(
      c.metrics && c.metrics.length
        ? { service: "performance", n: c.metrics[0].value, l: c.metrics[0].label }
        : { service: "performance", n: null, l: c.scope.slice(0, 3).join(" · ") }
    );
    b.links.push({ service: "performance", href: `/case-studies#${c.id}` });
  });

  CREATIVE_CASES.forEach((c) => {
    const b = get(c.brand);
    b.services.push("creative");
    b.about = b.about || c.line;
    b.proofs.push({ service: "creative", n: null, l: c.headline });
    b.links.push({ service: "creative", href: `/case-studies#${c.id}` });
  });

  SOCIAL_BRANDS.forEach((s) => {
    const b = get(s.name);
    b.services.push("social");
    // The social deck gives each brand a category — the most precise label.
    b.category = s.category;
    if (s.stats) {
      s.stats.forEach((st) => b.proofs.push({ service: "social", n: st.n, l: st.l }));
    } else {
      b.proofs.push({ service: "social", n: null, l: s.handles.join(" · ") });
    }
    b.links.push({ service: "social", href: "/case-studies#social-media" });
  });

  // Multi-service partners first, then the order the decks list them in.
  return [...map.values()].sort(
    (a, b) => b.services.length - a.services.length || a.order - b.order
  );
}

export const BRAND_WORK = build();
