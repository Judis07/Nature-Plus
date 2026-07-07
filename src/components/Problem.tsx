import Reveal from "./Reveal";

export default function Problem() {
  const cards = [
    {
      num: "01",
      title: "Plastic pollution",
      desc: "Low-value plastic waste is rarely recycled into anything durable — most ends up in landfill or the environment.",
    },
    {
      num: "02",
      title: "Resource depletion",
      desc: "Conventional paving relies on finite virgin aggregate, mined and transported at real environmental cost.",
    },
    {
      num: "03",
      title: "Waste generation",
      desc: "Construction and industrial waste streams keep growing, with too few productive, durable end uses.",
    },
  ];

  return (
    <section className="bg-[var(--forest-950)] text-[var(--paper)] py-20 md:py-[130px]">
      <div className="wrap">
        <Reveal>
          <div className="max-w-[640px] mb-16 mx-auto text-center">
            <div className="eyebrow on-dark justify-center">The problem</div>
            <h2 className="text-3xl md:text-[44px] leading-[1.12] text-white mt-4">
              Construction is one of the world's largest waste generators.
            </h2>
            <p className="text-white/80 text-base md:text-[17px] mt-4">
              Traditional infrastructure depends on virgin material extraction
              while plastic and industrial waste piles up with nowhere
              productive to go.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-[1px] bg-white/12 border border-white/12 rounded-[20px] overflow-hidden">
            {cards.map((card, idx) => (
              <div
                key={idx}
                className="bg-[var(--forest-800)] p-10 md:p-[40px_30px] flex flex-col justify-start"
              >
                <div className="font-mono text-[34px] text-[var(--lime-400)] mb-[18px]">
                  {card.num}
                </div>
                <h3 className="text-white text-[19px] font-semibold mb-[10px]">
                  {card.title}
                </h3>
                <p className="text-white/85 text-[14.5px] leading-relaxed">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
