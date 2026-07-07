import Reveal from './Reveal';

export default function Awards() {
  const awards = [
    {
      year: '2024',
      title: 'ASEAN India Scale Hub — Sustainability Vendor of the Year',
      desc: 'ICT industry excellence award for sustainability, awarded by GATES.',
    },
    {
      year: '2023',
      title: 'Naveen Soch ki Khoj Award — Emerging Startup',
      desc: 'Awarded by Sunmarg Business Awards.',
    },
    {
      year: '2020',
      title: 'TATA Social Enterprise Challenge — Hack The Group winner',
      desc: "Recognized among India's leading social enterprise innovators.",
    },
    {
      year: '2019',
      title: 'HULT Prize — Top 6 promising startups',
      desc: 'Global recognition for early-stage sustainability innovation.',
    },
    {
      year: '2018',
      title: 'AAVISHKAR 2.0 — Technological excellence',
      desc: 'NIT Durgapur, one of India\'s top technology fests.',
    },
    {
      year: 'Ongoing',
      title: 'Granted patent + 12 published research papers',
      desc: 'Featured in leading international journals for sustainable material science.',
    },
  ];

  return (
    <section className="bg-[var(--paper-2)] py-20 md:py-[130px]" id="awards">
      <div className="wrap">
        <Reveal>
          <div className="max-w-[640px] mb-16">
            <div className="eyebrow">Awards &amp; recognition</div>
            <h2 className="text-3xl md:text-[44px] leading-[1.12] mt-4">
              Celebrating excellence and innovation.
            </h2>
            <p className="text-[var(--ink-soft)] text-base md:text-[17px] mt-4">
              From regional pitch competitions to a granted patent — the milestones behind the material.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <div className="relative pl-8 border-l border-[var(--stone-300)] max-w-4xl mx-auto text-left">
            {awards.map((award, idx) => (
              <div key={idx} className="relative pb-11 last:pb-0">
                {/* Timeline node dot */}
                <span className="absolute -left-[38px] top-1 w-[11px] h-[11px] rounded-full bg-[var(--lime-400)] border-2 border-[var(--forest-700)]"></span>
                <div className="font-mono text-[12.5px] text-[var(--moss-500)] mb-1.5 uppercase tracking-wider">
                  {award.year}
                </div>
                <h3 className="text-lg font-semibold mb-1.5 text-[var(--forest-950)]">
                  {award.title}
                </h3>
                <p className="text-[var(--ink-soft)] text-sm max-w-[520px] leading-relaxed">
                  {award.desc}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
