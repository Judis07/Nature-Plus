import Reveal from './Reveal';

export default function Products() {
  return (
    <section id="products" className="py-20 md:py-[130px]">
      <div className="wrap">
        <Reveal>
          <div className="max-w-[640px] mb-16">
            <div className="eyebrow">Products</div>
            <h2 className="text-3xl md:text-[44px] leading-[1.12] mt-4">
              Engineered for how the site actually gets used.
            </h2>
            <p className="text-[var(--ink-soft)] text-base md:text-[17px] mt-4">
              Paver blocks and road solutions built from recycled plastic and industrial waste — swap in real product photography here.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[170px] md:auto-rows-[200px] gap-5">
            {/* Flagship Card */}
            <div className="bento-card col-span-2 row-span-1 md:row-span-2 group">
              <div 
                className="absolute inset-0 z-0 bg-gradient-to-br from-[var(--forest-700)] to-[var(--forest-950)]"
              ></div>
              <div className="relative z-10">
                <div className="font-mono text-xs text-[var(--lime-400)] uppercase tracking-[0.08em] mb-2.5">
                  Flagship
                </div>
                <h3 className="text-xl md:text-2xl font-semibold text-white leading-snug">
                  Interlocking paver blocks
                </h3>
                <p className="text-white/90 text-[13.5px] mt-1.5 leading-relaxed">
                  High-strength, waterproof blocks for parking lots, walkways, and public plazas.
                </p>
              </div>
            </div>

            {/* Infrastructure Card */}
            <div className="bento-card col-span-1 row-span-1 md:row-span-2 group">
              <div 
                className="absolute inset-0 z-0 bg-gradient-to-b from-[var(--paper-2)] to-[var(--stone-300)]"
              ></div>
              <div className="relative z-10">
                <div className="font-mono text-xs text-[var(--moss-500)] uppercase tracking-[0.08em] mb-2.5">
                  Infrastructure
                </div>
                <h3 className="text-lg font-semibold text-[var(--forest-950)] leading-snug">
                  Road surfacing
                </h3>
                <p className="text-[var(--ink-soft)] text-[13.5px] mt-1.5 leading-relaxed">
                  Heavy-traffic road material engineered to standard asphalt performance.
                </p>
              </div>
            </div>

            {/* Landscape Card */}
            <div className="bento-card col-span-1 row-span-1 group">
              <div 
                className="absolute inset-0 z-0 bg-gradient-to-b from-[var(--paper-2)] to-[var(--stone-300)]"
              ></div>
              <div className="relative z-10">
                <div className="font-mono text-xs text-[var(--moss-500)] uppercase tracking-[0.08em] mb-2.5">
                  Landscape
                </div>
                <h3 className="text-lg font-semibold text-[var(--forest-950)] leading-snug">
                  Permeable surfacing
                </h3>
                <p className="text-[var(--ink-soft)] text-[13.5px] mt-1.5 leading-relaxed">
                  Water-managing surfaces for parks and green infrastructure.
                </p>
              </div>
            </div>

            {/* Commercial Card */}
            <div className="bento-card col-span-1 row-span-1 group">
              <div 
                className="absolute inset-0 z-0 bg-gradient-to-b from-[var(--paper-2)] to-[var(--stone-300)]"
              ></div>
              <div className="relative z-10">
                <div className="font-mono text-xs text-[var(--moss-500)] uppercase tracking-[0.08em] mb-2.5">
                  Commercial
                </div>
                <h3 className="text-lg font-semibold text-[var(--forest-950)] leading-snug">
                  Industrial flooring
                </h3>
                <p className="text-[var(--ink-soft)] text-[13.5px] mt-1.5 leading-relaxed">
                  Fire- and heat-resistant flooring for high-load commercial sites.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
