import { PageHero } from "@/components/PageHero";
import { FeatureGrid } from "@/components/FeatureGrid";

function Agent() {
  return (
    <>
      <PageHero
        eyebrow="— For Agents"
        title={<>Your transactions, <em className="font-display italic text-cobalt">on autopilot.</em></>}
        description="Stop chasing emails. Lyra hands you a live closing dashboard, drafts your disclosures, and flags risk before it costs you the deal."
      >
        <a href="#partner" className="inline-flex items-center gap-2 rounded-full bg-ink text-background px-6 py-3 label-mono hover:bg-cobalt transition-colors">Partner with Lyra</a>
      </PageHero>

      <FeatureGrid items={[
        { t: "Live closing dashboard", d: "Every file, every milestone, every signature — at a glance, in one place." },
        { t: "AI draft disclosures", d: "Avery prepares jurisdiction-specific disclosures in seconds; you review and sign." },
        { t: "Risk flags, early", d: "We surface lien, wire-fraud, and identity risks days before closing — not at the table." },
        { t: "Co-branded experience", d: "Optional white-label portal so the experience feels unmistakably yours." },
      ]} />
    </>
  );
}

export default Agent;
