import Reveal from './Reveal';

export default function Impact() {
  const impacts = [
    { num: '12,400+', label: 'Metric tons of plastic waste recycled' },
    { num: '6,100+', label: 'Metric tons of carbon emissions prevented' },
    { num: '8.2L+', label: 'Sq ft of green material installed' },
    { num: '4.6L+', label: 'Litres of fresh water saved' },
  ];

  return (
    <section className="bg-[var(--paper-2)] py-20 md:py-[130px]" id="impact">
      <div className="wrap">
        <Reveal>
          <div className="max-w-[640px] mb-16">
            <div className="eyebrow">Our impact</div>
            <h2 className="text-3xl md:text-[44px] leading-[1.12] mt-4">
              Numbers that matter.
            </h2>
            <p className="text-[var(--ink-soft)] text-base md:text-[17px] mt-4">
              We measure what we build against the waste it replaces — not just the material we deliver.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[1px] bg-[var(--stone-300)] border border-[var(--stone-300)] rounded-[20px] overflow-hidden">
            {impacts.map((impact, idx) => (
              <div key={idx} className="bg-[var(--paper)] p-11 md:p-[44px_30px] flex flex-col justify-start">
                <div className="font-mono text-3xl md:text-[42px] text-[var(--forest-700)] font-bold">
                  {impact.num}
                </div>
                <div className="text-sm text-[var(--ink-soft)] mt-2.5">
                  {impact.label}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
