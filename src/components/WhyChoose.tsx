import { Leaf, DropletOff, Flame, Weight, Award, Sun, Coins, Volume2 } from 'lucide-react';
import Reveal from './Reveal';

export default function WhyChoose() {
  const points = [
    {
      icon: Leaf,
      title: 'Carbon negative',
      desc: 'Every ton laid offsets more carbon than it took to produce.',
    },
    {
      icon: DropletOff,
      title: 'Waterproof',
      desc: 'Effectively repels water, preventing damage and extending lifespan.',
    },
    {
      icon: Flame,
      title: 'Fire resistant',
      desc: 'Adds a layer of safety with material that resists flames and heat.',
    },
    {
      icon: Weight,
      title: 'High strength, light weight',
      desc: 'Supports heavy loads while cutting handling effort and cost.',
    },
    {
      icon: Award,
      title: 'Patented technology',
      desc: 'Granted patent plus two published patents on our recycling process.',
    },
    {
      icon: Sun,
      title: 'Heat resistant',
      desc: 'Resists heat up to 89–90°C without degrading.',
    },
    {
      icon: Coins,
      title: 'Cost-efficient',
      desc: 'Lower long-term costs thanks to durable, low-maintenance material.',
    },
    {
      icon: Volume2,
      title: 'Acoustic performance',
      desc: 'Improves sound insulation for quieter, more comfortable spaces.',
    },
  ];

  return (
    <section className="bg-[var(--paper-2)] py-20 md:py-[130px]">
      <div className="wrap">
        <Reveal>
          <div className="max-w-[640px] mb-16">
            <div className="eyebrow">Why choose Nature+</div>
            <h2 className="text-3xl md:text-[44px] leading-[1.12] mt-4">
              Performance you'd expect, sourced differently.
            </h2>
          </div>
        </Reveal>

        <Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[18px]">
            {points.map((point, idx) => {
              const Icon = point.icon;
              return (
                <div
                  key={idx}
                  className="bg-[var(--paper)] border border-[var(--stone-300)] rounded-2xl p-[26px_22px] transition-all duration-300 hover:border-[var(--forest-700)] hover:bg-[var(--paper-2)]"
                >
                  <Icon className="text-[var(--forest-700)] mb-4" size={24} />
                  <h3 className="text-[15.5px] font-semibold mb-1.5 text-[var(--forest-950)]">
                    {point.title}
                  </h3>
                  <p className="text-[var(--ink-soft)] text-xs leading-relaxed">
                    {point.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
