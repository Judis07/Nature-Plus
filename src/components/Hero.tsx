import Reveal from './Reveal';

export default function Hero() {
  const stats = [
    { num: '12,400+', label: 'Metric tons of plastic waste recycled' },
    { num: '8.2L+', label: 'Sq ft of green material installed' },
    { num: '9,600+', label: 'Metric tons of industrial waste consumed' },
    { num: '6,100+', label: 'Metric tons of carbon emissions prevented' },
  ];

  return (
    <>
      <section className="relative bg-[var(--forest-950)] text-[var(--paper)] pt-[120px] pb-0">
        {/* Background SVG */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <svg className="w-full h-full object-cover" viewBox="0 0 1440 760" preserveAspectRatio="xMidYMid slice">
            <defs>
              <radialGradient id="g1" cx="30%" cy="20%" r="70%">
                <stop offset="0%" stopColor="#1F4A34" />
                <stop offset="100%" stopColor="#0C2118" />
              </radialGradient>
              <radialGradient id="g2" cx="80%" cy="70%" r="60%">
                <stop offset="0%" stopColor="#254F38" stopOpacity=".9" />
                <stop offset="100%" stopColor="#0C2118" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="1440" height="760" fill="url(#g1)" />
            <rect width="1440" height="760" fill="url(#g2)" />
            <path d="M-100 620 C 200 520, 380 700, 620 600 C 880 490, 1050 640, 1300 560 C 1400 530, 1440 560, 1440 560 L1440 760 L-100 760 Z" fill="#123123" opacity=".7" />
            <path d="M-100 680 C 250 640, 500 740, 780 660 C 1050 590, 1250 700, 1440 650 L1440 760 L-100 760 Z" fill="#0C2118" />
            <circle cx="1180" cy="160" r="2" fill="#A9E065" opacity=".7" />
            <circle cx="1260" cy="240" r="1.6" fill="#A9E065" opacity=".5" />
            <circle cx="220" cy="140" r="1.8" fill="#A9E065" opacity=".6" />
          </svg>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center max-w-[820px] mx-auto px-6 md:px-10">
          <div className="eyebrow on-dark justify-center">
            Carbon-negative infrastructure technology
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-semibold text-white leading-[1.03] mt-[26px] mb-[24px]">
            Building carbon-negative<br />
            <span className="text-[var(--lime-400)]">infrastructure.</span>
          </h1>
          
          <p className="text-base sm:text-lg md:text-[18.5px] text-white/90 max-w-[560px] mx-auto mb-[38px] leading-relaxed">
            We convert low-value plastic and industrial waste into durable, high-performance paving materials — engineered for governments, developers, and construction teams who need infrastructure that costs the planet less.
          </p>
          
          <div className="flex gap-[14px] justify-center flex-wrap mb-20">
            <a href="#products" className="btn btn-primary">Explore products</a>
            <a href="#impact" className="btn btn-ghost-dark">See our impact</a>
          </div>
        </div>

        {/* Floating stats row */}
        <div className="wrap">
          <Reveal>
            <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 max-w-[1080px] mx-auto transform translate-y-1/2">
              {stats.map((stat, idx) => {
                let roundClass = '';
                if (idx === 0) roundClass = 'rounded-tl-2xl lg:rounded-l-2xl';
                else if (idx === 1) roundClass = 'rounded-tr-2xl lg:rounded-none border-l-0';
                else if (idx === 2) roundClass = 'rounded-bl-2xl lg:rounded-none border-t-0 lg:border-t lg:border-l-0';
                else if (idx === 3) roundClass = 'rounded-br-2xl lg:rounded-r-2xl border-t-0 lg:border-t border-l-0';

                return (
                  <div
                    key={idx}
                    className={`bg-white/[0.08] backdrop-blur-[18px] border border-white/[0.14] p-[26px_22px] text-left ${roundClass}`}
                  >
                    <div className="font-mono text-xl sm:text-2xl md:text-3xl text-[var(--lime-400)] font-bold">
                      {stat.num}
                    </div>
                    <div className="text-xs sm:text-[12.5px] text-white/80 mt-[6px] leading-[1.4]">
                      {stat.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>
      
      {/* Spacer below Hero to make space for the floating stats */}
      <div className="h-[110px] bg-[var(--forest-950)]"></div>
    </>
  );
}
