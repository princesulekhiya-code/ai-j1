"use client";

const BRANDS = [
  "Google", "Microsoft", "Amazon", "Meta", "Apple",
  "Netflix", "Spotify", "Uber", "Airbnb", "Tesla",
];

export function TrustedBySection() {
  const doubled = [...BRANDS, ...BRANDS];

  return (
    <section className="py-14 relative overflow-hidden border-y border-border/30">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/30 to-background" />

      <div className="relative z-10">
        <p className="text-center text-[11px] font-semibold tracking-[0.25em] uppercase text-muted-foreground/50 mb-8">
          Trusted by professionals at
        </p>

        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

          <div className="flex gap-16 w-max" style={{ animation: "marquee-scroll 25s linear infinite" }}>
            {doubled.map((brand, i) => (
              <div
                key={i}
                className="flex items-center gap-2 text-muted-foreground/30 hover:text-muted-foreground/60 transition-colors duration-300 select-none"
              >
                <div className="w-5 h-5 rounded bg-muted-foreground/10 flex items-center justify-center">
                  <span className="text-[9px] font-bold">{brand[0]}</span>
                </div>
                <span className="text-sm font-semibold tracking-wide whitespace-nowrap">{brand}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
