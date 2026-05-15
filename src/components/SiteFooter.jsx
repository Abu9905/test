import { Link } from "react-router-dom";
import { useReveal } from "@/hooks/useReveal";

export function SiteFooter() {
  const [ref, isVisible] = useReveal({ threshold: 0.1 });

  return (
    <footer className="border-t border-border/60 mt-16 sm:mt-24 md:mt-32">
      <div
        ref={ref}
        className={`mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10 py-10 sm:py-12 md:py-16 grid gap-8 sm:gap-10 md:gap-12 grid-cols-2 sm:grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr_1fr] reveal-stagger ${isVisible ? "visible" : ""}`}
      >
        <div className="reveal-child col-span-2 sm:col-span-2 md:col-span-1">
          <div className="flex items-center gap-2 text-ink">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="text-cobalt">
              <path d="M4 10L12 3L20 10V20H14V14H10V20H4V10Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
            </svg>
            <span className="font-display text-xl">Lyra</span>
          </div>
          <p className="mt-4 sm:mt-6 max-w-xs text-muted-foreground text-sm">
            AI-assisted title and escrow, recorded onchain. Reducing closing time, fraud, and friction in real estate.
          </p>
        </div>

        <FooterCol title="Product" items={[
          { to: "/buyer", label: "Buyer" },
          { to: "/seller", label: "Seller" },
          { to: "/agent", label: "Agent" },
          { to: "/title-escrow", label: "Title & Escrow" },
        ]} />

        <FooterCol title="Company" items={[
          { to: "/", label: "About" },
          { to: "/", label: "Newsroom" },
          { to: "/", label: "Careers" },
          { to: "/", label: "Contact" },
        ]} />

        <FooterCol title="Legal" items={[
          { to: "/", label: "Privacy" },
          { to: "/", label: "Terms" },
          { to: "/", label: "Disclosures" },
          { to: "/", label: "Licenses" },
        ]} />
      </div>

      <div className="border-t border-border/60">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10 py-5 sm:py-6 flex flex-col sm:flex-row justify-between gap-3 sm:gap-4 label-mono-sm sm:label-mono text-muted-foreground">
          <span>© {new Date().getFullYear()} Lyra Holdings, Inc.</span>
          <span>Made for the onchain age.</span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }) {
  return (
    <div className="reveal-child">
      <div className="label-mono text-ink mb-3 sm:mb-4">{title}</div>
      <ul className="space-y-2 sm:space-y-3 text-sm">
        {items.map((i) => (
          <li key={i.label}>
            <Link
              to={i.to}
              className="text-muted-foreground hover:text-ink hover:translate-x-0.5 inline-block transition-all duration-200"
            >
              {i.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
