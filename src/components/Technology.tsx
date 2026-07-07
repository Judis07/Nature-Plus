import Reveal from './Reveal';

export default function Technology() {
  return (
    <section className="bg-[var(--paper-2)] py-20 md:py-[130px]">
      <div className="wrap">
        <Reveal>
          <div className="max-w-[640px] mb-16">
            <div className="eyebrow">Technology &amp; innovation</div>
            <h2 className="text-3xl md:text-[44px] leading-[1.12] mt-4">
              Research-backed, patent-protected.
            </h2>
          </div>
        </Reveal>

        {/* First Row */}
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-[100px]">
            <div className="aspect-[4/3] rounded-[24px] overflow-hidden relative w-full">
              <svg viewBox="0 0 400 300" className="w-full h-full">
                <rect width="400" height="300" fill="#1F4A34"/>
                <path d="M0 220 C 100 180, 180 240, 280 200 C 330 180, 380 210, 400 190 L400 300 L0 300 Z" fill="#123123"/>
              </svg>
            </div>
            <div className="flex flex-col text-left">
              <div className="eyebrow mb-4">Patented process</div>
              <h3 className="text-2xl md:text-[28px] font-semibold text-[var(--forest-950)] leading-[1.2] mb-4">
                A recycling technique built and protected in-house.
              </h3>
              <p className="text-[var(--ink-soft)] text-base leading-relaxed">
                Our core process holds a granted patent, with two further patents published — the result of years of material science research into recycled composites.
              </p>
              <div className="flex gap-8 mt-[26px]">
                <div>
                  <span className="block font-mono text-[var(--forest-700)] text-[22px] font-bold">1</span>
                  <small className="text-xs text-[var(--ink-soft)]">Granted patent</small>
                </div>
                <div>
                  <span className="block font-mono text-[var(--forest-700)] text-[22px] font-bold">2+</span>
                  <small className="text-xs text-[var(--ink-soft)]">Published patents</small>
                </div>
                <div>
                  <span className="block font-mono text-[var(--forest-700)] text-[22px] font-bold">12</span>
                  <small className="text-xs text-[var(--ink-soft)]">Research papers</small>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Second Row (Reverse layout on desktop) */}
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="aspect-[4/3] rounded-[24px] overflow-hidden relative w-full order-first md:order-last">
              <svg viewBox="0 0 400 300" className="w-full h-full">
                <rect width="400" height="300" fill="#E3E0D0"/>
                <circle cx="300" cy="80" r="120" fill="#A9E065" opacity=".35"/>
                <circle cx="80" cy="220" r="90" fill="#1F4A34" opacity=".2"/>
              </svg>
            </div>
            <div className="flex flex-col text-left">
              <div className="eyebrow mb-4">Research partnerships</div>
              <h3 className="text-2xl md:text-[28px] font-semibold text-[var(--forest-950)] leading-[1.2] mb-4">
                Built alongside academic and R&amp;D institutions.
              </h3>
              <p className="text-[var(--ink-soft)] text-base leading-relaxed">
                Our material serves as a real-world benchmark for research into permeable surfaces and sustainable material science — findings published across 12 research papers in international journals.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
