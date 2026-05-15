import { PageHero } from "@/components/PageHero";
import { FeatureGrid } from "@/components/FeatureGrid";

function Buyer() {
  return (
    <>
      <PageHero
        eyebrow="— For Buyers"
        title={<>Buy with confidence. <em className="font-display italic text-cobalt">Close in days.</em></>}
        description="Verified title, AI-assisted escrow, and a public ledger you can audit anytime — so the home you buy is unambiguously yours."
      >
        <a href="#start" className="inline-flex items-center gap-2 rounded-full bg-ink text-background px-6 py-3 label-mono hover:bg-cobalt transition-colors">Start a purchase</a>
      </PageHero>

      <FeatureGrid items={[
        { t: "Title clarity", d: "We trace the chain of ownership and surface every lien, easement, and exception in plain English." },
        { t: "Escrow on autopilot", d: "Avery drafts disclosures, schedules wires, and tracks contingencies — you approve in one tap." },
        { t: "Funds protected", d: "Your earnest money sits in a regulated trust account and clears only when conditions are met." },
        { t: "Onchain receipt", d: "Your closing is anchored to a public ledger. The deed is yours, verifiable forever." },
      ]} />
    </>
  );
}

export default Buyer;
