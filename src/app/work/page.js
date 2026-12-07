import WorkHero from "../../../components/work/WorkHero";
import ResultsBand from "../../../components/work/ResultsBand";
import CaseGrid from "../../../components/work/CaseGrid";
import BrandWorkIndex from "../../../components/work/BrandWorkIndex";
import IndustryBand from "../../../components/work/IndustryBand";
import CTA from "../../../components/shared/CTA";

export const metadata = {
  title: "Work — Epigroww Global",
  description: "Case studies and campaigns across Media, Brand and Tech — including brand-by-brand work for Armaf, Beardo, Dream Beauty, Plix, DaMENSCH, Anemone, Hume Health and more. 500+ brands, 40+ industries, four cities.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <WorkHero />
      <ResultsBand />
      <BrandWorkIndex />
      <CaseGrid />
      <IndustryBand />
      <CTA
        eyebrow="— More in the vault"
        heading="The juicy stuff lives in the deck. Ask for it."
        accent="the juicy stuff"
        ctaText="Request the case book"
        ctaHref="/contact"
      />
    </>
  );
}
