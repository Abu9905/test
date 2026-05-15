import { useReveal } from "@/hooks/useReveal";

export function FeatureGrid({ items }) {
  const [ref, isVisible] = useReveal();

  return (
    <section className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10 pb-16 sm:pb-20 md:pb-24">
      <div
        ref={ref}
        className={`grid gap-4 sm:gap-5 md:gap-6 grid-cols-1 sm:grid-cols-2 reveal-stagger ${isVisible ? "visible" : ""}`}
      >
        {items.map((i) => (
          <article
            key={i.t}
            className="reveal-child rounded-2xl sm:rounded-3xl bg-card p-6 sm:p-8 md:p-10 border border-border/60 hover:border-cobalt/40 hover:-translate-y-1 hover:shadow-lg transition-all duration-400 group cursor-pointer"
          >
            <h3 className="font-display text-2xl sm:text-3xl text-ink mb-3 sm:mb-4 group-hover:text-cobalt-deep transition-colors duration-300">{i.t}</h3>
            <p className="text-muted-foreground text-[0.8125rem] sm:text-sm max-w-md">{i.d}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
