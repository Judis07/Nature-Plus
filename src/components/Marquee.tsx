export default function Marquee() {
  const partners = [
    'TATA', 'ITC', 'Emami', 'Bisleri', 'Brigade', 'MP Birla', 'Dollar', 'Merlin', 'Skoda', 'Calcutta Municipal'
  ];

  // Duplicate list to make it scroll seamlessly
  const scrollList = [...partners, ...partners];

  return (
    <div className="marquee-section py-[38px] border-b border-[var(--stone-300)]">
      <div className="marquee-label text-center text-[12.5px] text-[var(--ink-soft)] mb-[22px] font-mono tracking-[0.08em] uppercase">
        Trusted by teams building the next generation of infrastructure
      </div>
      <div className="marquee-track-wrap">
        <div className="marquee-track">
          {scrollList.map((partner, idx) => (
            <span
              key={idx}
              className="font-display font-semibold text-[19px] text-[var(--ink-soft)] opacity-55 whitespace-nowrap"
            >
              {partner}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
