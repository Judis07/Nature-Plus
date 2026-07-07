import { Building2, Landmark, Microscope, BarChart3, Ruler } from 'lucide-react';
import Reveal from './Reveal';

export default function Industries() {
  const industries = [
    {
      icon: Building2,
      title: 'Real estate & construction companies',
    },
    {
      icon: Landmark,
      title: 'Government institutions',
    },
    {
      icon: Microscope,
      title: 'Academic & R&D institutions',
    },
    {
      icon: BarChart3,
      title: 'ESG & SDG consultants',
    },
    {
      icon: Ruler,
      title: 'Architects & interior designers',
    },
  ];

  return (
    <section id="industries" className="py-20 md:py-[130px]">
      <div className="wrap">
        <Reveal>
          <div className="max-w-[640px] mb-16">
            <div className="eyebrow">Industries we serve</div>
            <h2 className="text-3xl md:text-[44px] leading-[1.12] mt-4">
              Built for the people who specify, build, and measure infrastructure.
            </h2>
          </div>
        </Reveal>

        <Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {industries.map((ind, idx) => {
              const Icon = ind.icon;
              return (
                <div
                  key={idx}
                  className="bg-[var(--forest-950)] border-none rounded-[18px] p-[30px_22px] min-h-[190px] flex flex-col justify-between transition-colors duration-300 hover:bg-[var(--forest-700)] cursor-pointer"
                >
                  <Icon className="text-[var(--lime-400)]" size={26} />
                  <h3 className="text-white text-[15.5px] font-semibold mt-5 leading-[1.3] text-left">
                    {ind.title}
                  </h3>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
