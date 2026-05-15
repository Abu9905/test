import { useReveal } from "@/hooks/useReveal";

export function PageHero({ eyebrow, title, description, children }) {
  const [ref, isVisible] = useReveal({ threshold: 0.1 });

  return (
    <section className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10 pt-6 sm:pt-8 md:pt-10 pb-12 sm:pb-16 md:pb-20">
      <div
        ref={ref}
        className={`relative rounded-2xl sm:rounded-3xl bg-gradient-mist p-6 sm:p-9 md:p-12 lg:p-20 shadow-soft overflow-hidden reveal-scale ${isVisible ? "visible" : ""}`}
      >
        <div className="absolute -top-32 -right-32 w-[300px] sm:w-[400px] md:w-[500px] h-[300px] sm:h-[400px] md:h-[500px] rounded-full bg-lavender-soft blur-3xl opacity-60 pointer-events-none animate-float-slow" />
        <div className="relative">
          <div className="label-mono-sm sm:label-mono text-cobalt-deep mb-5 sm:mb-6 md:mb-8">{eyebrow}</div>
          <h1 className="display-lg text-ink text-balance max-w-4xl">{title}</h1>
          <p className="mt-5 sm:mt-6 md:mt-8 max-w-xl text-ink-soft text-[0.875rem] sm:text-[0.95rem] leading-relaxed">{description}</p>
          {children && (
            <div className="mt-6 sm:mt-8 md:mt-10 flex flex-wrap items-center gap-3">
              {children}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
