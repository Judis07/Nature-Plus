import Reveal from './Reveal';

export default function Testimonials() {
  const testimonials = [
    {
      quote: '"The durability and quality of the paver blocks from Nature+ have left me thoroughly impressed. These blocks have truly withstood the test of time, maintaining their pristine appearance."',
      avatar: 'AC',
      name: 'Ajay Chowdhary',
      role: 'Manafuli Group',
    },
    {
      quote: '"We\'ve used Nature+ eco-friendly paver blocks at several parking lots — durable, low maintenance, and strong even in high-traffic areas. Knowing they\'re made from recycled plastic makes it easy to feel good about."',
      avatar: 'AJ',
      name: 'Amit Jain',
      role: 'Jain Parking',
    },
  ];

  return (
    <section className="bg-[var(--forest-950)] text-white py-20 md:py-[130px]">
      <div className="wrap">
        <Reveal>
          <div className="max-w-[640px] mb-16 mx-auto text-center md:text-left">
            <div className="eyebrow on-dark justify-center md:justify-start">Customer testimonials</div>
            <h2 className="text-3xl md:text-[44px] leading-[1.12] text-white mt-4">
              What our clients say.
            </h2>
          </div>
        </Reveal>

        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((testi, idx) => (
              <div
                key={idx}
                className="bg-[var(--forest-800)] border border-white/10 rounded-[20px] p-9 text-left flex flex-col justify-between"
              >
                <p className="font-display text-lg md:text-[19px] leading-[1.45] text-white mb-[26px]">
                  {testi.quote}
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-[42px] h-[42px] rounded-full bg-[var(--lime-400)] text-[var(--forest-950)] flex items-center justify-center font-mono font-bold text-sm">
                    {testi.avatar}
                  </div>
                  <div>
                    <div className="text-[14.5px] font-semibold text-white">
                      {testi.name}
                    </div>
                    <div className="text-[12.5px] text-white/70">
                      {testi.role}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
