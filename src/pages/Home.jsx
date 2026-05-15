import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";
import heroPortrait from "@/assets/hero-portrait.jpg";
import featureHome from "@/assets/feature-home.jpg";
import abstractGlass from "@/assets/abstract-glass.jpg";

function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Pillars />
      <ShowcaseSplit />
      <Steps />
      <CTA />
    </>
  );
}

export default Home;

/* ─── Reveal wrapper — applies the scroll-reveal hook ─── */
function Reveal({ children, className = "", variant = "reveal", delay = 0 }) {
  const [ref, isVisible] = useReveal();
  return (
    <div
      ref={ref}
      className={`${variant} ${isVisible ? "visible" : ""} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}

/* ─── HERO ─── */
function Hero() {
  const [ref, isVisible] = useReveal({ threshold: 0.05 });
  return (
    <section
      ref={ref}
      className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10 pt-4 sm:pt-6 lg:pt-8 pb-6 sm:pb-10"
    >
      <div className={`grid gap-4 lg:gap-6 lg:grid-cols-2 reveal-stagger ${isVisible ? "visible" : ""}`}>
        {/* Image card */}
        <div className="reveal-child relative rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-hero aspect-[3/4] sm:aspect-[4/5] lg:aspect-auto lg:min-h-[680px] grain shadow-soft group">
          <img
            src={heroPortrait}
            alt="A confident agent on a call, lit by cobalt and lavender studio light"
            width={1024}
            height={1280}
            className="absolute inset-0 w-full h-full object-cover mix-blend-luminosity opacity-95 transition-transform duration-[2000ms] ease-out group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-cobalt/45 via-transparent to-lavender/35 mix-blend-screen" />
          <div className="absolute inset-0 bg-gradient-glow opacity-70" />

          {/* Overlays hidden on small mobile, shown on sm+ */}
          <div className="absolute top-4 left-4 right-4 sm:top-6 sm:left-6 sm:right-6 flex items-start justify-between">
            <span className="label-mono-sm sm:label-mono text-paper/95 max-w-[70%] sm:max-w-none hidden sm:flex items-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-green-400 animate-pulse-dot" />
              Meet Avery — your AI escrow officer
            </span>
            <span className="label-mono-sm text-paper/70 hidden sm:inline">Live · 24/7</span>
          </div>

          <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex items-end justify-between gap-3">
            <div className="font-display italic text-paper/90 text-xl sm:text-2xl md:text-3xl leading-tight max-w-[18ch] hidden sm:block">
              "I closed in nine days, from offer to deed."
            </div>
            <span className="label-mono-sm text-paper/70 hidden sm:inline shrink-0">— Maya, Brooklyn</span>
          </div>
        </div>

        {/* Copy card */}
        <div className="reveal-child relative rounded-none sm:rounded-3xl bg-transparent sm:bg-gradient-mist p-0 sm:p-8 md:p-10 lg:p-14 flex flex-col justify-between sm:min-h-[500px] md:min-h-[600px] lg:min-h-[680px] sm:shadow-soft overflow-hidden">
          <div className="absolute -top-32 -right-32 w-[300px] sm:w-[420px] h-[300px] sm:h-[420px] rounded-full bg-lavender-soft blur-3xl opacity-60 pointer-events-none hidden sm:block animate-float-slow" />

          {/* Kicker — hidden on mobile */}
          <div className="relative items-center justify-between hidden sm:flex">
            <span className="label-mono text-cobalt-deep">— Onchain real estate</span>
            <span className="label-mono-sm text-muted-foreground hidden sm:inline">2026 / 01</span>
          </div>

          <div className="relative mt-4 sm:mt-0">
            <h1 className="display-xl text-ink text-balance">
              AI assisted title and{" "}
              <em className="font-display italic text-cobalt-deep">escrow</em>{" "}
              onchain for real estate.
            </h1>

            {/* Buttons — full-width on mobile, row on desktop */}
            <div className="mt-6 sm:mt-10 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
              <a
                href="#open-escrow"
                className="group flex items-center justify-center gap-2 rounded-lg sm:rounded-full bg-ink/80 sm:bg-ink text-paper px-5 sm:px-6 py-3.5 label-mono hover:bg-cobalt-deep hover:shadow-lg transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
              >
                Open Escrow
              </a>
              <a
                href="#demo"
                className="flex items-center justify-center gap-2 rounded-lg sm:rounded-full border border-ink/15 bg-ink/5 sm:bg-paper/60 backdrop-blur text-ink px-5 sm:px-6 py-3.5 label-mono hover:border-ink hover:bg-paper hover:shadow-md transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
              >
                Book a Demo
              </a>
              <a
                href="#existing"
                className="group flex items-center justify-center sm:inline-flex gap-2 px-1 sm:px-3 py-3 label-mono text-ink-soft hover:text-cobalt-deep transition-colors"
              >
                I'm already transacting with Propy{" "}
                <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
              </a>
            </div>

            {/* Description */}
            <p className="mt-5 sm:mt-8 max-w-md text-ink-soft text-[0.8125rem] sm:text-[0.95rem] leading-relaxed">
              Meet Avery, she reduces human work by{" "}
              <span className="text-ink font-medium">40%</span>. Deeds are recorded
              onchain to prevent fraud, with full transparency on your home
              purchase 24/7.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── MARQUEE — infinite scroll ─── */
function Marquee() {
  const items = ["Coinbase", "a16z", "Tim Draper", "Forbes", "WSJ", "Bloomberg", "TechCrunch", "Yahoo Finance"];
  const doubled = [...items, ...items];
  return (
    <section className="border-y border-border/60 py-4 sm:py-5 overflow-hidden">
      <div className="flex items-center">
        <div className="animate-marquee flex items-center gap-8 sm:gap-12 label-mono-sm sm:label-mono text-muted-foreground whitespace-nowrap">
          {doubled.map((item, i) => (
            <span key={`${item}-${i}`} className="shrink-0 flex items-center gap-8 sm:gap-12">
              {i === 0 && <span className="text-ink font-medium">As featured in</span>}
              <span className="hover:text-ink transition-colors duration-200 cursor-default">{item}</span>
              <span className="text-border/80 select-none">·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── PILLARS — Why Lyra ─── */
function Pillars() {
  const [ref, isVisible] = useReveal();
  const cards = [
    {
      kicker: "01",
      title: "Title onchain",
      body: "Every deed is hashed, timestamped, and recorded on a public ledger. Fraud-proof by design, verifiable by anyone, anytime.",
    },
    {
      kicker: "02",
      title: "AI escrow officer",
      body: "Avery handles disclosures, wires, and milestones around the clock — eliminating delays and reducing closing costs by up to 40%.",
    },
    {
      kicker: "03",
      title: "24/7 transparency",
      body: "Buyers, sellers, and agents see the same source of truth. No more chasing emails. No more surprise extensions.",
    },
  ];
  return (
    <section className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10 py-16 sm:py-20 md:py-24 lg:py-32">
      <Reveal className="grid gap-6 sm:gap-8 md:gap-10 md:grid-cols-[1fr_2fr] mb-10 sm:mb-16">
        <div className="label-mono text-cobalt-deep">— Why Lyra</div>
        <h2 className="display-lg text-ink text-balance max-w-3xl">
          The closing table,{" "}
          <em className="font-display italic text-cobalt-deep">redesigned</em>{" "}
          for the onchain age.
        </h2>
      </Reveal>

      <div ref={ref} className={`grid gap-4 sm:gap-5 sm:grid-cols-2 md:grid-cols-3 reveal-stagger ${isVisible ? "visible" : ""}`}>
        {cards.map((c) => (
          <article
            key={c.title}
            className="reveal-child group rounded-2xl sm:rounded-3xl bg-card p-6 sm:p-8 md:p-9 min-h-[260px] sm:min-h-[300px] md:min-h-[340px] flex flex-col justify-between border border-border/70 hover:border-cobalt/50 hover:-translate-y-2 hover:shadow-lg transition-all duration-500 shadow-card cursor-pointer"
          >
            <div className="flex items-start justify-between">
              <span className="label-mono text-cobalt-deep">{c.kicker}</span>
              <ArrowUpRight className="size-4 text-muted-foreground group-hover:text-cobalt-deep group-hover:-translate-y-1 group-hover:translate-x-1 transition-all duration-300" />
            </div>
            <div>
              <h3 className="display-md text-ink mb-3 sm:mb-4 group-hover:text-cobalt-deep transition-colors duration-300">{c.title}</h3>
              <p className="text-ink-soft text-[0.85rem] sm:text-[0.9rem] leading-relaxed text-pretty">{c.body}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ─── SHOWCASE SPLIT — Case study + Stats ─── */
function ShowcaseSplit() {
  const [leftRef, leftVisible] = useReveal();
  const [rightRef, rightVisible] = useReveal();

  return (
    <section className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10 py-8 sm:py-12">
      <div className="grid gap-4 sm:gap-5 lg:grid-cols-2">
        <div
          ref={leftRef}
          className={`reveal-left rounded-2xl sm:rounded-3xl overflow-hidden relative aspect-[4/3] sm:aspect-[5/4] group shadow-soft ${leftVisible ? "visible" : ""}`}
        >
          <img
            src={featureHome}
            alt="Modern luxury home at twilight"
            loading="lazy"
            width={1280}
            height={960}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1500ms] ease-out group-hover:scale-105"
          />
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 lg:p-10 bg-gradient-to-t from-ink/85 via-ink/40 to-transparent">
            <div className="label-mono-sm sm:label-mono text-paper/80 mb-2 sm:mb-3">Case study · Brooklyn, NY</div>
            <h3 className="font-display text-xl sm:text-2xl md:text-3xl lg:text-[clamp(1.75rem,2.6vw,2.5rem)] text-paper max-w-md leading-tight">
              A $4.2M closing settled in nine days.
            </h3>
          </div>
        </div>

        <div
          ref={rightRef}
          className={`reveal-right rounded-2xl sm:rounded-3xl bg-ink text-paper p-6 sm:p-9 lg:p-14 flex flex-col justify-between min-h-[380px] sm:min-h-[420px] md:min-h-[480px] grain shadow-soft relative overflow-hidden ${rightVisible ? "visible" : ""}`}
        >
          <div className="absolute -bottom-40 -right-40 w-[300px] sm:w-[420px] h-[300px] sm:h-[420px] rounded-full bg-cobalt/40 blur-3xl pointer-events-none animate-float" />

          <div className="relative label-mono text-lavender">— By the numbers</div>

          <div className="relative grid grid-cols-2 gap-x-4 sm:gap-x-6 gap-y-6 sm:gap-y-10 mt-8 sm:mt-12">
            <Stat value="40%" label="Less manual work per file" visible={rightVisible} delay={0} />
            <Stat value="9 days" label="Median time to close" visible={rightVisible} delay={100} />
            <Stat value="$2.1B" label="Onchain title volume" visible={rightVisible} delay={200} />
            <Stat value="0" label="Fraudulent deeds recorded" visible={rightVisible} delay={300} />
          </div>

          <a
            href="#stats"
            className="relative mt-8 sm:mt-12 inline-flex items-center gap-2 label-mono text-paper hover:text-lavender transition-colors group/link"
          >
            Read the 2026 transparency report{" "}
            <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-1" />
          </a>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label, visible, delay }) {
  return (
    <div
      className={`animate-count-up ${visible ? "" : "opacity-0"}`}
      style={{
        animationDelay: visible ? `${delay}ms` : "0ms",
        animationPlayState: visible ? "running" : "paused",
      }}
    >
      <div className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-[4.5rem] text-paper leading-none tracking-tight">
        {value}
      </div>
      <div className="label-mono-sm text-paper/55 mt-2 sm:mt-3">{label}</div>
    </div>
  );
}

/* ─── STEPS — How it works ─── */
function Steps() {
  const [ref, isVisible] = useReveal();
  const steps = [
    { n: "01", t: "Open escrow", d: "Submit the property and parties. Avery generates the file in seconds." },
    { n: "02", t: "Sign & verify", d: "Identity, funds, and disclosures verified onchain — no more PDF chains." },
    { n: "03", t: "Record the deed", d: "The deed is anchored to a public ledger and synced to county records." },
    { n: "04", t: "Close & celebrate", d: "Funds disburse automatically. The keys — and the title — are yours." },
  ];
  return (
    <section className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10 py-16 sm:py-20 md:py-24 lg:py-32">
      <Reveal>
        <div className="rounded-2xl sm:rounded-3xl bg-gradient-mist p-5 sm:p-9 lg:p-16 shadow-soft relative overflow-hidden">
          <div className="absolute -top-32 -left-32 w-[320px] sm:w-[480px] h-[320px] sm:h-[480px] rounded-full bg-lavender-soft blur-3xl opacity-70 pointer-events-none animate-float-slow" />

          <div className="relative grid gap-6 sm:gap-8 md:gap-10 md:grid-cols-[1fr_2fr] mb-8 sm:mb-14">
            <div className="label-mono text-cobalt-deep">— How it works</div>
            <h2 className="display-lg text-ink text-balance">
              Four steps from offer{" "}
              <em className="font-display italic text-cobalt-deep">to deed.</em>
            </h2>
          </div>

          <div ref={ref} className={`relative reveal-stagger ${isVisible ? "visible" : ""}`}>
            <ol className="grid gap-px bg-border/70 grid-cols-1 sm:grid-cols-2 md:grid-cols-4 rounded-xl sm:rounded-2xl overflow-hidden">
              {steps.map((s) => (
                <li
                  key={s.n}
                  className="reveal-child bg-paper/80 backdrop-blur p-5 sm:p-6 md:p-8 flex flex-col gap-4 sm:gap-6 min-h-[180px] sm:min-h-[220px] md:min-h-[280px] hover:bg-paper transition-all duration-300 group cursor-pointer"
                >
                  <div className="label-mono text-cobalt-deep group-hover:text-cobalt transition-colors">{s.n}</div>
                  <h3 className="font-display text-xl sm:text-2xl lg:text-3xl text-ink group-hover:text-cobalt-deep transition-colors duration-300">{s.t}</h3>
                  <p className="text-ink-soft text-[0.8125rem] sm:text-[0.875rem] leading-relaxed mt-auto">{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ─── CTA — Get started ─── */
function CTA() {
  return (
    <section className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10 py-8 sm:py-12 lg:py-20">
      <Reveal variant="reveal-scale">
        <div className="rounded-2xl sm:rounded-3xl overflow-hidden relative min-h-[320px] sm:min-h-[380px] md:min-h-[460px] flex items-center shadow-soft group">
          <img
            src={abstractGlass}
            alt=""
            loading="lazy"
            width={1280}
            height={960}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2000ms] ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/65 to-ink/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />

          <div className="relative p-6 sm:p-9 lg:p-16 max-w-2xl">
            <div className="label-mono text-lavender mb-4 sm:mb-6">— Get started</div>
            <h2 className="display-lg text-paper text-balance">
              The deed to your next home,{" "}
              <em className="font-display italic text-lavender">settled before the weekend.</em>
            </h2>
            <div className="mt-6 sm:mt-10 flex flex-col sm:flex-row flex-wrap gap-3">
              <Link
                to="/buyer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-paper text-ink px-5 sm:px-6 py-3 sm:py-3.5 label-mono hover:bg-lavender hover:shadow-lg transition-all duration-300 hover:scale-[1.03] active:scale-[0.97]"
              >
                I'm buying
              </Link>
              <Link
                to="/seller"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-paper/40 text-paper px-5 sm:px-6 py-3 sm:py-3.5 label-mono hover:bg-paper/10 hover:border-paper transition-all duration-300 hover:scale-[1.03] active:scale-[0.97]"
              >
                I'm selling
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
