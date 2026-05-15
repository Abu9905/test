import { PageHero } from "@/components/PageHero";
import { FeatureGrid } from "@/components/FeatureGrid";

function TitleEscrow() {
  return (
    <>
      <PageHero
        eyebrow="— Title & Escrow"
        title={<>Licensed. <em className="font-display italic text-cobalt">Insured. Onchain.</em></>}
        description="Lyra Title is a fully licensed title and escrow underwriter. Every policy we issue is anchored to a public ledger and backed by traditional reinsurance."
      >
        <a href="#policy" className="inline-flex items-center gap-2 rounded-full bg-ink text-background px-6 py-3 label-mono hover:bg-cobalt transition-colors">Request a policy</a>
      </PageHero>

      <FeatureGrid items={[
        { t: "Underwriting in 24h", d: "Most preliminary title commitments returned within one business day, not one week." },
        { t: "Reinsured coverage", d: "Policies backed by AM-Best A-rated reinsurers, with onchain proof of reserves." },
        { t: "Licensed in 38 states", d: "Operating in 38 U.S. states and growing, with API integrations for national lenders." },
        { t: "Transparent pricing", d: "Flat-fee escrow and standardized title premiums published openly. No surprise line items." },
      ]} />
    </>
  );
}

export default TitleEscrow;
