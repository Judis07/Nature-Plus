import Reveal from './Reveal';

export default function Projects() {
  const items = [
    { label: 'Municipal parking lot', color: '#1F4A34' },
    { label: 'Commercial plaza', color: '#4F8862' },
    { label: 'Public park pathway', color: '#0C2118' },
  ];

  return (
    <section className="py-20 md:py-[130px]">
      <div className="wrap">
        <Reveal>
          <div className="max-w-[640px] mb-16">
            <div className="eyebrow">Projects</div>
            <h2 className="text-3xl md:text-[44px] leading-[1.12] mt-4">
              Proof, laid down.
            </h2>
            <p className="text-[var(--ink-soft)] text-base md:text-[17px] mt-4">
              Swap in real project photography here — parking lots, roads, and public spaces built with our material.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {items.map((item, idx) => (
              <div
                key={idx}
                className="rounded-[18px] overflow-hidden relative aspect-[4/3] group cursor-pointer"
              >
                <div 
                  className="absolute inset-0 transition-transform duration-500 group-hover:scale-105"
                  style={{ backgroundColor: item.color }}
                ></div>
                <div 
                  className="absolute inset-0 z-10 bg-gradient-to-b from-transparent via-transparent to-[rgba(12,33,24,0.75)]"
                ></div>
                <div className="absolute left-[18px] bottom-4 z-20 text-white font-semibold text-[14.5px] font-display">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
