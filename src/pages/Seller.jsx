import { PageHero } from "@/components/PageHero";
import { FeatureGrid } from "@/components/FeatureGrid";

function Seller() {
  return (
    <>
      <PageHero
        eyebrow="— For Sellers"
        title={<>List once. <em className="font-display italic text-cobalt">Settle instantly.</em></>}
        description="Pre-cleared title, automated escrow milestones, and same-day disbursement when conditions clear."
      >
        <a href="#start" className="inline-flex items-center gap-2 rounded-full bg-ink text-background px-6 py-3 label-mono hover:bg-cobalt transition-colors">Get a payoff quote</a>
      </PageHero>

      <FeatureGrid items={[
        { t: "Pre-cleared title", d: "We resolve liens and clouds before the listing goes live, so closing isn't where deals die." },
        { t: "Same-day funds", d: "When contingencies clear, payoffs and net proceeds disburse the same business day." },
        { t: "Buyer trust", d: "Your buyers see a verifiable onchain title — fewer cold feet, faster offers." },
        { t: "One source of truth", d: "Agent, lender, escrow, and you — all reading from the same live timeline." },
      ]} />
    </>
  );
}

export default Seller;
