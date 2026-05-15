import { Link, useLocation } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { Menu, X, ChevronDown } from "lucide-react";

/* Only Buyer, Seller, Agent get expandable accordions in the mobile drawer.
   Title & Escrow is a plain link. */
const EXPANDABLE_MENUS = [
  {
    key: "buyer",
    label: "Buyer",
    to: "/buyer",
    cta: { label: "Buy with Lyra", href: "/buyer" },
    blurb: "Purchase your next home with next-generation tech and agents.",
    columns: [
      [
        { label: "Title & Escrow", href: "/title-escrow" },
        { label: "Crypto Escrow with Coinbase", href: "/buyer" },
        { label: "Browse All Listings", href: "/buyer" },
        { label: "Featured Listings", href: "/buyer" },
        { label: "Buy as an RWA", href: "/buyer" },
      ],
      [
        { label: "Find an Agent", href: "/agent" },
        { label: "Pricing", href: "/buyer" },
        { label: "Transaction Platform", href: "/buyer" },
        { label: "Offer Management", href: "/buyer" },
      ],
    ],
  },
  {
    key: "seller",
    label: "Seller",
    to: "/seller",
    cta: { label: "Sell with Lyra", href: "/seller" },
    blurb: "Promote your listing to the Lyra community — close fast & securely, in USD or crypto.",
    columns: [
      [
        { label: "Title & Escrow", href: "/title-escrow" },
        { label: "List A Property", href: "/seller" },
        { label: "View My Listings", href: "/seller" },
        { label: "Sell as an RWA", href: "/seller" },
        { label: "Events & Webinars", href: "/seller" },
      ],
      [
        { label: "Pricing", href: "/seller" },
        { label: "Transaction Platform", href: "/seller" },
        { label: "Offer Management", href: "/seller" },
      ],
    ],
  },
  {
    key: "agent",
    label: "Agent",
    to: "/agent",
    cta: { label: "Buy & Sell with Lyra", href: "/agent" },
    blurb: "Our products cater to real estate buyers, sellers & agents.",
    columns: [
      [
        { label: "List A Property", href: "/agent" },
        { label: "Buy A Property", href: "/agent" },
        { label: "Net Sheet Calculator", href: "/agent" },
        { label: "Browse All Listings", href: "/agent" },
        { label: "Title & Escrow", href: "/title-escrow" },
        { label: "Record Blockchain Deed", href: "/agent" },
        { label: "Membership", href: "/agent" },
        { label: "Earn Lyra Tokens", href: "/agent" },
        { label: "FAQ", href: "/agent" },
        { label: "Platform features", href: "/agent" },
        { label: "Download Lyra App", href: "/agent" },
      ],
      [
        { label: "Transaction Platform", href: "/agent" },
        { label: "Offer Management", href: "/agent" },
        { label: "Get Crypto Certified", href: "/agent" },
        { label: "Get Meta Certified", href: "/agent" },
        { label: "Lyra Blog", href: "/agent" },
        { label: "Events & Webinars", href: "/agent" },
        { label: "Case Studies", href: "/agent" },
        { label: "Newsletter", href: "/agent" },
      ],
    ],
  },
];

/* All desktop mega-menu items (includes Title & Escrow) */
const ALL_MENUS = [
  ...EXPANDABLE_MENUS,
  {
    key: "title",
    label: "Title & Escrow",
    to: "/title-escrow",
    cta: { label: "Open an Escrow", href: "/title-escrow" },
    blurb: "Licensed, insured, and recorded onchain in 38 states.",
    columns: [
      [
        { label: "Request a Policy", href: "/title-escrow" },
        { label: "Underwriting", href: "/title-escrow" },
        { label: "Reinsured Coverage", href: "/title-escrow" },
        { label: "State Coverage", href: "/title-escrow" },
      ],
      [
        { label: "API for Lenders", href: "/title-escrow" },
        { label: "Pricing", href: "/title-escrow" },
        { label: "Compliance", href: "/title-escrow" },
        { label: "Contact Title Team", href: "/title-escrow" },
      ],
    ],
  },
];

export function SiteNav() {
  const [open, setOpen] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const active = ALL_MENUS.find((m) => m.key === open) ?? null;
  const closeTimeout = useRef(null);

  // Track scroll for header shadow
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
    setMobileAccordion(null);
  }, [location.pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  // Delayed close for mega menu (prevents accidental close)
  const handleMouseLeave = () => {
    closeTimeout.current = setTimeout(() => setOpen(null), 150);
  };
  const handleMouseEnterMenu = (key) => {
    clearTimeout(closeTimeout.current);
    setOpen(key);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 backdrop-blur-xl border-b transition-all duration-300 ${
          scrolled
            ? "bg-background/90 border-border/60 shadow-[0_1px_12px_-4px_rgba(0,0,0,0.08)]"
            : "bg-background/80 border-border/40"
        }`}
        onMouseLeave={handleMouseLeave}
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10 h-14 sm:h-16 flex items-center justify-between">
          {/* Logo — text hidden on mobile, icon only */}
          <Link
            to="/"
            className="flex items-center gap-2 text-ink hover:opacity-80 transition-opacity"
            onMouseEnter={() => { clearTimeout(closeTimeout.current); setOpen(null); }}
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-cobalt sm:w-[22px] sm:h-[22px]">
              <path d="M4 10L12 3L20 10V20H14V14H10V20H4V10Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
            </svg>
            <span className="hidden sm:inline font-display text-xl tracking-tight">Lyra</span>
          </Link>

          {/* Desktop nav — hidden below lg (1024px) */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 label-mono">
            {ALL_MENUS.map((m) => (
              <Link
                key={m.key}
                to={m.to}
                onMouseEnter={() => handleMouseEnterMenu(m.key)}
                onFocus={() => handleMouseEnterMenu(m.key)}
                className={`relative py-1 transition-colors whitespace-nowrap ${
                  open === m.key || location.pathname === m.to
                    ? "text-ink"
                    : "text-muted-foreground hover:text-ink"
                }`}
              >
                {m.label}
                {/* Active indicator dot */}
                <span
                  className={`absolute -bottom-[1px] left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-cobalt transition-all duration-300 ${
                    location.pathname === m.to ? "opacity-100 scale-100" : "opacity-0 scale-0"
                  }`}
                />
              </Link>
            ))}
            <a
              href="#open-escrow"
              onMouseEnter={() => { clearTimeout(closeTimeout.current); setOpen(null); }}
              className="text-muted-foreground hover:text-ink transition-colors"
            >
              Open Escrow
            </a>
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-4">
            {/* Sign In — hidden on mobile, visible on desktop */}
            <a
              href="#signin"
              onMouseEnter={() => { clearTimeout(closeTimeout.current); setOpen(null); }}
              className="hidden lg:block label-mono text-ink hover:text-cobalt transition-colors"
            >
              Sign In
            </a>

            {/* Hamburger — visible below lg, plain icon */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden flex items-center justify-center w-10 h-10 text-ink active:scale-90 transition-transform"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              <div className="relative w-6 h-6">
                <Menu className={`size-6 absolute inset-0 transition-all duration-300 ${mobileOpen ? "opacity-0 rotate-90 scale-75" : "opacity-100 rotate-0 scale-100"}`} />
                <X className={`size-6 absolute inset-0 transition-all duration-300 ${mobileOpen ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-75"}`} />
              </div>
            </button>
          </div>
        </div>

        {/* Desktop mega menu panel — hidden below lg */}
        <div
          className={`hidden lg:block absolute inset-x-0 top-full overflow-hidden bg-background/95 backdrop-blur-xl border-b border-border/60 transition-all duration-300 ease-out ${
            active ? "max-h-[520px] opacity-100" : "max-h-0 opacity-0 pointer-events-none"
          }`}
          onMouseEnter={() => active && handleMouseEnterMenu(active.key)}
        >
          {active && (
            <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-12 grid gap-12 lg:grid-cols-[1fr_2fr] animate-[fadeIn_0.25s_ease-out]">
              <div className="max-w-sm">
                <Link
                  to={active.cta.href}
                  onClick={() => setOpen(null)}
                  className="inline-flex items-center gap-2 rounded-md bg-ink text-background px-5 py-3 label-mono hover:bg-cobalt transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                >
                  {active.cta.label}
                </Link>
                <p className="mt-8 text-muted-foreground text-sm">{active.blurb}</p>
              </div>

              <div className="grid grid-cols-2 gap-x-12 gap-y-3">
                {active.columns.map((col, ci) => (
                  <ul key={ci} className="space-y-3">
                    {col.map((item) => (
                      <li key={item.label}>
                        <Link
                          to={item.href}
                          onClick={() => setOpen(null)}
                          className="text-ink hover:text-cobalt transition-colors text-[0.95rem] hover:translate-x-0.5 inline-block transition-transform duration-200"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          )}
        </div>
      </header>

      {/* ── Mobile / Tablet full-screen drawer ── */}
      <div
        className={`lg:hidden fixed inset-0 z-[60] transition-all duration-400 ${
          mobileOpen ? "visible" : "invisible"
        }`}
      >
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-background transition-opacity duration-300 ${
            mobileOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setMobileOpen(false)}
        />

        {/* Content */}
        <div
          className={`absolute inset-0 flex flex-col transition-all duration-300 ${
            mobileOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
          }`}
        >
          {/* Drawer header — logo + close */}
          <div className="flex items-center justify-between px-4 h-14 border-b border-border/40 bg-background">
            <Link to="/" className="flex items-center gap-2 text-ink" onClick={() => setMobileOpen(false)}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-cobalt">
                <path d="M4 10L12 3L20 10V20H14V14H10V20H4V10Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
              </svg>
            </Link>
            <button
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center w-10 h-10 text-ink active:scale-90 transition-transform"
              aria-label="Close menu"
            >
              <X className="size-6" />
            </button>
          </div>

          {/* Drawer body */}
          <nav className="overflow-y-auto flex-1 px-5 py-2 bg-background">
            {/* Expandable items: Buyer, Seller, Agent — staggered entrance */}
            {EXPANDABLE_MENUS.map((m, i) => (
              <div
                key={m.key}
                className={`border-b border-border/40 transition-all duration-300 ${
                  mobileOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
                style={{ transitionDelay: mobileOpen ? `${(i + 1) * 50}ms` : "0ms" }}
              >
                <div className="flex items-center justify-between">
                  <Link
                    to={m.to}
                    onClick={() => setMobileOpen(false)}
                    className={`flex-1 py-5 label-mono transition-colors ${
                      location.pathname === m.to ? "text-cobalt" : "text-ink"
                    }`}
                  >
                    {m.label}
                  </Link>
                  <button
                    onClick={() => setMobileAccordion(mobileAccordion === m.key ? null : m.key)}
                    className="p-2 text-muted-foreground hover:text-ink transition-all active:scale-90"
                    aria-label={`Expand ${m.label} sub-menu`}
                  >
                    <ChevronDown
                      className={`size-5 transition-transform duration-300 ${
                        mobileAccordion === m.key ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>

                {/* Accordion sub-items */}
                <div
                  className={`overflow-hidden transition-all duration-400 ease-out ${
                    mobileAccordion === m.key ? "max-h-[800px] opacity-100 pb-5" : "max-h-0 opacity-0"
                  }`}
                >
                  <Link
                    to={m.cta.href}
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex items-center gap-2 rounded-md bg-ink text-background px-4 py-2.5 label-mono-sm hover:bg-cobalt transition-all mb-3 hover:scale-[1.02] active:scale-[0.98]"
                  >
                    {m.cta.label}
                  </Link>
                  <p className="text-muted-foreground text-xs mb-4 leading-relaxed">{m.blurb}</p>
                  <div className="grid grid-cols-1 gap-y-0.5">
                    {m.columns.flat().map((item) => (
                      <Link
                        key={item.label}
                        to={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="py-2 text-sm text-ink-soft hover:text-cobalt hover:translate-x-1 transition-all duration-200"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ))}

            {/* Plain links — staggered with delay */}
            {[
              { to: "/title-escrow", label: "Title & Escrow", isLink: true },
              { href: "#open-escrow", label: "Open Escrow" },
              { href: "#signin", label: "Sign In" },
            ].map((item, i) => (
              <div
                key={item.label}
                className={`border-b border-border/40 transition-all duration-300 ${
                  mobileOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
                style={{ transitionDelay: mobileOpen ? `${(EXPANDABLE_MENUS.length + i + 1) * 50}ms` : "0ms" }}
              >
                {item.isLink ? (
                  <Link
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className="block py-5 label-mono text-ink hover:text-cobalt transition-colors"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block py-5 label-mono text-ink hover:text-cobalt transition-colors"
                  >
                    {item.label}
                  </a>
                )}
              </div>
            ))}
          </nav>
        </div>
      </div>
    </>
  );
}
